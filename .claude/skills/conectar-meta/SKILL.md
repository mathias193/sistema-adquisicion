---
name: conectar-meta
description: Deja lista la parte de Meta del negocio y la conecta al sistema para manejar los anuncios desde acá. Revisa qué tiene (portafolio comercial, página de Facebook, Instagram profesional, cuenta publicitaria, forma de pago, WhatsApp Business) y crea lo que falte entrando al navegador de la persona con Claude in Chrome; ella solo inicia sesión, pone la tarjeta, escribe los códigos y acepta. Después autoriza el conector oficial de Meta. Usar cuando el recorrido llega a conectar Meta, cuando la persona diga "no tengo cuenta de anuncios", "conectá mi Meta", "conectá Facebook e Instagram", o antes de la primera campaña en Meta.
---

# Conectar Meta

Para anunciar en Instagram y Facebook hacen falta varias piezas de Meta conectadas entre sí. Muchos negocios tienen algunas y otras no, o las tienen sueltas (la cuenta publicitaria a nombre de un sobrino, la página en un perfil personal). Acá se ordena todo y se conecta al sistema.

**Cómo trabajás:** el armado lo hacés vos, entero, en su Chrome. Ella solo inicia sesión, pone la tarjeta, escribe los códigos que le llegan y te dice que sí. Nunca la mandes a hacer un paso que puedas hacer vos. Cuando una pantalla necesita sus manos, la abrís vos, le decís la única cosa que tiene que hacer ahí ("escribí tu contraseña y tocá Entrar") y seguís cuando te avisa. Nunca escribís contraseñas, números de tarjeta ni códigos de verificación, y antes de crear algo o aceptar términos pedís su "sí".

Si quiere ver cómo se hace, en una línea: "Si querés ver cómo se hace, mirá esta clase: https://www.skool.com/cashflow-digital-mc3-3327/classroom/034577b1?md=0748a61e444548fb9146f5e69bee7e03" (Cómo crear y conectar tu cuenta publicitaria de Meta).

## 0. ¿Ya está conectado?

Si las herramientas de Meta responden (por ejemplo, listar cuentas publicitarias), mirá qué cuentas, páginas e Instagram ve el conector y saltá al paso 3 para revisar lo que falte.

## 1. Claude in Chrome

Para crear o arreglar cuentas, entrás a su Chrome. Revisá si las herramientas de Claude in Chrome responden. Si no:
```
Para armarte las cuentas de Meta yo mismo, necesito entrar a tu Chrome con un agregado que se llama Claude in Chrome. Te abro la página para sumarlo: vos solo tocás "Agregar a Chrome" e iniciás sesión con tu cuenta de Claude. ¿Te la abro?

1. Sí, abrila
2. No uso Chrome
```
Con el sí: `bash herramientas/sistema.sh abrir https://claude.ai/chrome`. Esperá a que avise y probá de nuevo las herramientas; si todavía no responden, que cierre Claude, lo abra de nuevo y escriba "sigamos". Si no tiene Chrome, con su OK le abrís la página para bajarlo (`bash herramientas/sistema.sh abrir https://www.google.com/chrome/`): ella toca Descargar e Instalar. Solo si no hay forma de usar Chrome, la guiás clic por clic.

## 2. Revisar qué tiene

Abrí vos business.facebook.com en su Chrome. Si no tiene la sesión de Facebook iniciada, decile solo eso: "Escribí tu correo y tu contraseña de Facebook y tocá Iniciar sesión. Avisame cuando entres." Después mirá y anotá:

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

Una pieza por vez, la creás vos, avisando antes de cada una. Los datos que no estén en `ficha.md` se los preguntás (uno por mensaje). Si algo pide verificación de identidad, un código por SMS o correo, la contraseña o la tarjeta, frená y decile la única cosa que tiene que hacer en esa pantalla.

- **Portafolio comercial:** business.facebook.com, Crear cuenta. Completás nombre del negocio, su nombre y el correo del negocio (si no está en la ficha, se lo preguntás). Meta manda un correo para confirmar. Su correo no lo abrís: decile solo: "Te llegó un correo de Meta. Abrilo y tocá Confirmar."
- **Página de Facebook:** desde el portafolio, Páginas, Crear página. Nombre, categoría, descripción, foto y portada (de `perfiles`). Botón de WhatsApp.
- **Instagram profesional:** si es personal, lo pasás vos a profesional desde instagram.com en su Chrome (Configuración, Tipo de cuenta, Cambiar a cuenta profesional, Empresa y la categoría), con su OK. Después, en el portafolio, Cuentas de Instagram, Agregar: si pide iniciar sesión en Instagram, eso lo escribe ella.
- **Cuenta publicitaria:** portafolio, Cuentas publicitarias, Crear. **Moneda y zona horaria no se pueden cambiar después:** confirmá con ella la moneda en la que paga y su zona horaria antes de crearla. Nombre: el del negocio. Asignala a ella como administradora.
- **Forma de pago:** en la cuenta publicitaria, Configuración de pagos, Agregar forma de pago. **La tarjeta la carga ella.** Vos llevás hasta la pantalla y esperás.
- **WhatsApp Business:** lo vinculás vos desde la página (Configuración, WhatsApp, el número del negocio). Llega un código al celular: ese lo escribe ella. Si no tiene la app WhatsApp Business, es lo único que no podés hacer desde la computadora: decile solo "En tu celular, abrí la tienda de aplicaciones, buscá WhatsApp Business, instalala y entrá con tu número de siempre (no perdés los chats). Avisame cuando esté." Mientras, seguí con lo demás.

Si la cuenta publicitaria está en el portafolio de otra persona (una agencia, un ex empleado), no la toques: explicá que lo mejor es crear una nueva en su propio portafolio (la creás vos), o pedirle al dueño que se la comparta (le dejás el mensaje escrito para que lo mande). Lo decide ella.

Si una cuenta aparece restringida o deshabilitada, no intentes trucos: abrí vos la Calidad de la cuenta y escribí el pedido de revisión de Meta. Antes de mandarlo, mostráselo y mandalo solo con su "sí". Si Meta pide una foto del documento o una selfie, eso lo hace ella: decile solo eso.

## 4. Conectar el conector oficial de Meta

El conector ya está declarado en esta carpeta (`.mcp.json`, servidor `meta-ads`). Para autorizarlo:
1. Si entre tus herramientas está la de autorizar `meta-ads` (termina en `authenticate`), usala vos: abre la página de permiso de Meta. Si no está, es lo único que tiene que escribir ella: "Escribí /mcp y apretá Enter. En la lista elegí meta-ads y después Authenticate."
2. En la página de Meta, si su Chrome la tiene abierta, elegís vos el portafolio y la cuenta publicitaria. Si pide iniciar sesión, lo hace ella. El botón de aceptar los permisos lo toca ella, después de que le digas qué permite ("que yo pueda crear y revisar tus anuncios").
3. Probá: listá sus cuentas publicitarias, páginas e Instagram.

Si `meta-ads` no aparece, con su OK lo agregás vos: `claude mcp add --transport http meta-ads https://mcp.facebook.com/ads`, y le pedís que cierre y abra la conversación y escriba "sigamos". Si pide un identificador de aplicación, avisá que el conector de Meta cambió y seguí la guía oficial de Meta para Claude.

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
