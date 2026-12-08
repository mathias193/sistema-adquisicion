"""Arma los cortes de un video a partir de las frases elegidas.

Uso:  herramientas/.venv/bin/python herramientas/video/armar.py <carpeta-del-video>

Lee <carpeta>/edicion.json (lo escribe Claude) y <carpeta>/trabajo/palabras.json (lo deja preparar.py).
Cada corte se hace en el punto más silencioso alrededor de la frase, sin pisar la palabra vecina,
con micro fundidos de 6 ms. Deja:
  trabajo/voz.wav     la voz final, con todos los cortes
  trabajo/props.json  todo lo que necesita el motor de edición
  trabajo/cortes.txt  el detalle de cada corte, para revisar
"""
import json, math, subprocess, sys, wave
from pathlib import Path

import numpy as np

FPS = 30


def cargar_wav(p):
    with wave.open(str(p)) as w:
        sr = w.getframerate()
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return a, sr


def _norm(x):
    import unicodedata
    x = unicodedata.normalize("NFD", x.lower())
    return "".join(c for c in x if c.isalnum() and unicodedata.category(c) != "Mn")


def corregir(palabras, correcciones):
    """Arregla palabras mal escuchadas en los subtítulos: {"me di": "medí"}. Puede unir o separar palabras."""
    for mal, bien in (correcciones or {}).items():
        claves = [_norm(w) for w in mal.split()]
        nuevas = bien.split()
        i = 0
        while i + len(claves) <= len(palabras):
            if [_norm(w["t"]) for w in palabras[i:i + len(claves)]] == claves:
                tramo = palabras[i:i + len(claves)]
                s, e = tramo[0]["s"], tramo[-1]["e"]
                ult = tramo[-1]["t"]
                cola = ult[len(ult.rstrip(".,;:!?…")):]  # conserva el signo final
                paso = (e - s) / len(nuevas)
                reemplazo = [{"t": w + (cola if k == len(nuevas) - 1 else ""), "s": round(s + k * paso, 3), "e": round(s + (k + 1) * paso, 3)}
                             for k, w in enumerate(nuevas)]
                palabras[i:i + len(claves)] = reemplazo
                i += len(nuevas)
            else:
                i += 1
    return palabras


