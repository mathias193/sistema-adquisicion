"""Arma el panel con todo lo entregado de cada negocio.

Uso:  python3 herramientas/panel/armar.py
Lee mi-negocio/ y deja panel/index.html (se abre con doble clic, sin internet).
Solo usa la biblioteca estándar de Python.
"""
import html, re
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
NEG = RAIZ / "mi-negocio"
SAL = RAIZ / "panel"
IMG = {".png", ".jpg", ".jpeg", ".webp"}
VID = {".mp4", ".mov"}
SECCIONES = [("", "Estrategia"), ("entregas/perfiles", "Perfiles"), ("entregas/contenido", "Contenido"),
             ("entregas/pagina", "Página"), ("entregas/anuncios", "Anuncios"), ("entregas/campanas", "Campañas"),
             ("entregas/ventas", "Ventas"), ("entregas/revisiones", "Revisiones"), ("entregas/comunidad", "Comunidad")]
OCULTAR = {"trabajo", "material", "_cuadros", "img", "node_modules", "sitio"}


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
    return "../" + p.relative_to(RAIZ).as_posix()


def estado_recorrido(base):
    r = base / "recorrido.md"
    if not r.exists():
        return 0, 0, ""
    t = r.read_text(encoding="utf-8")
    filas = [l for l in t.split("\n") if re.match(r"^\|\s*\d+\s*\|", l)]
    hechos = sum(1 for f in filas if re.search(r"\|\s*(hecho|listo|completo)", f, re.I))
    m = re.search(r"Punto de partida:\s*(.+)", t)
    return hechos, len(filas), (m.group(1).strip() if m else "")


def archivos(carpeta):
    if not carpeta.exists():
        return []
    res = []
    for p in sorted(carpeta.rglob("*")):
        if not p.is_file() or any(x in OCULTAR for x in p.relative_to(carpeta).parts[:-1]) or p.name.startswith("."):
            continue
        if p.suffix.lower() in {".md", ".txt"} | IMG | VID or p.name == "index.html":
            res.append(p)
    return res


def tarjeta(p, base):
    nombre = p.relative_to(base).as_posix()
    ext = p.suffix.lower()
    if ext in IMG:
        return f"<a class='mini' href='{rel(p)}' target='_blank'><img src='{rel(p)}' loading='lazy'><span>{html.escape(nombre)}</span></a>"
    if ext in VID:
        return f"<div class='mini'><video src='{rel(p)}' controls preload='metadata'></video><span>{html.escape(nombre)}</span></div>"
    if p.name == "index.html":
        return f"<p class='doc'><a href='{rel(p)}' target='_blank'>Ver la página ({html.escape(nombre)})</a></p>"
    cuerpo = md(p.read_text(encoding="utf-8", errors="replace")) if ext == ".md" else "<pre>" + html.escape(p.read_text(encoding="utf-8", errors="replace")) + "</pre>"
    return f"<details class='doc'><summary>{html.escape(nombre)}</summary><div class='md'>{cuerpo}</div></details>"


def negocio(base, activo):
    hechos, total, punto = estado_recorrido(base)
    pct = int(100 * hechos / total) if total else 0
    ficha = base / "ficha.md"
    titulo = ficha.read_text(encoding="utf-8").split("\n")[0].lstrip("# ").strip() if ficha.exists() else base.name
    partes = [f"<section class='negocio'><div class='cab'><h1>{html.escape(titulo)}</h1>"
              + ("<span class='activo'>Activo</span>" if activo else "") + "</div>"
              + (f"<p class='punto'>Punto de partida: {html.escape(punto)}</p>" if punto else "")
              + f"<div class='barra'><div style='width:{pct}%'></div></div><p class='avance'>{hechos} de {total} pasos hechos</p>"]
    for sub, nombre in SECCIONES:
        carpeta = base / sub if sub else base
        fs = [p for p in (archivos(carpeta) if sub else sorted(base.glob("*.md")))]
        if not fs:
            continue
        imgs = [p for p in fs if p.suffix.lower() in IMG | VID]
        docs = [p for p in fs if p not in imgs]
        partes.append(f"<h2>{nombre}</h2>" + "".join(tarjeta(p, base) for p in docs)
                      + (f"<div class='galeria'>{''.join(tarjeta(p, base) for p in imgs)}</div>" if imgs else ""))
    return "".join(partes) + "</section>"


def main():
    SAL.mkdir(exist_ok=True)
    activo = (NEG / ".activo").read_text().strip() if (NEG / ".activo").exists() else ""
    negocios = sorted([d for d in NEG.iterdir() if d.is_dir()], key=lambda d: d.name != activo) if NEG.exists() else []
    cuerpo = "".join(negocio(d, d.name == activo) for d in negocios) or "<p>Todavía no hay entregas.</p>"
    css = """
    *{box-sizing:border-box}body{margin:0;font:16px/1.55 -apple-system,Segoe UI,Inter,sans-serif;background:#F4F6FA;color:#0B1220}
    header{background:#05080F;color:#fff;padding:28px 6vw}header b{font-size:20px}header span{color:#9AA6BD;margin-left:10px}
    main{max-width:1000px;margin:0 auto;padding:30px 5vw 80px}.negocio{background:#fff;border-radius:22px;padding:30px;margin-bottom:30px;box-shadow:0 10px 30px rgba(10,20,40,.06)}
    .cab{display:flex;align-items:center;gap:12px}h1{margin:0;font-size:28px}.activo{background:#3FD0FF22;color:#0A7FA8;font-weight:700;font-size:13px;padding:4px 10px;border-radius:99px}
    .punto{color:#4A5568;margin:6px 0 14px}.barra{height:10px;background:#E8ECF3;border-radius:99px;overflow:hidden}.barra div{height:100%;background:linear-gradient(90deg,#3FD0FF,#1F7BFF)}
    .avance{font-size:14px;color:#4A5568}h2{margin:30px 0 10px;font-size:20px;border-top:1px solid #E8ECF3;padding-top:22px}
    details.doc{border:1px solid #E8ECF3;border-radius:14px;margin:8px 0;padding:12px 16px}summary{cursor:pointer;font-weight:600}
    .md{padding-top:8px}.md h2,.md h3,.md h4,.md h5{border:0;padding:0;margin:18px 0 6px}.tabla{overflow-x:auto}table{border-collapse:collapse;font-size:14px;margin:10px 0}
    th,td{border:1px solid #E8ECF3;padding:6px 10px;text-align:left;vertical-align:top}th{background:#F4F6FA}pre{background:#F4F6FA;padding:12px;border-radius:10px;white-space:pre-wrap}
    blockquote{border-left:3px solid #3FD0FF;margin:8px 0;padding:4px 12px;color:#4A5568}.galeria{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-top:10px}
    .mini{display:block;text-decoration:none;color:#4A5568;font-size:12px}.mini img,.mini video{width:100%;border-radius:12px;background:#000;display:block}.mini span{display:block;margin-top:4px;word-break:break-all}
    a{color:#1F7BFF}.doc a{font-weight:600}"""
    (SAL / "index.html").write_text(f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Panel · Sistema de Adquisición</title><style>{css}</style></head><body>
<header><b>Sistema de Adquisición</b><span>Rostagnol Media · tu panel de entregas</span></header><main>{cuerpo}</main></body></html>""", encoding="utf-8")
    print(f"Panel listo: {SAL / 'index.html'}")


if __name__ == "__main__":
    main()
