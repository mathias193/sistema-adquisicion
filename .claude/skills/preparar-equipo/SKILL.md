---
name: preparar-equipo
description: Revisa la computadora de la persona e instala lo que falta para que el Sistema de Adquisición pueda hacer todo (editar video, transcribir, publicar páginas). Explica en simple qué va a instalar y para qué, pide el OK y lo instala. Usar antes de la primera edición de video, cuando otro skill avisa que falta un programa, o cuando la persona dice "preparame la compu", "instalá lo que haga falta" o algo falla por un programa que no está.
---

# Preparar el equipo

La persona no tiene que saber qué es cada programa. Vos revisás, le decís en una línea qué falta y para qué, y lo instalás con su OK. Lo único que hace ella es escribir la contraseña de su computadora si se la pide.

## Paso 1. Revisar

En Mac, corré `bash herramientas/revisar-equipo.sh`. Te devuelve una línea por cosa: `OK` o `FALTA` con para qué sirve.

Si la línea `SISTEMA` dice que no es Mac, es Windows: seguí la sección "Windows" de abajo.

Si todo está `OK`, decilo en una línea y volvé a lo que se estaba haciendo.

## Paso 2. Explicar y pedir el OK

Mostrá solo lo que falta, en simple, por ejemplo:

```
Para editar tus videos me faltan 3 cosas en tu compu:
- un transcriptor, para pasar tu voz a texto y cortar exacto,
- el motor de edición, que arma los subtítulos, los gráficos y los efectos,
- Python, que lo necesita el transcriptor.

Ocupa unos 2 GB y tarda entre 5 y 10 minutos. Lo instalo yo; vos no tenés que hacer nada.

1. Dale, instalalo
2. Ahora no
```

Si el espacio libre (línea `ESPACIO`) es menor a 5 GB, avisalo antes.

## Paso 3. Instalar

### Si falta Homebrew

Homebrew es el instalador de programas de Mac y pide la contraseña de la computadora, así que lo corre la persona. Guiala así:

1. "Abrí la app Terminal (Comando + espacio, escribí Terminal y Enter)."
2. "Pegá esto y apretá Enter:" y dale el comando:
   `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
3. "Cuando pida la contraseña, escribí la de tu Mac (no se ve mientras escribís, es normal) y Enter."
4. "Al final, si te muestra unas líneas que dicen 'Next steps', copialas y pegámelas acá."

Si te pega las líneas de "Next steps", corré vos los comandos `echo ... >> ~/.zprofile` y `eval ...` que aparecen ahí. Después volvé al Paso 1.

### Todo lo demás

Avisá: `Instalando lo necesario para editar video. Tarda entre 5 y 10 minutos.`

Corré `bash herramientas/instalar-video.sh` (en segundo plano si tu herramienta lo permite, con un tiempo máximo amplio). Instala ffmpeg, Node y Python si faltan, el transcriptor en `herramientas/.venv` y el motor de edición en `herramientas/motor-video`.

Al terminar, corré de nuevo `bash herramientas/revisar-equipo.sh` y confirmá que todo dice `OK`.

Si algo falla, leé el error, arreglalo vos si podés (por ejemplo, volver a correr un paso, actualizar Homebrew con `brew update`) y probá de nuevo. Solo si de verdad necesitás algo de la persona, pedíselo en una línea.

## Windows

Mismos programas, instalados con `winget` desde PowerShell:

```
winget install --id Gyan.FFmpeg -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Python.Python.3.12 -e
```

Después:

```
py -3.12 -m venv herramientas\.venv
herramientas\.venv\Scripts\python -m pip install "faster-whisper>=1.0.3" numpy
cd herramientas\motor-video && npm install
```

Si `winget` pide confirmar algo en pantalla, guiá a la persona para que toque "Sí". Después de instalar, hay que cerrar y abrir la terminal para que tome los programas nuevos.

## Al terminar

Decí en una línea qué quedó listo y seguí con lo que se estaba haciendo (normalmente, el skill `editar-video`).
