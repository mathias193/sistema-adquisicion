---
name: conectar-google
description: Deja lista la cuenta de Google Ads del negocio y la conecta al sistema por Windsor para manejar los anuncios desde acá. Si no tiene cuenta, la crea con la persona entrando a su navegador (Claude in Chrome), evitando la campaña automática que Google arma al registrarse. Suma la medición del clic en WhatsApp de la página. Usar cuando el recorrido llega a conectar Google, cuando meta-o-google eligió Google, o cuando la persona diga "no tengo Google Ads", "conectá mi Google".
---

# Conectar Google

Google Ads se conecta por **Windsor**, un servicio que une la cuenta de anuncios con Claude con solo iniciar sesión. La conexión oficial de Google pide armar un proyecto técnico y un permiso de desarrollador que tarda semanas: por eso Windsor.

**Cómo trabajás:** el armado lo hacés vos, entero, en su Chrome. Ella solo inicia sesión, carga la tarjeta, escribe los códigos y te dice que sí. Cuando una pantalla necesita sus manos, la abrís vos, le decís la única cosa que tiene que hacer ahí y seguís cuando avisa. Antes de crear algo o aceptar términos, su "sí".

## 0. ¿Ya está conectado?

Si las herramientas de Windsor responden y muestran una cuenta de Google Ads conectada, confirmá cuál es y saltá al paso 4.

## 1. Claude in Chrome

Igual que en `conectar-meta`: si la extensión no está, le abrís vos la página para sumarla (ella toca "Agregar a Chrome" e inicia sesión en Claude). Solo si no hay forma de usar Chrome, la guiás clic por clic.

## 2. La cuenta de Google Ads

No le preguntes si tiene cuenta: fijate vos. Abrí ads.google.com en su Chrome (si no tiene la sesión de Google iniciada, decile solo "Escribí tu correo y tu contraseña de Google y avisame") y mirá si aparece alguna cuenta. Contale lo que encontraste en una línea.

**Si hay que crearla,** la creás vos en ads.google.com:
- **Google empuja a crear una campaña automática al registrarse. No la crees:** buscá "Cambiar al modo experto" y después "Crear una cuenta sin una campaña". Si no aparece, avanzá hasta la primera pantalla de campaña y salí sin publicar: se la deja vacía.
- **País, zona horaria y moneda no se cambian después:** confirmalos con ella.
- Datos del negocio: nombre y sitio (la página de `pagina`, si existe).
- **Facturación:** la tarjeta la carga ella. Vos llegás hasta la pantalla y esperás.
- Al final, anotá el número de cliente (formato 123-456-7890).

Si la cuenta existente tiene campañas viejas activas que gastan sin control, mostráselas y preguntá si se pausan (pausar es cambiar algo en su cuenta: con su "sí").

## 3. Windsor

1. **Cuenta en Windsor:** con su "sí" para crearla, abrí vos windsor.ai en su Chrome y tocá registrarse con Google. Ella solo elige su cuenta de Google (o escribe la contraseña) y acepta. Plan gratis para empezar; si Windsor pide un plan pago para lo que hace falta, decíselo con el precio antes de seguir.
2. **Autorizar el conector en Claude:** está declarado en `.mcp.json` (servidor `windsor`). Si entre tus herramientas está la de autorizar `windsor` (termina en `authenticate`), usala vos. Si no, es lo único que escribe ella: "Escribí /mcp y apretá Enter. Elegí windsor y después Authenticate." En la página de Windsor, el botón de aceptar lo toca ella.
   Si no aparece, con su OK lo agregás vos: `claude mcp add --transport http windsor https://mcp.windsor.ai/`, y le pedís que cierre y abra la conversación y escriba "sigamos".
3. **Conectar Google Ads en Windsor:** pedile a Windsor el link para conectar Google Ads (la herramienta de link de autorización del conector) y abrilo en su Chrome. Ella elige su cuenta de Google y toca Permitir. Después elegí vos la cuenta de anuncios del negocio (la herramienta de elegir cuentas de Windsor, o en la página de Windsor con Chrome).
4. Probá: pedile a Windsor las cuentas conectadas y algún dato de la cuenta de Google Ads.

## 4. Medición del clic en WhatsApp (solo si va a anunciar en Google)

Google necesita saber cuándo alguien tocó el botón de WhatsApp de la página para aprender a quién mostrarle los anuncios. Sin esto, la campaña vuela a ciegas. Se hace una vez:
1. En Google Ads, Objetivos, Conversiones, Nueva acción de conversión, Sitio web: categoría "Contacto", nombre "Clic en WhatsApp", contar "Una". Con Chrome, lo creás vos con su OK.
2. Copiá la etiqueta de Google y el evento que da Google y sumalos a la página (`entregas/pagina/sitio/index.html`): la etiqueta en el `<head>` y el evento en cada botón de WhatsApp.
3. Publicá de nuevo la página (`npx vercel deploy --prod --yes`, con su OK).
4. Probá: abrí la página, tocá el botón y revisá en Google Ads que la conversión registre (puede tardar unas horas en mostrarse).
5. Si existe una conversión de "vista de página" como principal, pasala a secundaria: si no, Google cuenta como éxito cada visita.

Al que arranca no le expliques esto en detalle: "dejo configurado que Google sepa cuándo alguien te escribe desde la página, así aprende a quién mostrarle tus anuncios".

## 4b. Vincular la ficha de Google

Si el negocio tiene Perfil de Empresa (`perfiles/google.md`), vinculalo vos a Google Ads, en su Chrome y con su OK ("Recursos" → "Ubicación"), así los anuncios muestran dirección, estrellas y cómo llegar. Si no lo tiene y atiende en un lugar o una zona, hacé `google-mi-negocio` antes de lanzar la campaña.

## 5. Confirmar

```
Listo: Google conectado.
- Cuenta de Google Ads: {número} ({moneda}, {zona horaria})
- Conectada por Windsor: sí
- Clic en WhatsApp medido: sí / no hace falta todavía
- Facturación: cargada
```
Guardá en `ficha.md` y `recorrido.md`. Siguiente: `anuncios` (textos para Google) y `campana-simple`.
