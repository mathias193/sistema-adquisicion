---
name: conectar-meta
description: Deja lista la parte de Meta del negocio y la conecta al sistema para manejar los anuncios desde acá. Revisa qué tiene (portafolio comercial, página de Facebook, Instagram profesional, cuenta publicitaria, forma de pago, WhatsApp Business) y crea lo que falte entrando al navegador de la persona con Claude in Chrome; ella solo inicia sesión, pone la tarjeta, escribe los códigos y acepta. Después autoriza el conector oficial de Meta. Usar cuando el recorrido llega a conectar Meta, cuando la persona diga "no tengo cuenta de anuncios", "conectá mi Meta", "conectá Facebook e Instagram", o antes de la primera campaña en Meta.
---

# Conectar Meta

Para anunciar en Instagram y Facebook hacen falta varias piezas de Meta conectadas entre sí. Muchos negocios tienen algunas y otras no, o las tienen sueltas (la cuenta publicitaria a nombre de un sobrino, la página en un perfil personal). Acá se ordena todo y se conecta al sistema.

**Cómo trabajás:** vos navegás y completás; ella hace solo lo que nadie puede hacer por ella. Nunca escribís contraseñas, números de tarjeta ni códigos de verificación, y antes de crear algo o aceptar términos pedís su OK.

## 0. ¿Ya está conectado?

Si las herramientas de Meta responden (por ejemplo, listar cuentas publicitarias), mirá qué cuentas, páginas e Instagram ve el conector y saltá al paso 3 para revisar lo que falte.

## 1. Claude in Chrome

Para crear o arreglar cuentas, lo mejor es entrar a su Chrome. Revisá si las herramientas de Claude in Chrome responden. Si no:
```
Para crear tus cuentas de Meta con vos, necesito entrar a tu Chrome con la extensión Claude in Chrome. ¿Cómo seguimos?

1. La instalo (te digo cómo, son 2 minutos)
2. Prefiero que me guíes y lo hago yo
```
Instalar: en Chrome, la tienda de extensiones, buscar "Claude", agregarla e iniciar sesión con su cuenta de Claude. Si elige guía, hacés lo mismo pero diciéndole cada clic.

## 2. Revisar qué tiene

Con Chrome, en business.facebook.com (con su sesión de Facebook iniciada por ella), mirá y anotá:

| Pieza | Para qué | Qué revisar |
|---|---|---|
| **Portafolio comercial** (Business Manager) | La carpeta que agrupa todo | Que exista y que ella sea administradora |
| **Página de Facebook** | Los anuncios salen a nombre de la página | Que esté en el portafolio, con nombre y foto del negocio |
| **Instagram profesional** | Que los anuncios salgan con su cuenta | Que sea profesional y esté vinculada a la página y al portafolio |
| **Cuenta publicitaria** | Donde se crean y se pagan los anuncios | Que esté en su portafolio (no en el de otro), moneda y zona horaria correctas, sin restricciones |
| **Forma de pago** | Meta cobra lo que se gasta | Que tenga una cargada y activa |
| **WhatsApp Business** | Los anuncios mandan a WhatsApp | El número del negocio vinculado a la página |

Mostrale el estado en una tabla simple (Listo / Falta / Hay que arreglar) y qué vas a hacer con cada una:
```
1. Dale, armemos lo que falta
2. Quiero ver una por una
```

## 3. Crear o arreglar lo que falta

Una pieza por vez, avisando antes de cada una. Si algo pide verificación de identidad, un código por SMS o correo, la contraseña o la tarjeta, frená y decile exactamente qué tocar.

- **Portafolio comercial:** business.facebook.com, Crear cuenta. Nombre del negocio, su nombre y el correo del negocio (lo escribe ella o te lo dice). Lo confirma ella desde su correo.
- **Página de Facebook:** desde el portafolio, Páginas, Crear página. Nombre, categoría, descripción, foto y portada (de `perfiles`). Botón de WhatsApp.
- **Instagram profesional:** si es personal, pasarlo a profesional desde la app (lo guiás). Después, en el portafolio, Cuentas de Instagram, Agregar: inicia sesión ella.
- **Cuenta publicitaria:** portafolio, Cuentas publicitarias, Crear. **Moneda y zona horaria no se pueden cambiar después:** confirmá con ella la moneda en la que paga y su zona horaria antes de crearla. Nombre: el del negocio. Asignala a ella como administradora.
- **Forma de pago:** en la cuenta publicitaria, Configuración de pagos, Agregar forma de pago. **La tarjeta la carga ella.** Vos llevás hasta la pantalla y esperás.
- **WhatsApp Business:** si usa la app WhatsApp Business en el celular, se vincula desde la página (Configuración, WhatsApp, número, código por SMS que escribe ella). Si no tiene WhatsApp Business, decile que lo instale en el celular (es gratis y puede pasar su número sin perder chats) y seguí.

Si la cuenta publicitaria está en el portafolio de otra persona (una agencia, un ex empleado), no la toques: explicá que lo mejor es crear una nueva en su propio portafolio, o pedirle al dueño que se la comparta. Lo decide ella.

Si una cuenta aparece restringida o deshabilitada, no intentes trucos: abrí la Calidad de la cuenta con ella y seguí el pedido de revisión de Meta.

## 4. Conectar el conector oficial de Meta

El conector ya está declarado en esta carpeta (`.mcp.json`, servidor `meta-ads`). Para autorizarlo:
1. Que escriba `/mcp`, elija **meta-ads** y **Authenticate**.
2. Se abre el navegador: inicia sesión en Facebook si hace falta, elige el portafolio y la cuenta publicitaria, y acepta los permisos.
3. Probá: listá sus cuentas publicitarias, páginas e Instagram.

Si `meta-ads` no aparece, con su OK: `claude mcp add --transport http meta-ads https://mcp.facebook.com/ads` y que reinicie la conversación. Si pide un identificador de aplicación, avisá que el conector de Meta cambió y seguí la guía oficial de Meta para Claude.

## 5. Confirmar

```
Listo: Meta conectado.
- Cuenta publicitaria: {nombre} ({moneda}, {zona horaria})
- Página: {nombre} · Instagram: @{usuario}
- WhatsApp: {número}
- Forma de pago: cargada
```
Guardá esto en `ficha.md` (sin datos de la tarjeta) y anotá en `recorrido.md`. Siguiente: `anuncios` y después `campana-simple`.

Al que arranca o invierte poco, nada de píxel, conjuntos de datos ni medición: eso es solo para el punto D (`medicion`).
