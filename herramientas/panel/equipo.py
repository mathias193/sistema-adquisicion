"""El equipo de la oficina: quién hace cada cosa. Lo usan armar.py y estado.py."""

# lado del triángulo C3, nombre en la puerta, qué hace y qué puede pedirle la persona
AGENTES = {
    "estrategia": {"lado": "cliente", "nombre": "Estrategia", "hace": "Define a quién venderle, qué ofrecerle y a cuánto.", "pedir": "quiero revisar mi cliente ideal"},
    "redes": {"lado": "captacion", "nombre": "Redes", "hace": "Arregla tus perfiles, escribe tus publicaciones y las deja programadas.", "pedir": "armame las publicaciones de esta semana"},
    "video": {"lado": "captacion", "nombre": "Video", "hace": "Edita los videos que grabás con el celular.", "pedir": "tengo un video para editar"},
    "pagina": {"lado": "captacion", "nombre": "Página", "hace": "Arma tu página y la publica.", "pedir": "quiero mi página"},
    "anuncios": {"lado": "captacion", "nombre": "Anuncios", "hace": "Mira qué anuncios funcionan en tu rubro, escribe los tuyos y arma la campaña.", "pedir": "mostrame qué anuncios funcionan en mi rubro"},
    "ventas": {"lado": "conversion", "nombre": "Ventas", "hace": "Mira cómo vendés y te dice qué mejorar para que te compren.", "pedir": "ayudame a contestar un mensaje"},
    "numeros": {"lado": "conversion", "nombre": "Números", "hace": "Arma tu semana y mira cómo te fue, cada semana y cada mes.", "pedir": "cómo me fue esta semana"},
}

# skill: (personaje, lo que dice mientras trabaja, para qué sirve)
_S = {
    "inicio": ("estrategia", "Viendo en qué quedamos", ""),
    "diagnostico": ("estrategia", "Conociendo tu negocio", "Saber por dónde conviene empezar"),
    "mi-negocio": ("estrategia", "Actualizando tu ficha", ""),
    "estudio-mercado": ("estrategia", "Investigando tu mercado", "Ver quién compite, a qué precio y qué quiere la gente"),
    "cliente-ideal": ("estrategia", "Definiendo a quién venderle", "Saber a quién hablarle y a quién no"),
    "oferta": ("estrategia", "Armando tu oferta", "Tener claro qué vendés, cómo contarlo y a cuánto"),
    "perfiles": ("redes", "Arreglando tus perfiles", "Que el que entra a tu perfil entienda y te escriba"),
    "google-mi-negocio": ("redes", "Armando tu ficha de Google", "Que te encuentren en Google Maps"),
    "estrategia-contenido": ("redes", "Pensando qué publicar", "Saber de qué hablar para atraer clientes"),
    "reels": ("redes", "Escribiendo tus videos", "Tener listo lo que vas a decir a cámara"),
    "carruseles": ("redes", "Diseñando un carrusel", "Publicar sin tener que grabarte"),
    "historias": ("redes", "Armando tus historias", "Estar presente todos los días"),
    "calendario": ("redes", "Ordenando las publicaciones", "Publicar seguido sin acordarte"),
    "conectar-metricool": ("redes", "Conectando tus redes", "Que las publicaciones salgan solas"),
    "compartir-avance": ("redes", "Escribiendo para la comunidad", "Que el equipo vea tu avance y te ayude"),
    "editar-video": ("video", "Editando tu video", "Que tu video quede profesional"),
    "preparar-equipo": ("video", "Preparando tu computadora", "Tener lo necesario para editar"),
    "pagina": ("pagina", "Armando tu página", "Tener un lugar propio donde mandar a la gente"),
    "meta-o-google": ("anuncios", "Viendo dónde conviene anunciar", "Poner la plata donde más rinde"),
    "conectar-meta": ("anuncios", "Conectando Facebook e Instagram", "Dejar lista tu cuenta para anunciar"),
    "conectar-google": ("anuncios", "Conectando Google", "Dejar lista tu cuenta para anunciar"),
    "anuncios-ganadores": ("anuncios", "Buscando anuncios que funcionan", "Aprender de los anuncios que más se repiten en tu rubro"),
    "anuncios": ("anuncios", "Escribiendo tus anuncios", "Que te escriba el cliente que puede pagar"),
    "campana-simple": ("anuncios", "Armando tu campaña", "Salir a buscar clientes, siempre con tu permiso"),
    "revisar-cuenta": ("anuncios", "Revisando tus anuncios", "Saber qué funciona y qué está gastando de más"),
    "analisis-trafico": ("anuncios", "Viendo de dónde viene cada mensaje", "Encontrar de dónde vienen los que no compran"),
    "venta": ("ventas", "Revisando cómo vendés", "Que el que te escribe termine comprando"),
    "campana-seguidores": ("anuncios", "Armando tu campaña de seguidores", "Que te sigan los que pueden ser clientes"),
    "semana": ("numeros", "Armando tu semana", "Saber qué te toca cada día, sin depender de las ganas"),
    "guion-venta": ("ventas", "Escribiendo qué contestar", "Que el que te escribe termine comprando"),
    "medicion": ("numeros", "Conectando tus ventas", "Que los anuncios busquen gente como la que compra"),
    "revision-semanal": ("numeros", "Mirando los números", "Ver qué funcionó y corregir"),
    "panel": ("numeros", "Ordenando la oficina", ""),
}
AGENTE_DE = {k: v[0] for k, v in _S.items()}
TAREA = {k: v[1] for k, v in _S.items()}
PASOS = {k: v[2] for k, v in _S.items()}
