---
name: conectar-metricool
description: Conecta Metricool para que el sistema programe y publique el contenido en Instagram, Facebook, TikTok y YouTube, y lea sus números. Guía a la persona para crear la cuenta gratis, conectar sus redes en Metricool y autorizar el conector en Claude. Usar cuando el recorrido llega a Metricool, cuando el calendario quiere programar y no está conectado, o cuando la persona diga "conectá Metricool", "quiero programar las publicaciones".
---

# Conectar Metricool

Metricool es una herramienta para programar publicaciones en todas las redes y ver qué funcionó. Tiene plan gratis y un conector oficial con Claude: una vez conectado, el sistema programa y lee los números sin que la persona entre a Metricool.

## 0. Ver si ya está

Si las herramientas de Metricool responden (por ejemplo, listar sus marcas o cuentas), ya está conectado: confirmá qué redes tiene y terminá.

## 1. Cuenta de Metricool

```
¿Tenés cuenta de Metricool?

1. Sí
2. No
```
Si no: que la cree ella en metricool.com con Google o con su correo (la contraseña la pone ella). Plan gratis. Si tenés Claude in Chrome, abrí la página y acompañala; los datos de acceso y el "aceptar" los toca ella.

## 2. Conectar sus redes en Metricool

Dentro de Metricool, en su marca: conectar Instagram, Facebook, TikTok y YouTube (las que tenga). Cada red pide iniciar sesión y dar permiso: eso lo hace ella. Avisá antes:
- Instagram tiene que ser **cuenta profesional** y estar vinculada a una página de Facebook (si no, primero `perfiles`).
- El plan gratis permite una marca con sus redes: alcanza.

Con Claude in Chrome podés navegar con ella hasta cada botón de conectar. Si no, guiala paso a paso con lo que ve en pantalla.

## 3. Autorizar el conector

El conector ya está declarado en esta carpeta (`.mcp.json`, servidor `metricool`). Falta autorizarlo:
1. Si Claude pregunta si usar los servidores de esta carpeta, que responda que sí.
2. Que escriba `/mcp` en el chat, elija **metricool** y **Authenticate**.
3. Se abre el navegador: que inicie sesión en Metricool (si no lo está) y toque **Grant access**.
4. Volvé a probar las herramientas de Metricool.

Si `metricool` no aparece en `/mcp`, agregalo desde la terminal con su OK:
```
claude mcp add --transport http metricool https://ai.metricool.com/mcp
```
y que reinicie la conversación.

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