def main():
    base = Path(sys.argv[1]).resolve()
    tra = base / "trabajo"
    ed = json.loads((base / "edicion.json").read_text(encoding="utf-8"))
    pj = json.loads((tra / "palabras.json").read_text(encoding="utf-8"))
    pal = {t["toma"]: t["palabras"] for t in pj["tomas"]}
    audio = {t: cargar_wav(tra / f"voz_t{t}.wav") for t in pal}

    # frases.txt numeradas -> rangos
    numeradas, n = {}, 1
    for t in sorted(pal):
        ws, cur = pal[t], []
        for i, p in enumerate(ws):
            cur.append(p)
            sig = ws[i + 1] if i + 1 < len(ws) else None
            if sig is None or sig["s"] - p["e"] > 0.35 or p["t"].rstrip().endswith((".", "?", "!")):
                numeradas[n] = (t, cur[0]["s"], cur[-1]["e"]); n += 1; cur = []

    def db(t, x):
        a, sr = audio[t]
        i0 = int(x * sr); i1 = i0 + sr // 100
        if i0 < 0 or i1 > len(a):
            return -90.0
        s = float(np.mean(a[i0:i1] ** 2))
        return 10 * math.log10(s + 1e-12)

    def mas_silencioso(t, desde, hasta, preferir):
        best, x = None, desde
        while x <= hasta:
            e = db(t, x) + 6 * abs(x - preferir)
            if best is None or e < best[1]:
                best = (x, e)
            x += 0.005
        return best[0]

    # piso de ruido de cada toma: el silencio real está unos dB arriba del 5% más bajo
    piso = {}
    for t, (a, sr) in audio.items():
        v = a[: len(a) // (sr // 100) * (sr // 100)].reshape(-1, sr // 100)
        e = 10 * np.log10(np.mean(v ** 2, axis=1) + 1e-12)
        piso[t] = float(np.percentile(e, 5)) + 8

    bloque_actual = ed.get("bloques", [{"id": "a"}])[0]["id"]
    crudos = []
    for fr in ed["frases"]:
        if "n" in fr:
            if fr["n"] not in numeradas:
                sys.exit(f"La frase {fr['n']} no existe en frases.txt")
            t, cs, ce = numeradas[fr["n"]]
        else:
            t, cs, ce = fr["toma"], fr["desde"], fr["hasta"]
        bloque_actual = fr.get("bloque", bloque_actual)
        ws = pal[t]
        idx = [i for i, w in enumerate(ws) if cs - 0.006 <= (w["s"] + w["e"]) / 2 <= ce + 0.006]
        if not idx:
            sys.exit(f"No encuentro palabras en la frase {fr}")
        pe = ws[idx[0] - 1]["e"] if idx[0] > 0 else max(0.0, cs - 0.5)
        ns = ws[idx[-1] + 1]["s"] if idx[-1] + 1 < len(ws) else ce + 0.5
        if fr.get("exacto"):  # corte a mano, justo donde se indicó
            crudos.append({"bloque": bloque_actual, "toma": t, "s": cs, "e": ce, "idx": idx, "ws": cs, "we": ce, "pegado": False})
            continue
        sil = lambda x: db(t, x) < piso[t] and db(t, x + 0.01) < piso[t] + 3
        ini, x = None, cs
        while x > max(pe + 0.01, cs - 0.40):
            if sil(x):
                ini = max(x - 0.015, pe + 0.005); break
            x -= 0.005
        if ini is None:
            lo, hi = max(cs - 0.14, pe + 0.01), cs - 0.004
            ini = mas_silencioso(t, lo, hi, cs - 0.06) if hi > lo else (pe + cs) / 2
        fin, x = None, ce
        while x < min(ns - 0.01, ce + 0.40):
            if sil(x):
                fin = min(x + 0.04, ns - 0.01)
                while fin > x and db(t, fin) > piso[t]:
                    fin -= 0.005
                break
            x += 0.005
        if fin is None:
            lo, hi = ce + 0.01, min(ce + 0.20, ns - 0.012)
            fin = mas_silencioso(t, lo, hi, ce + 0.11) if hi > lo else (ce + ns) / 2
        crudos.append({"bloque": bloque_actual, "toma": t, "s": max(0.0, ini), "e": fin, "idx": idx,
                       "ws": cs, "we": ce, "pegado": False})

    # frases seguidas de la misma toma: una sola frontera en el punto más silencioso
    for a, b in zip(crudos, crudos[1:]):
        if a["toma"] == b["toma"] and 0 <= b["s"] - a["e"] < 0.05:
            f = mas_silencioso(a["toma"], a["we"], b["ws"], (a["we"] + b["ws"]) / 2) if b["ws"] > a["we"] else a["we"]
            a["e"] = b["s"] = f; b["pegado"] = True

    segs, cum, rep = [], 0.0, []
    for c in crudos:
        t, ini, fin = c["toma"], c["s"], c["e"]
        ws = pal[t]
        palabras = [{"t": ws[i]["t"], "s": round(cum + max(0.0, ws[i]["s"] - ini), 3),
                     "e": round(cum + min(fin - ini, ws[i]["e"] - ini), 3)} for i in c["idx"]]
        palabras = corregir(palabras, ed.get("correcciones"))
        segs.append({"bloque": c["bloque"], "toma": t, "s": round(ini, 4), "e": round(fin, 4), "ini": round(cum, 4),
                     "pegado": c["pegado"], "palabras": palabras})
        rep.append(f"{c['bloque']:>4} T{t} {ini:8.3f}-{fin:8.3f}  dB {db(t, ini):6.1f}/{db(t, fin):6.1f}  "
                   + ("(sigue) " if c["pegado"] else "") + " ".join(ws[i]["t"] for i in c["idx"]))
        cum += fin - ini
    for s in segs:  # cada plano anclado al audio: error de sincronía de medio cuadro como máximo
        fin_cum = s["ini"] + (s["e"] - s["s"])
        f0, f1 = round(s["ini"] * FPS), round(fin_cum * FPS)
        s["from"], s["dur"] = f0, f1 - f0
        s["trim"] = round((s["s"] + (f0 / FPS - s["ini"])) * FPS)

    # voz final
    tomas = sorted({s["toma"] for s in segs})
    pos = {t: i for i, t in enumerate(tomas)}
    filtros = []
    for i, s in enumerate(segs):
        d = s["e"] - s["s"]
        fi = "" if s["pegado"] else ",afade=t=in:d=0.006"
        fo = "" if (i + 1 < len(segs) and segs[i + 1]["pegado"]) else f",afade=t=out:st={d - 0.006:.4f}:d=0.006"
        filtros.append(f"[{pos[s['toma']]}:a]atrim={s['s']:.4f}:{s['e']:.4f},asetpts=PTS-STARTPTS{fi}{fo}[a{i}]")
    filtros.append("".join(f"[a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1[out]")
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for t in tomas:
        cmd += ["-i", str(tra / f"voz_t{t}.wav")]
    cmd += ["-filter_complex", ";".join(filtros), "-map", "[out]", "-ar", "48000", "-ac", "1", str(tra / "voz.wav")]
    subprocess.run(cmd, check=True)

    caras = json.loads((tra / "cara.json").read_text()) if (tra / "cara.json").exists() else {}
    props = {k: v for k, v in ed.items() if k not in ("frases", "correcciones")}
    props.setdefault("caras", {str(t): caras.get(str(t), {"x": 540, "y": 800}) for t in tomas})
    props["segs"] = segs
    props["voz"] = round(cum, 4)
    (tra / "props.json").write_text(json.dumps(props, ensure_ascii=False, indent=1), encoding="utf-8")
    (tra / "cortes.txt").write_text("\n".join(rep) + f"\n\nDuración de la voz: {cum:.2f} s\n", encoding="utf-8")
    print("\n".join(rep))
    print(f"Voz final: {cum:.2f} s · {len(segs)} frases")


if __name__ == "__main__":
    main()
