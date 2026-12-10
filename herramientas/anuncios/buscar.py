"""Anuncios repetidos del rubro en la Biblioteca de Anuncios de Meta, con Apify.

Uso:  bash herramientas/sistema.sh anuncios "implantes dentales" AR [--minimo 3] [--cantidad 50] [--salida archivo.json]
Un anuncio que la misma marca repite 3 veces o más es señal de que le funciona: nadie multiplica lo que no rinde.
Lee APIFY_API_TOKEN de .env. Gasta crédito de la cuenta de Apify de la persona (unos centavos por búsqueda).
"""
import argparse, datetime, json, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
ACTOR = "curious_coder~facebook-ads-library-scraper"
API = "https://api.apify.com/v2"


def token():
    env = RAIZ / ".env"
    for l in env.read_text(encoding="utf-8").splitlines() if env.exists() else []:
        if l.startswith("APIFY_API_TOKEN="):
            return l.split("=", 1)[1].strip().strip("\"'")
    sys.exit("FALTA la clave de Apify: usar el camino gratis por el navegador, o conectarla (ver anuncios-ganadores)")


def pedir(url, tk, datos=None):
    req = urllib.request.Request(url, data=json.dumps(datos).encode() if datos is not None else None,
                                 headers={"Authorization": f"Bearer {tk}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        motivo = {401: "la clave de Apify no es válida", 402: "se terminó el crédito de Apify de este mes", 403: "Apify no da permiso para esta búsqueda"}
        sys.exit(f"No se pudo: {motivo.get(e.code, f'Apify respondió con el error {e.code}')}")
    except (urllib.error.URLError, TimeoutError):
        sys.exit("No se pudo: no hay conexión con Apify")


def primero(d, *claves):
    return next((d[k] for k in claves if d.get(k) not in (None, "")), None)


def fecha(v):
    if isinstance(v, (int, float)) or str(v).isdigit():
        return datetime.datetime.fromtimestamp(int(v), datetime.timezone.utc).date()
    try:
        return datetime.date.fromisoformat(str(v)[:10])
    except ValueError:
        return None


def ordenar(items, minimo, hoy=None):
    """Un renglón por anuncio distinto, con cuántas veces se repite y hace cuántos días corre."""
    hoy, vistos = hoy or datetime.date.today(), {}
    for it in items:
        s = it.get("snapshot") or {}
        cuerpo = s.get("body")
        texto = (cuerpo.get("text") if isinstance(cuerpo, dict) else cuerpo) or s.get("title") or ""
        ident = str(primero(it, "ad_archive_id", "adArchiveID", "adArchiveId") or "")
        veces = int(primero(it, "collation_count", "collationCount") or 1)
        ini = fecha(primero(it, "start_date", "startDate", "start_date_formatted") or "")
        clave = str(primero(it, "collation_id", "collationID") or ident)
        if veces < minimo or not ident or veces <= vistos.get(clave, {}).get("repetido", 0):
            continue
        vistos[clave] = {"marca": primero(it, "page_name", "pageName") or s.get("page_name") or "", "repetido": veces,
                         "dias_activo": (hoy - ini).days if ini else None,
                         "formato": "video" if s.get("videos") else "imagen" if s.get("images") else "otro",
                         "titulo": s.get("title") or "", "texto": texto[:700], "boton": primero(s, "cta_text", "cta_type", "callToActionType") or "",
                         "link": f"https://www.facebook.com/ads/library/?id={ident}"}
    return sorted(vistos.values(), key=lambda a: (-a["repetido"], -(a["dias_activo"] or 0)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("busqueda")
    ap.add_argument("pais", help="dos letras: AR, UY, CL, MX, ES, US...")
    ap.add_argument("--minimo", type=int, default=3)
    ap.add_argument("--cantidad", type=int, default=50)
    ap.add_argument("--salida")
    a = ap.parse_args()
    tk = token()
    url = "https://www.facebook.com/ads/library/?" + urllib.parse.urlencode({
        "active_status": "active", "ad_type": "all", "country": a.pais.upper(), "q": a.busqueda, "search_type": "keyword_unordered",
        "media_type": "all", "sort_data[mode]": "total_impressions", "sort_data[direction]": "desc"})
    cantidad = min(max(a.cantidad, 10), 200)  # tope: cada anuncio consume crédito
    run = pedir(f"{API}/acts/{ACTOR}/runs?maxItems={cantidad}", tk, {"urls": [{"url": url}], "count": cantidad, "scrapeAdDetails": True})["data"]
    limite = time.time() + 540
    while run["status"] in ("READY", "RUNNING", "TIMING-OUT", "ABORTING"):
        if time.time() > limite:
            pedir(f"{API}/actor-runs/{run['id']}/abort", tk, {})
            sys.exit("No se pudo: la búsqueda tardó demasiado y se cortó para no gastar de más")
        time.sleep(5)
        run = pedir(f"{API}/actor-runs/{run['id']}", tk)["data"]
    if run["status"] != "SUCCEEDED":
        sys.exit(f"No se pudo: la búsqueda terminó en {run['status']}")
    items = [x for x in pedir(f"{API}/datasets/{run['defaultDatasetId']}/items?format=json", tk) if isinstance(x, dict)]
    res = {"busqueda": a.busqueda, "pais": a.pais.upper(), "mirados": len(items), "minimo": a.minimo, "anuncios": ordenar(items, a.minimo)}
    t = json.dumps(res, ensure_ascii=False, indent=1)
    if a.salida:
        Path(a.salida).write_text(t, encoding="utf-8")
    print(t)


if __name__ == "__main__":
    main()
