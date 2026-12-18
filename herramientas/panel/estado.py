"""Avisa a la oficina quién está trabajando. Lo llama Claude Code solo (ver .claude/settings.json).

Recibe el aviso por la entrada estándar y deja panel/estado.js. Nunca muestra nada ni frena la conversación.
No guarda lo que escribe la persona: solo qué tarea está en marcha.
"""
import json, re, sys, time
from pathlib import Path

from equipo import AGENTE_DE, TAREA

SAL = Path(__file__).resolve().parents[2] / "panel"


def main():
    d = {} if sys.stdin.isatty() else json.loads(sys.stdin.buffer.read().decode("utf-8") or "{}")
    ev, f = d.get("hook_event_name", ""), SAL / "estado.js"
    SAL.mkdir(exist_ok=True)
    try:
        est = json.loads(re.sub(r"^window\.ESTADO=|;$", "", f.read_text(encoding="utf-8")))
    except (OSError, ValueError):
        est = {}
    skill = ""
    if ev == "PreToolUse":
        skill = str((d.get("tool_input") or {}).get("skill", "")).split(":")[-1]
    elif ev == "UserPromptSubmit":
        m = re.match(r"/([a-z-]+)", str(d.get("prompt", "")))
        skill = m.group(1) if m else ""
    if skill in AGENTE_DE:
        est.update(agente=AGENTE_DE[skill], tarea=TAREA[skill])
    est["trabajando"] = ev != "Stop" and "agente" in est
    est["hora"] = int(time.time())
    tmp = f.with_suffix(".tmp")
    tmp.write_text("window.ESTADO=" + json.dumps(est, ensure_ascii=False) + ";", encoding="utf-8")
    tmp.replace(f)
    if ev == "Stop":  # al terminar cada respuesta, la oficina queda al día
        import contextlib, io
        import armar
        with contextlib.redirect_stdout(io.StringIO()):
            armar.main()


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass
