# Mi Primer Pets, artículos para mascotas

Sitio en HTML, CSS y JavaScript, sin dependencias que instalar. Abre `index.html` en el navegador.

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y textos |
| `css/styles.css` | Estilos (colores al inicio, en `:root`) |
| `js/products.js` | Productos, precios, moneda y costo de envío |
| `js/art.js` | Dibujos SVG de los productos |
| `js/app.js` | Filtros, carrito, favoritos y pedido |

El carrito y los favoritos se guardan en `localStorage`. El pedido es una simulación: no se envía ni se cobra.
Para hacerlo real, conecta un servidor en el evento `submit` de `js/app.js`, y valida allí precios y existencias.
