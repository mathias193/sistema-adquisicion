---
name: conectar-google
description: Deja lista la cuenta de Google Ads del negocio y la conecta al sistema por Windsor para manejar los anuncios desde acá. Si no tiene cuenta, la crea con la persona entrando a su navegador (Claude in Chrome), evitando la campaña automática que Google arma al registrarse. Suma la medición del clic en WhatsApp de la página. Usar cuando el recorrido llega a conectar Google, cuando meta-o-google eligió Google, o cuando la persona diga "no tengo Google Ads", "conectá mi Google".
---

# Conectar Google

Google Ads se conecta por **Windsor**, un servicio que une la cuenta de anuncios con Claude con solo iniciar sesión. La conexión oficial de Google pide armar un proyecto técnico y un permiso de desarrollador que tarda semanas: por eso Windsor.

**Cómo trabajás:** vos navegás y completás; ella inicia sesión, carga la tarjeta, escribe los códigos y acepta. Antes de crear algo o aceptar términos, su OK.

## 0. ¿Ya está conectado?

Si las herramientas de Windsor responden y muestran una cuenta de Google Ads conectada, confirmá cuál es y saltá al paso 4.

## 1. Claude in Chrome

Igual que en `conectar-meta`: si la extensión no está, ofrecé instalarla (2 minutos) o guiarla clic por clic.

## 2. La cuenta de Google Ads

```
¿Tenés cuenta de Google Ads?

1. Sí
2. No
3. No sé
```
Si no sabe: con Chrome, en ads.google.com con su cuenta de Google, fijate si aparece alguna.

**Si hay que crearla** (ads.google.com, con su cuenta de Google iniciada por ella):
- **Google empuja a crear una campaña automática al registrarse. No la crees:** buscá "Cambiar al modo experto" y después "Crear una cuenta sin una campaña". Si no aparece, avanzá hasta la primera pantalla de campaña y salí sin publicar: se la deja vacía.
- **País, zona horaria y moneda no se cambian después:** confirmalos con ella.
- Datos del negocio: nombre y sitio (la página de `pagina`, si existe).
- **Facturación:** la tarjeta la carga ella. Vos llegás hasta la pantalla y esperás.
- Al final, anotá el número de cliente (formato 123-456-7890).

Si la cuenta existente tiene campañas viejas activas que gastan sin control, mostráselas y preguntá si se pausan (pausar es cambiar algo en su cuenta: con su "sí").

## 3. Windsor

1. Cuenta en windsor.ai: la crea ella con Google (plan gratis para empezar; si Windsor pide un plan pago para lo que hace falta, decíselo con el precio antes de seguir).
2. En Windsor, conectar **Google Ads**: inicia sesión con la misma cuenta de Google y da permiso. Elegí la cuenta de anuncios del negocio.
3. Autorizar el conector en Claude: está declarado en `.mcp.json` (servidor `windsor`). Que escriba `/mcp`, elija **windsor** y **Authenticate**, inicie sesión en Windsor y acepte.
   Si no aparece, con su OK: `claude mcp add --transport http windsor https://mcp.windsor.ai/` y reiniciar.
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

Si el negocio tiene Perfil de Empresa (`perfiles/google.md`), vinculalo a Google Ads ("Recursos" → "Ubicación"), así los anuncios muestran dirección, estrellas y cómo llegar. Si no lo tiene y atiende en un lugar o una zona, hacé `google-mi-negocio` antes de lanzar la campaña.

## 5. Confirmar

```
Listo: Google conectado.
- Cuenta de Google Ads: {número} ({moneda}, {zona horaria})
- Conectada por Windsor: sí
- Clic en WhatsApp medido: sí / no hace falta todavía
- Facturación: cargada
```
Guardá en `ficha.md` y `recorrido.md`. Siguiente: `anuncios` (textos para Google) y `campana-simple`.
