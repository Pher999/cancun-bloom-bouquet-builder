# Cancun Bloom Bouquet Builder

Crea una landing page en español para la florería "Happy Flowers" de Cancún, México. Mobile first, estilo rosa pastel con glassmorphism (tarjetas translúcidas con desenfoque, bordes suaves, degradados pastel), sencillo y moderno. Usa imágenes de Unsplash de flores.

Secciones, en este orden:
1. Hero: título "Happy Flowers", subtítulo "Flores frescas en Cancún, arreglos para cada ocasión" y un botón grande de WhatsApp "Pide por WhatsApp".
2. Catálogo con precio por pieza: Gerbera $50, Rosa $40, Lirio $120.
3. Configurador de pedidos:
   - Modo "Ramo": mínimo 3 flores, con +$100 de armado.
   - Modo "Arreglo con base": mínimo 5 flores, con +$200 de armado.
   - Modo "Flores sueltas": sin costo de armado.
   - Cantidades con botones + y -. Muestra subtotal, armado y total en vivo.
   - Si el pedido suma más de 12 piezas, no calcules el total: muestra "Cotiza con la florería" y el botón de WhatsApp.
   - Si no se cumple el mínimo de flores del modo elegido, muestra un aviso amable y deshabilita el botón de WhatsApp.
4. Botón de WhatsApp con mensaje prellenado: https://wa.me/529983215434?text=... El mensaje incluye el pedido armado (flores, cantidades, armado, total) o, si no hay pedido, "Hola, quiero información de sus flores". También un botón flotante de WhatsApp fijo en pantalla.
5. Beneficios breves: entrega a domicilio en Cancún, flores frescas del día, arreglos para bodas, cumpleaños y condolencias.
6. Ubicación y horario (usa "Cancún, Quintana Roo" y "Lun a Sáb 9:00 a 20:00"), y pie de página con iconos de redes sociales.

Código: agrega un comentario claro en el código donde va el Pixel de Meta. Pon PageView al cargar la página y Lead al tocar cualquier botón de WhatsApp, con un comentario que diga "AQUÍ VA EL PIXEL DE META: PageView / Lead".

Textos en español, sencillos, para público no técnico.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cancun-bloom-bouquet-builder.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/54371726-a69a-4614-acee-a484cf69e966).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
