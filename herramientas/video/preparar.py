"""Prepara los videos crudos de un proyecto de edición.

Uso:  bash herramientas/sistema.sh preparar <carpeta-del-video> [--modelo large-v3-turbo] [--idioma es]

En <carpeta-del-video>/material/ están los videos tal como los grabó la persona (uno o varios: tomas).
Deja en <carpeta-del-video>/trabajo/:
  tomaN.mp4         video normalizado 1080x1920, 30 cuadros, con cuadros clave seguidos (para cortar exacto)
  voz_tN.wav        audio de cada toma, 48 kHz mono
  palabras.json     cada palabra con su tiempo, por toma
  frases.txt        las frases numeradas, para elegir cuáles van
  cara.json         dónde está la cara en cada toma (centro en px del cuadro 1080x1920)
  muestra_tN.jpg    tres cuadros de cada toma, para mirar encuadre, luz y marcas de agua
"""
import argparse, json, subprocess, sys
from pathlib import Path

VIDEO_EXT = {".mp4", ".mov", ".m4v", ".mkv", ".webm"}


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        sys.exit(f"Falló: {' '.join(cmd[:4])}...\n{r.stderr[-1500:]}")
    return r.stdout


def probe(p):
    out = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
               "stream=width,height:stream_side_data=rotation:format=duration", "-of", "json", str(p)])
    d = json.loads(out)
    st = d["streams"][0]
    w, h = st["width"], st["height"]
    rot = 0
    for sd in st.get("side_data_list", []) or []:
        if "rotation" in sd:
            rot = abs(int(sd["rotation"]))
    if rot in (90, 270):
        w, h = h, w
    return w, h, float(d["format"]["duration"])


def normalizar(src, dst):
    # Llena el cuadro vertical 1080x1920 (si el video es horizontal, recorta al centro).
    vf = "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p"
    run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-map", "0:v:0", "-map", "0:a:0?", "-vf", vf,
         "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-g", "15", "-c:a", "aac", "-b:a", "256k",
         "-ar", "48000", "-avoid_negative_ts", "make_zero", "-movflags", "+faststart", str(dst)])


def cara(video, dur):
    try:
        import cv2
    except ImportError:
        return None
    cas = cv2.CascadeClassifier()
    # Se lee desde memoria: en Windows falla si el nombre de usuario tiene tildes
    xml = (Path(cv2.data.haarcascades) / "haarcascade_frontalface_default.xml").read_text(encoding="utf-8")
    fs = cv2.FileStorage(xml, cv2.FILE_STORAGE_READ | cv2.FILE_STORAGE_MEMORY)
    if not cas.read(fs.getFirstTopLevelNode()) or cas.empty():
        return None
    cap = cv2.VideoCapture(str(video))
    xs, ys, hs = [], [], []
    for i in range(24):
        cap.set(cv2.CAP_PROP_POS_MSEC, (dur * (i + 0.5) / 24) * 1000)
        ok, fr = cap.read()
        if not ok:
            continue
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        f = cas.detectMultiScale(g, 1.1, 6, minSize=(160, 160))
        if len(f):
            x, y, w, h = max(f, key=lambda r: r[2] * r[3])
            xs.append(x + w / 2); ys.append(y + h / 2); hs.append(h)
    cap.release()
    if not xs:
        return None
    med = lambda v: sorted(v)[len(v) // 2]
    return {"x": round(med(xs)), "y": round(med(ys)), "alto": round(med(hs)), "muestras": len(xs)}


def frases_de(palabras, toma, n0):
    out, cur = [], []
    for i, p in enumerate(palabras):
        cur.append(p)
        sig = palabras[i + 1] if i + 1 < len(palabras) else None
        corta = sig is None or sig["s"] - p["e"] > 0.35 or p["t"].rstrip().endswith((".", "?", "!"))
        if corta:
            out.append({"n": n0 + len(out), "toma": toma, "desde": cur[0]["s"], "hasta": cur[-1]["e"],
                        "texto": " ".join(x["t"] for x in cur)})
            cur = []
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("carpeta")
    ap.add_argument("--modelo", default="large-v3-turbo")
    ap.add_argument("--idioma", default="es")
    a = ap.parse_args()
    base = Path(a.carpeta).resolve()
    mat, tra = base / "material", base / "trabajo"
    tra.mkdir(exist_ok=True)
    crudos = sorted(p for p in mat.iterdir() if p.suffix.lower() in VIDEO_EXT)
    if not crudos:
        sys.exit(f"No hay videos en {mat}")

    from faster_whisper import WhisperModel
    print(f"Cargando el transcriptor ({a.modelo})...", flush=True)
    modelo = WhisperModel(a.modelo, device="cpu", compute_type="int8")

    todas, frases, caras = [], [], {}
    for t, src in enumerate(crudos, 1):
        w, h, dur = probe(src)
        tiene_audio = run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(src)]).strip()
        if not tiene_audio:
            sys.exit(f"El video {src.name} no tiene sonido. Pedile a la persona el archivo original tal como salió del celular.")
        print(f"Toma {t}: {src.name} ({w}x{h}, {dur:.1f} s)", flush=True)
        dst = tra / f"toma{t}.mp4"
        normalizar(src, dst)
        run(["ffmpeg", "-v", "error", "-y", "-i", str(dst), "-vn", "-ac", "1", "-ar", "48000", str(tra / f"voz_t{t}.wav")])
        run(["ffmpeg", "-v", "error", "-y", "-i", str(dst), "-vf",
             f"select='eq(n\\,15)+eq(n\\,{int(dur*15)})+eq(n\\,{max(int(dur*30)-30,16)})',scale=360:-1,tile=3x1",
             "-frames:v", "1", "-update", "1", str(tra / f"muestra_t{t}.jpg")])
        segs, _ = modelo.transcribe(str(tra / f"voz_t{t}.wav"), language=a.idioma, word_timestamps=True,
                                    vad_filter=False, beam_size=5, condition_on_previous_text=False)
        pal = []
        for s in segs:
            for wd in s.words or []:
                txt = wd.word.strip()
                if txt:
                    pal.append({"t": txt, "s": round(wd.start, 3), "e": round(wd.end, 3)})
        todas.append({"toma": t, "archivo": src.name, "duracion": round(dur, 3), "palabras": pal})
        frases += frases_de(pal, t, len(frases) + 1)
        c = cara(dst, dur)
        caras[t] = c or {"x": 540, "y": 800, "alto": 0, "muestras": 0}
        print(f"  {len(pal)} palabras, cara {'encontrada' if c else 'NO encontrada (se usa el centro)'}", flush=True)

    (tra / "palabras.json").write_text(json.dumps({"tomas": todas}, ensure_ascii=False, indent=1), encoding="utf-8")
    (tra / "cara.json").write_text(json.dumps(caras, indent=1), encoding="utf-8")
    with open(tra / "frases.txt", "w", encoding="utf-8") as f:
        for fr in frases:
            f.write(f"{fr['n']:>3}  T{fr['toma']}  {fr['desde']:7.2f}-{fr['hasta']:7.2f}  {fr['texto']}\n")
    print(f"Listo: {len(frases)} frases en {tra / 'frases.txt'}")


if __name__ == "__main__":
    main()
