"""Arma la oficina: la pantalla con el equipo, el camino, lo entregado y la ficha del negocio.

Uso:  bash herramientas/sistema.sh panel [--abrir]
Lee mi-negocio/ y deja panel/index.html (se abre con doble clic, sin internet).
Solo usa la biblioteca estándar de Python.
"""
import hashlib, html, json, re, shutil
from pathlib import Path
from urllib.parse import quote

from equipo import AGENTES, AGENTE_DE, PASOS

RAIZ = Path(__file__).resolve().parents[2]
NEG = RAIZ / "mi-negocio"
SAL = RAIZ / "panel"
AQUI = Path(__file__).resolve().parent
IMG = {".png", ".jpg", ".jpeg", ".webp"}
VID = {".mp4", ".mov"}
SECCIONES = [("", "La estrategia"), ("entregas/perfiles", "Tus redes y Google"), ("entregas/contenido", "Tus publicaciones"),
             ("entregas/pagina", "Tu página"), ("entregas/anuncios", "Tus anuncios"), ("entregas/campanas", "Tus campañas"),
             ("entregas/ventas", "Cómo vender"), ("entregas/revisiones", "Las revisiones"), ("entregas/comunidad", "La comunidad")]
OCULTAR = {"trabajo", "material", "_cuadros", "img", "node_modules", "sitio"}
OCULTAR_ARCHIVOS = {"para-que.txt", "descripcion.txt"}


def inline(t):
    t = html.escape(t)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![*\w])\*([^*]+)\*(?!\*)", r"<em>\1</em>", t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", r'<a href="\2" target="_blank">\1</a>', t)
    t = re.sub(r'(?<!href=")(https?://[^\s<]+)', r'<a href="\1" target="_blank">\1</a>', t)
    return t


def md(texto):
    out, lineas, i = [], texto.split("\n"), 0
    while i < len(lineas):
        l = lineas[i]
        if l.startswith("```"):
            j = i + 1
            while j < len(lineas) and not lineas[j].startswith("```"):
                j += 1
            out.append("<pre>" + html.escape("\n".join(lineas[i + 1:j])) + "</pre>")
            i = j + 1
            continue
        if l.startswith("|") and i + 1 < len(lineas) and re.match(r"^\|[\s:|-]+\|?$", lineas[i + 1]):
            fila = lambda s: [c.strip() for c in s.strip().strip("|").split("|")]
            cab = fila(l)
            j, filas = i + 2, []
            while j < len(lineas) and lineas[j].startswith("|"):
                filas.append(fila(lineas[j])); j += 1
            out.append("<div class='tabla'><table><tr>" + "".join(f"<th>{inline(c)}</th>" for c in cab) + "</tr>"
                       + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in f) + "</tr>" for f in filas) + "</table></div>")
            i = j
            continue
        m = re.match(r"^(#{1,4})\s+(.*)", l)
        if m:
            n = min(len(m.group(1)) + 1, 5)
            out.append(f"<h{n}>{inline(m.group(2))}</h{n}>")
        elif re.match(r"^\s*([-*]|\d+\.)\s+", l):
            tag = "ol" if re.match(r"^\s*\d+\.", l) else "ul"
            items = []
            while i < len(lineas) and re.match(r"^\s*([-*]|\d+\.)\s+", lineas[i]):
                items.append("<li>" + inline(re.sub(r"^\s*([-*]|\d+\.)\s+", "", lineas[i])) + "</li>"); i += 1
            out.append(f"<{tag}>{''.join(items)}</{tag}>")
            continue
        elif l.startswith(">"):
            out.append(f"<blockquote>{inline(l.lstrip('> '))}</blockquote>")
        elif l.strip() in ("---", "***"):
            out.append("<hr>")
        elif l.strip():
            out.append(f"<p>{inline(l)}</p>")
        i += 1
    return "\n".join(out)


def rel(p):
    return "../" + quote(p.relative_to(RAIZ).as_posix())


def leer(p):
    return p.read_text(encoding="utf-8", errors="replace") if p.exists() else ""


