# LVCT Studio: portafolio (español e inglés)

Abre `index.html` con doble clic para verlo. No necesita instalación. La portada se anima solo cuando el sitio se ve desde internet; con doble clic aparece como imagen fija.

## Qué archivo toca cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Textos, proyectos, fechas, enlaces, política | `content.js` |
| Colores y tamaños | `styles.css` |
| Imágenes | carpeta `assets/` |
| Render de la portada | `assets/escena-*.jpg` (luz ambiente, 12 posiciones del sol y noche; `-s` es la versión para celular) y `nubes.jpg` |
| Colores del cielo según la hora | la lista `KEYS` en `light.js` |
| Nombre de cada grada e imágenes visibles de un proyecto | `short` y `show` en `content.js` |
| Comportamiento | `script.js` y `light.js` (no hace falta tocarlos) |

## Antes de publicar

1. **Formulario.** Crea un formulario en Formspree o Web3Forms y pega la dirección en `formEndpoint`, al inicio de `content.js`. Web3Forms pide además un campo oculto `access_key` en el `<form>` de `index.html`. Mientras esté vacío, el botón abre el correo de la persona con el mensaje escrito.
2. **WhatsApp y horario.** Están en `whatsapp` y `hours`. Prueba el enlace desde otro celular.
3. **Redes.** LinkedIn ya está. Pega los demás en `links`. Los vacíos no se muestran.
4. **Política.** Completa `legal.address` y `legal.phone`.
5. **Dominio.** En `index.html`, pon la dirección completa en `og:image` para que se vea la imagen al compartir el enlace.

## Poner un render en un espacio reservado

Guarda la imagen en `assets/` con el nombre exacto. No hay que tocar código. La número 1 es la portada.

| Proyecto | Archivos |
|---|---|
| Casa ecléctica | `casa-eclectica-1.jpg`, `-2.jpg`, `-3.jpg` |
| Mobiliario paramétrico | `mobiliario-1.jpg`, `-2.jpg`, `-3.jpg` |
| Cafetería mid-century | `cafeteria-1.jpg`, `-2.jpg`, `-3.jpg` |
| Torre de vivienda | `torre-1.jpg`, `-2.jpg`, `-3.jpg` |
| Edificio Valquiria | `valquiria-1.jpg`, `-2.jpg`, `-3.jpg` |
| Museo Colonial | `museo-colonial-1.jpg`, `-2.jpg`, `-3.jpg` |

Para ocultar los que sigan sin render al publicar, cambia `showPending: true` a `false` en `content.js`.

## Agregar un proyecto

Copia un bloque de `PROJECTS` en `content.js`. Cada imagen se escribe así:

    ["archivo.jpg", ancho, alto, "pie en español", "pie en inglés"]

La primera es la portada. `show` elige cuáles se ven en la página: la primera grande y las demás de apoyo. Los cuatro primeros proyectos aparecen en las gradas de la portada. Con `progress: true` el proyecto aparece en «En desarrollo».
Usa JPG de unos 1600 px de ancho.

## Fuentes

Cormorant, Pinyon Script y Hanken Grotesk, con licencia SIL Open Font License.
