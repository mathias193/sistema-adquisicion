"""Herramientas de Socio C3, iguales en Mac y en Windows.

Se llama siempre con:  bash herramientas/sistema.sh <orden> ...
  revisar                          qué programas hay y cuáles faltan (no instala nada)
  instalar                         instala lo que falta para video e imágenes (con el OK de la persona)
  preparar <carpeta>               transcribe y prepara los videos crudos
  armar <carpeta>                  arma los cortes desde edicion.json
  transcribir <archivo>            pasa a texto una llamada o un audio (para revisar ventas)
  render <carpeta> [nombre]        genera el video final y la hoja para revisar
  imagenes <carpeta>               genera las láminas de un carrusel o de historias
  panel [--abrir]                  actualiza la oficina (y la abre)
  copiar <archivo>                 copia un texto al portapapeles, con tildes
  abrir <archivo-o-link>           lo abre para que la persona lo vea
  clave <NOMBRE>                   guarda en .env la clave que la persona tiene copiada, sin mostrarla
  anuncios <busqueda> <pais> ...   anuncios repetidos del rubro con Apify (ver anuncios-ganadores)
"""
import json, os, platform, re, shutil, subprocess, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
MOTOR = AQUI / "motor-video"
WIN = os.name == "nt"
MAC = sys.platform == "darwin"
VENV = AQUI / ".venv" / ("Scripts/python.exe" if WIN else "bin/python")
CLI = MOTOR / "node_modules" / "@remotion" / "cli" / "remotion-cli.js"