def recorrido(base):
    """Pasos de la tabla de recorrido.md y lo que le toca a la persona."""
    t = leer(base / "recorrido.md")
    pasos = []
    for l in t.split("\n"):
        if not re.match(r"^\|\s*\d+\s*\|", l):
            continue
        c = [x.strip() for x in l.strip().strip("|").split("|")] + [""] * 6
        skills = re.findall(r"[a-z]+(?:-[a-z]+)*", c[2])
        e = c[3].lower()
        est = "hecho" if re.match(r"(hecho|listo|complet|termin)", e) else "espera" if "esper" in e else "curso" if re.match(r"(en curso|empez|haciendo)", e) else "pendiente"
        pasos.append({"nombre": c[1].replace("`", ""), "skills": skills, "estado": est, "fecha": c[4],
                      "para": next((PASOS[s] for s in skills if s in PASOS), "")})
    m = re.search(r"Punto de partida:\s*(.+)", t)
    p = re.search(r"## Pendientes de la persona\s*\n(.*?)(?=\n## |\Z)", t, re.S)
    toca = [re.sub(r"^[-*]\s+(\[ \]\s*)?", "", l).strip() for l in (p.group(1).split("\n") if p else [])
            if re.match(r"^[-*]\s+(?!\[x\])\S", l, re.I) and "{" not in l]
    return pasos, (m.group(1).strip() if m else ""), [x for x in toca if x.lower().strip(".") not in ("nada", "ninguno", "ninguna")]


def archivos(carpeta):
    if not carpeta.exists():
        return []
    res = []
    for p in sorted(carpeta.rglob("*")):
        if not p.is_file() or any(x in OCULTAR for x in p.relative_to(carpeta).parts[:-1]) or p.name.startswith(".") or p.name in OCULTAR_ARCHIVOS or p.name.endswith("-teleprompter.txt") or (p.name.startswith("primera-respuesta-") and p.suffix == ".txt"):
            continue
        if p.suffix.lower() in {".md", ".txt"} | IMG | VID or p.name == "index.html":
            res.append(p)
    return res


def titulo_de(p):
    if p.suffix.lower() == ".md":
        m = re.search(r"^#\s+(.+)$", leer(p), re.M)
        if m:
            return m.group(1).replace("`", "").replace("*", "").strip()
    t = re.sub(r"[-_]+", " ", p.stem).strip()
    return t[:1].upper() + t[1:]


def tarjeta(p):
    ext, nombre = p.suffix.lower(), html.escape(titulo_de(p))
    if ext in IMG:
        return f"<a class='mini' href='{rel(p)}' target='_blank'><img src='{rel(p)}' loading='lazy' alt=''><span>{nombre}</span></a>"
    if ext in VID:
        return f"<div class='mini'><video src='{rel(p)}' controls preload='metadata'></video><span>{nombre}</span></div>"
    if p.name == "index.html":
        return f"<a class='ver' href='{rel(p)}' target='_blank'>Ver tu página</a>"
    cuerpo = md(re.sub(r"^#\s+.+\n", "", leer(p), count=1)) if ext == ".md" else "<pre>" + html.escape(leer(p)) + "</pre>"
    return f"<details class='doc'><summary>{nombre}</summary><div class='md'>{cuerpo}</div></details>"


def entregas(base):
    out = []
    for sub, nombre in SECCIONES:
        fs = archivos(base / sub) if sub else [p for p in sorted(base.glob("*.md")) if p.name not in ("ficha.md", "recorrido.md", "semana.md")]
        if not fs:
            continue
        medios = [p for p in fs if p.suffix.lower() in IMG | VID]
        out.append(f"<section><h2>{nombre}</h2>" + "".join(tarjeta(p) for p in fs if p not in medios)
                   + (f"<div class='galeria'>{''.join(tarjeta(p) for p in medios)}</div>" if medios else "") + "</section>")
    return "".join(out) or "<p class='vacio'>Todavía no hay nada acá. Cada cosa que terminemos va a aparecer en esta parte.</p>"


def ficha_html(base):
    """Los renglones "- Dato: valor" como lista fácil de leer; el resto, como texto."""
    datos, resto = [], []
    for l in leer(base / "ficha.md").split("\n")[1:]:
        m = re.match(r"^- ([^:]{2,60}):\s*(.*)$", l)
        if m and not resto:
            if m.group(1) != "Registro" and m.group(2).strip():
                datos.append(f"<div><dt>{inline(m.group(1))}</dt><dd>{inline(m.group(2))}</dd></div>")
        elif l.strip() or resto:
            resto.append(l)
    return f"<dl class='ficha'>{''.join(datos)}</dl><div class='md'>{md(chr(10).join(resto))}</div>"


DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]


def semana_html(base):
    """semana.md: la rutina por días, el modo de la semana y el contenido. Marca el día de hoy."""
    t = leer(base / "semana.md")
    if not t:
        return "<p class='vacio'>Todavía no armamos tu semana. Cuando lleguemos a ese paso, acá vas a ver qué te toca cada día.</p>"
    import datetime
    hoy = DIAS[datetime.date.today().weekday()]
    mala = re.search(r"^Modo:\s*semana mala", t, re.M | re.I)
    t = re.sub(r"^Modo:.*\n?", "", re.sub(r"^#\s+.+\n", "", t, count=1), flags=re.M)
    cuerpo = md(t)
    cuerpo = re.sub(r"<tr><td>(" + hoy + r")</td>", r"<tr class='hoy'><td>\1 (hoy)</td>", cuerpo, count=1, flags=re.I)
    aviso = "<p class='mala'>Esta semana es una semana mala: quedó solo lo mínimo para que el sistema no se corte.</p>" if mala else ""
    return aviso + f"<div class='md'>{cuerpo}</div>"


def pagina(base, otros):
    plantilla = leer(AQUI / "oficina.html")
    if base:
        pasos, punto, toca = recorrido(base)
        ficha = leer(base / "ficha.md")
        nombre = ficha.split("\n")[0].lstrip("# ").strip() or base.name
        m = re.search(r"^- Contacto:\s*([^\s,(]+)", ficha, re.M)
        datos = {"negocio": nombre, "persona": m.group(1) if m else "", "punto": punto, "pasos": pasos, "toca": toca}
        ent, fic, sem = entregas(base), ficha_html(base), semana_html(base)
    else:
        datos = {"negocio": "", "persona": "", "punto": "", "pasos": [], "toca": []}
        ent = fic = sem = "<p class='vacio'>Todavía no hay nada acá. Abrí Claude y escribí <b>hola</b> para empezar.</p>"
    datos["agentes"], datos["agenteDe"] = AGENTES, AGENTE_DE
    enlaces = "".join(f"<a href='{quote(f)}'>{html.escape(n)}</a>" for f, n in otros)
    # "<" escapado: un texto del negocio nunca puede cerrar la etiqueta script
    js = json.dumps(datos, ensure_ascii=False).replace("<", "\\u003c")
    partes = {"DATOS": js, "ENTREGAS": ent, "FICHA": fic, "SEMANA": sem, "OTROS": f"<nav class='otros'>Tus otros negocios: {enlaces}</nav>" if otros else ""}
    return re.sub(r"\{\{(DATOS|ENTREGAS|FICHA|SEMANA|OTROS|VERSION)\}\}", lambda m: partes.get(m.group(1), m.group(0)), plantilla)


def main():
    SAL.mkdir(exist_ok=True)
    activo = leer(NEG / ".activo").strip()
    negocios = sorted([d for d in NEG.iterdir() if d.is_dir()], key=lambda d: (d.name != activo, d.name)) if NEG.exists() else []
    archivo = {d: ("index.html" if i == 0 else f"{d.name}.html") for i, d in enumerate(negocios)}
    nombres = {d: (leer(d / "ficha.md").split("\n")[0].lstrip("# ").strip() or d.name) for d in negocios}
    paginas = {archivo[d]: pagina(d, [(archivo[o], nombres[o]) for o in negocios if o != d]) for d in negocios} or {"index.html": pagina(None, [])}
    version = hashlib.sha1("".join(paginas.values()).encode("utf-8")).hexdigest()[:12]
    for f, t in paginas.items():
        (SAL / f).write_text(t.replace("{{VERSION}}", version), encoding="utf-8")
    (SAL / "version.js").write_text(f'window.VERSION="{version}";', encoding="utf-8")
    shutil.copy(AQUI / "oficina.js", SAL / "oficina.js")
    if not (SAL / "estado.js").exists():
        (SAL / "estado.js").write_text("window.ESTADO={};", encoding="utf-8")
    print(f"Oficina lista: {SAL / 'index.html'}")


if __name__ == "__main__":
    main()
