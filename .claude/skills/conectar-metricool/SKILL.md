---
name: conectar-metricool
description: Conecta Metricool para que el sistema programe y publique el contenido en Instagram, Facebook, TikTok y YouTube, y lea sus números. Crea la cuenta gratis, autoriza el conector y conecta sus redes en Metricool desde el navegador de la persona; ella solo inicia sesión en cada red y acepta. Usar cuando el recorrido llega a Metricool, cuando el calendario quiere programar y no está conectado, o cuando la persona diga "conectá Metricool", "quiero programar las publicaciones".
---

# Conectar Metricool

Metricool es una herramienta para programar publicaciones en todas las redes y ver qué funcionó. Tiene plan gratis y un conector oficial con Claude: una vez conectado, el sistema programa y lee los números sin que la persona entre a Metricool.

**Cómo trabajás:** lo armás vos en su Chrome (si Claude in Chrome no está, le abrís la página para sumarlo, como en `conectar-meta`). Ella solo escribe contraseñas y códigos, toca aceptar en las pantallas de permiso y te dice que sí. En cada pantalla que necesita sus manos, le decís la única cosa que tiene que hacer ahí.

## 0. Ver si ya está

Si las herramientas de Metricool responden (por ejemplo, listar sus marcas o cuentas), ya está conectado: confirmá qué redes tiene y terminá.

## 1. Cuenta de Metricool

Abrí metricool.com en su Chrome y fijate vos si ya tiene sesión o cuenta. Si no tiene:
```
Te creo la cuenta gratis de Metricool. Uso tu cuenta de Google, así no tenés que inventar otra contraseña. ¿Dale?

1. Sí, creala
2. Prefiero con mi correo
```
Con el sí, tocás vos registrarse con Google (o completás nombre y correo). Ella solo elige su cuenta de Google o escribe la contraseña, y escribe el código si Metricool manda uno. Plan gratis.

## 2. Autorizar el conector

El conector ya está declarado en esta carpeta (`.mcp.json`, servidor `metricool`). Falta autorizarlo:
1. Si Claude pregunta si usar los servidores de esta carpeta, que responda que sí (ese permiso solo lo puede dar ella).
2. Si entre tus herramientas está la de autorizar `metricool` (termina en `authenticate`), usala vos. Si no, es lo único que escribe ella: "Escribí /mcp y apretá Enter. Elegí metricool y después Authenticate."
3. En la página de Metricool que se abre, ella toca el botón de dar acceso.
4. Volvé a probar las herramientas de Metricool.

Si `metricool` no aparece, con su OK lo agregás vos: `claude mcp add --transport http metricool https://ai.metricool.com/mcp`, y le pedís que cierre y abra la conversación y escriba "sigamos".

## 3. Conectar sus redes en Metricool

Pedile a Metricool el link de conexiones de su marca (la herramienta de link de conexiones) y abrilo en su Chrome. Ahí tocás vos el botón de conectar de cada red que tenga: Instagram, Facebook, TikTok y YouTube. Cada red pide iniciar sesión y dar permiso: le decís solo "Escribí tu usuario y contraseña de Instagram y tocá Permitir". Antes:
- Instagram tiene que ser **cuenta profesional** y estar vinculada a una página de Facebook (si no, primero `perfiles`).
- El plan gratis permite una marca con sus redes: alcanza.

Solo si no hay forma de usar Chrome, la guiás paso a paso con lo que ve en pantalla.

## 4. Confirmar

Listá sus marcas y redes conectadas y mostráselas:
```
Listo: Metricool conectado con Instagram, Facebook y TikTok.
Desde ahora puedo programar tus publicaciones y ver cómo rinden.
```
Anotá en `ficha.md` (Redes) y en `recorrido.md`. Si venía del calendario, volvé a programar.

## Reglas
- Nunca pidas ni escribas su contraseña. Los permisos los da ella en pantalla.
- Programar o publicar siempre con su "sí".
