---
name: preparar-equipo
description: Revisa la computadora de la persona e instala lo que falta para que Socio C3 pueda hacer todo (editar video, transcribir, publicar páginas). Explica en simple qué va a instalar y para qué, pide el OK y lo instala. Usar antes de la primera edición de video, cuando otro skill avisa que falta un programa, o cuando la persona dice "preparame la compu", "instalá lo que haga falta" o algo falla por un programa que no está.
---

# Preparar el equipo

La persona no tiene que saber qué es cada programa. Vos revisás, le decís en una línea qué falta y para qué, y lo instalás con su OK. Lo único que hace ella es escribir la contraseña de su computadora si se la pide.

## Paso 1. Revisar

Corré `bash herramientas/sistema.sh revisar`. Anda igual en Mac y en Windows. Te devuelve una línea por cosa: `OK` o `FALTA` con para qué sirve.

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

### Si falta Homebrew (solo Mac)

Homebrew es el instalador de programas de Mac y pide la contraseña de la computadora, que solo puede escribir ella. Igual lo dejás todo armado: abrí vos una ventana con la instalación ya escrita y corriendo:

```
# Antes, avisale en una línea: "Va a aparecer un cartel pidiendo permiso para usar Terminal: tocá Aceptar."
osascript -e 'tell application "Terminal" to do script "/bin/bash -c \"$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""' -e 'tell application "Terminal" to activate'
```

Decile solo esto: "Se abrió una ventana negra. Escribí la contraseña de tu Mac (no se ve mientras escribís, es normal) y apretá Enter. Si te pide apretar Enter otra vez, apretalo. Avisame cuando termine."

Cuando avise, fijate vos que exista `/opt/homebrew/bin/brew` (o `/usr/local/bin/brew` en Mac con Intel) y dejalo andando para siempre, sin pedirle nada: sumá `eval "$(/opt/homebrew/bin/brew shellenv)"` (con la ruta que corresponda) a `~/.zprofile` si no está, y correlo también en esta sesión. Después volvé al Paso 1.

### Todo lo demás

Avisá: `Instalando lo necesario para editar video. Tarda entre 5 y 10 minutos.`

Corré `bash herramientas/sistema.sh instalar` (en segundo plano si tu herramienta lo permite, con un tiempo máximo amplio). Instala ffmpeg y Node si faltan, el transcriptor en `herramientas/.venv` y el motor de edición en `herramientas/motor-video`.

Al terminar, corré de nuevo `bash herramientas/sistema.sh revisar` y confirmá que todo dice `OK`.

Si algo falla, leé el error, arreglalo vos si podés (por ejemplo, volver a correr un paso) y probá de nuevo. Solo si de verdad necesitás algo de la persona, pedíselo en una línea.

## Windows

- Si dice `FALTA python`, instalalo vos: `winget install -e --id Python.Python.3.12 --accept-package-agreements --accept-source-agreements`, y volvé al Paso 1.
- Si dice `FALTA winget`, abrí vos la tienda en la página del "Instalador de aplicación": `cmd //c start ms-windows-store://pdp/?productid=9NBLGGH4NNS1`. Decile solo: "Se abrió la tienda de Microsoft. Tocá el botón Obtener o Actualizar y avisame." Después seguí vos.
- Si Windows muestra un cartel pidiendo permiso, eso lo toca ella: avisale antes que va a aparecer y que toque "Sí".
- Si un programa recién instalado no aparece, que cierre Claude del todo, lo abra de nuevo y escriba "sigamos".
- Si el transcriptor falla con un error de DLL, falta un componente de Microsoft: instalalo vos con `winget install --id Microsoft.VCRedist.2015+.x64 -e --accept-package-agreements --accept-source-agreements`.

## Mac sin Python

Si dice `FALTA python`, corré `xcode-select --install`. Se abre una ventana: que toque "Instalar" y te avise cuando termine.

## Al terminar

Decí en una línea qué quedó listo y seguí con lo que se estaba haciendo (normalmente, el skill `editar-video`).