def refrescar_path():
    """Un programa recién instalado no aparece hasta reiniciar la app: lo buscamos igual."""
    extra = []
    if WIN:
        import winreg
        for raiz, clave in ((winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Control\Session Manager\Environment"),
                            (winreg.HKEY_CURRENT_USER, "Environment")):
            try:
                with winreg.OpenKey(raiz, clave) as k:
                    extra += os.path.expandvars(winreg.QueryValueEx(k, "Path")[0]).split(";")
            except OSError:
                pass
    elif MAC:
        extra = ["/opt/homebrew/bin", "/usr/local/bin"]
    actual = os.environ.get("PATH", "").split(os.pathsep)
    os.environ["PATH"] = os.pathsep.join(actual + [p for p in extra if p and p not in actual])


def correr(cmd, **kw):
    r = subprocess.run([str(c) for c in cmd], **kw)
    if r.returncode != 0:
        sys.exit(f"Falló: {Path(str(cmd[0])).name} {' '.join(str(c) for c in cmd[1:4])}")
    return r


def salida(cmd):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.returncode, r.stdout + r.stderr


def version_node():
    n = shutil.which("node")
    if not n:
        return None
    m = re.match(r"v(\d+)", salida([n, "-v"])[1])
    return int(m.group(1)) if m else None


# ---------- equipo ----------
def faltantes():
    f = {}
    if MAC and not shutil.which("brew"):
        f["homebrew"] = "instalador de programas para Mac"
    if WIN and not shutil.which("winget"):
        f["winget"] = "instalador de programas de Windows (se actualiza desde Microsoft Store: Instalador de aplicación)"
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        f["ffmpeg"] = "cortar, unir y medir audio y video"
    if (version_node() or 0) < 18:
        f["node"] = "motor que arma los videos, las imágenes y publica la página"
    if not VENV.exists() or salida([VENV, "-c", "import faster_whisper, cv2; cv2.CascadeClassifier"])[0] != 0:
        f["transcriptor"] = "pasa la voz a texto palabra por palabra"
    if not CLI.exists():
        f["motor-video"] = "arma la edición (gráficos, subtítulos, efectos)"
    return f


def revisar():
    print(f"SISTEMA {'Windows' if WIN else 'Mac' if MAC else platform.system()} {platform.machine()}")
    print(f"ESPACIO {shutil.disk_usage(RAIZ).free // 10**9} GB libres")
    print(f"OK python {platform.python_version()}")
    f = faltantes()
    for x in ("homebrew" if MAC else "winget", "ffmpeg", "node", "transcriptor", "motor-video"):
        print(f"FALTA {x} · {f[x]}" if x in f else f"OK {x}")


def instalar():
    f = faltantes()
    gestor = "homebrew" if MAC else "winget"
    if gestor in f and ("ffmpeg" in f or "node" in f):
        sys.exit(f"FALTA {gestor}: instalarlo primero (ver preparar-equipo)")
    ids = {"ffmpeg": ("ffmpeg", "Gyan.FFmpeg"), "node": ("node", "OpenJS.NodeJS.LTS")}
    for x, (brew, winget) in ids.items():
        if x in f:
            print(f"Instalando {x}...", flush=True)
            if WIN:  # winget devuelve error si ya estaba: se comprueba al final
                subprocess.run(["winget", "install", "--id", winget, "-e", "--silent", "--accept-package-agreements", "--accept-source-agreements"])
            else:
                correr(["brew", "install", brew])
    refrescar_path()
    if "transcriptor" in f:
        print("Instalando el transcriptor...", flush=True)
        if not VENV.exists():
            correr([sys.executable, "-m", "venv", AQUI / ".venv"])
        correr([VENV, "-m", "pip", "install", "-q", "--upgrade", "pip"])
        correr([VENV, "-m", "pip", "install", "-q", "faster-whisper>=1.0.3", "numpy", "opencv-python-headless<5"])
    npm = shutil.which("npm")
    if not npm:
        sys.exit("Node quedó instalado pero todavía no aparece: cerrar y volver a abrir Claude, y repetir.")
    print("Instalando el motor de edición...", flush=True)
    correr([npm, "install", "--silent", "--no-fund", "--no-audit"], cwd=MOTOR)
    f = faltantes()
    print("LISTO" if not f else "FALTA " + ", ".join(f))
    sys.exit(1 if f else 0)


# ---------- video e imágenes ----------
def remotion(*args):
    node = shutil.which("node")
    if not node or not CLI.exists():
        sys.exit("FALTA el motor de edición: usar preparar-equipo")
    correr([node, CLI, "render", "src/index.ts", *args, "--log=error"], cwd=MOTOR)


def render(carpeta, nombre=None):
    base = Path(carpeta).resolve()
    tra, sal = base / "trabajo", base / "salida"
    if not (tra / "props.json").exists():
        sys.exit("Falta trabajo/props.json: correr armar primero")
    sal.mkdir(exist_ok=True)
    shutil.rmtree(tra / "sonidos", ignore_errors=True)
    shutil.copytree(MOTOR / "sonidos", tra / "sonidos")
    crudo, final = tra / "render.mp4", sal / f"{nombre or base.name}.mp4"
    remotion("video", crudo, f"--public-dir={tra}", f"--props={tra / 'props.json'}",
             "--codec=h264", "--crf=17", "--audio-bitrate=320k", "--concurrency=50%")
    # volumen estándar de redes: -14 LUFS, pico -1 dB, en dos pasadas
    _, t = salida(["ffmpeg", "-hide_banner", "-i", crudo, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"])
    bloques = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", t)
    if not bloques:
        sys.exit("No pude medir el volumen del video")
    m = json.loads(bloques[-1])
    af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
    correr(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", final])
    # un cuadro cada 2 segundos, para revisar de un vistazo
    correr(["ffmpeg", "-v", "error", "-y", "-i", final, "-vf", "fps=1/2,scale=216:-1,tile=6x5", "-frames:v", "1", "-update", "1", tra / "hoja.jpg"])
    _, t = salida(["ffmpeg", "-hide_banner", "-i", final, "-af", "ebur128=peak=true", "-f", "null", "-"])
    for l in re.findall(r"^\s+((?:I|Peak):.*)$", t, re.M)[-2:]:
        print(re.sub(r"\s+", " ", l))
    print(f"LISTO: {final}")


def imagenes(carpeta):
    base = Path(carpeta).resolve()
    if not (base / "pieza.json").exists():
        sys.exit("Falta pieza.json")
    sal, cua = base / "salida", base / "_cuadros"
    (base / "img").mkdir(exist_ok=True)
    for d in (sal, cua):
        shutil.rmtree(d, ignore_errors=True)
    sal.mkdir()
    remotion("pieza", cua, "--sequence", "--image-format=png", f"--public-dir={base}", f"--props={base / 'pieza.json'}")
    orden = sorted(cua.glob("*.png"), key=lambda p: int(re.findall(r"\d+", p.stem)[-1]))
    for i, p in enumerate(orden, 1):
        shutil.copy(p, sal / f"lamina-{i:02d}.png")
        print(f"lamina-{i:02d}.png")
    shutil.rmtree(cua, ignore_errors=True)
    print(f"LISTO: {sal}")


def con_venv(script, args):
    if not VENV.exists():
        sys.exit("FALTA el transcriptor: usar preparar-equipo")
    sys.exit(subprocess.run([str(VENV), str(AQUI / "video" / script), *args]).returncode)


# ---------- la computadora de la persona ----------
def copiar(archivo):
    t = Path(archivo).read_text(encoding="utf-8")
    if WIN:
        subprocess.run(["powershell", "-NoProfile", "-Command", "Set-Clipboard -Value (Get-Content -LiteralPath $env:RM_TEXTO -Raw -Encoding UTF8)"],
                       env={**os.environ, "RM_TEXTO": str(Path(archivo).resolve())}, check=True)
    else:
        subprocess.run(["pbcopy"], input=t.encode("utf-8"), env={**os.environ, "LANG": "en_US.UTF-8"}, check=True)
    print("COPIADO")


def abrir(que):
    if not re.match(r"https?://", que):
        que = str(Path(que).resolve())
        if not Path(que).exists():
            sys.exit(f"No existe: {que}")
    if WIN:
        os.startfile(que)
    else:
        subprocess.run(["open", que], check=True)
    print("ABIERTO")


def clave(nombre):
    """La persona copia la clave en la página del servicio; acá se guarda sin que pase por el chat."""
    if not re.fullmatch(r"[A-Z][A-Z0-9_]+", nombre):
        sys.exit("Nombre de clave inválido")
    cmd = ["powershell", "-NoProfile", "-Command", "Get-Clipboard"] if WIN else ["pbpaste"]
    v = subprocess.run(cmd, capture_output=True, text=True).stdout.strip()
    if not re.fullmatch(r"[\w.\-]{16,400}", v):
        sys.exit("Lo que está copiado no parece una clave. Pedile que toque de nuevo el botón de copiar.")
    if nombre == "APIFY_API_TOKEN" and not v.startswith("apify_api_"):
        sys.exit("Lo que está copiado no es la clave de Apify (empieza con apify_api_).")
    env = RAIZ / ".env"
    lineas = [l for l in (env.read_text(encoding="utf-8").splitlines() if env.exists() else []) if not l.startswith(nombre + "=")]
    env.write_text("\n".join(lineas + [f"{nombre}={v}"]) + "\n", encoding="utf-8")
    if not WIN:
        env.chmod(0o600)
    print(f"GUARDADA {nombre} (termina en {v[-4:]})")


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    refrescar_path()
    orden, args = sys.argv[1], sys.argv[2:]
    simples = {"revisar": revisar, "instalar": instalar, "render": render, "imagenes": imagenes, "copiar": copiar, "abrir": abrir, "clave": clave}
    if orden in simples:
        try:
            simples[orden](*args)
        except TypeError as e:
            sys.exit(f"Uso incorrecto de {orden}: {e}")
    elif orden in ("preparar", "armar", "transcribir"):
        con_venv(f"{orden}.py", args)
    elif orden == "panel":
        correr([sys.executable, AQUI / "panel" / "armar.py"])
        if "--abrir" in args:
            abrir(str(RAIZ / "panel" / "index.html"))
    elif orden == "estado":  # lo llaman los avisos automáticos de .claude/settings.json
        subprocess.run([sys.executable, str(AQUI / "panel" / "estado.py")])
    elif orden == "anuncios":
        sys.exit(subprocess.run([sys.executable, str(AQUI / "anuncios" / "buscar.py"), *args]).returncode)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
