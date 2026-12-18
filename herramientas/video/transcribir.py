"""Pasa a texto la grabación de una llamada, reunión o audio de venta.

Uso:  bash herramientas/sistema.sh transcribir <archivo> [--modelo large-v3-turbo] [--idioma es]

Acepta audio o video (mp3, m4a, wav, ogg, opus, mp4, mov...). Deja al lado un .txt con el mismo nombre,
con el texto por tramos y el minuto de cada uno, para revisar la conversación.
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("archivo")
    ap.add_argument("--modelo", default="large-v3-turbo")
    ap.add_argument("--idioma", default="es")
    a = ap.parse_args()
    src = Path(a.archivo).resolve()
    if not src.exists():
        sys.exit(f"No existe: {src}")
    with tempfile.TemporaryDirectory() as t:
        wav = Path(t) / "voz.wav"
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vn", "-ac", "1", "-ar", "16000", str(wav)],
                           capture_output=True, text=True, encoding="utf-8", errors="replace")
        if r.returncode != 0 or not wav.exists():
            sys.exit("No se pudo leer el sonido de ese archivo. Pedí el archivo original, tal como salió.")
        from faster_whisper import WhisperModel
        print(f"Cargando el transcriptor ({a.modelo})...", flush=True)
        modelo = WhisperModel(a.modelo, device="cpu", compute_type="int8")
        segs, _ = modelo.transcribe(str(wav), language=a.idioma, vad_filter=True, beam_size=5)
        lineas = []
        for s in segs:
            m, sg = divmod(int(s.start), 60)
            lineas.append(f"[{m:02d}:{sg:02d}] {s.text.strip()}")
    if not lineas:
        sys.exit("La grabación no tiene voz que se entienda.")
    dst = src.with_suffix(".txt")
    dst.write_text("\n".join(lineas) + "\n", encoding="utf-8")
    print(f"LISTO: {dst}")


if __name__ == "__main__":
    main()
