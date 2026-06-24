# Registro de Reseña de Visitas
# Participantes 
-Ezequiel Fernandez
-Milagros Fernandez

Proyecto de ejemplo para registrar reseñas de visitas con ubicación, foto y almacenamiento local/servidor.

## Descripción

Esta aplicación web permite al usuario capturar reseñas de un lugar visitado, obteniendo la ubicación geográfica y una fotografía desde la cámara del dispositivo. Las reseñas pueden guardarse en el navegador con LocalStorage y también enviarse a un backend PHP que almacena los datos en una base de datos MySQL/MariaDB.

## Funcionalidades principales

- Registro de nombre de usuario y descripción de la visita.
- Obtención de ubicación actual usando la Geolocation API.
- Visualización de la ubicación en un mapa interactivo con Leaflet.
- Captura de foto usando la cámara del dispositivo con MediaDevices API.
- Guardado local de las visitas en LocalStorage.
- Envío de reseñas y foto al backend PHP para guardar en una base de datos.
- Lectura de reseñas desde el servidor y presentación en un historial.

## Estructura del proyecto

- `index.html` - Interfaz principal del proyecto.
- `css/style.css` - Estilos y diseño de la aplicación.
- `js/app.js` - Lógica principal de interacción, envío de formulario y actualización del mapa.
- `js/geolocation.js` - Funciones para obtener la ubicación del dispositivo.
- `js/camera.js` - Funciones para iniciar la cámara, capturar fotos y detener el stream.
- `js/storage.js` - Guardado y lectura de reseñas en LocalStorage, renderizado del historial.
- `js/api.js` - Comunicación con el backend PHP usando `fetch`.
- `backend/conexion.php` - Conexión a la base de datos MySQL/MariaDB.
- `backend/guardarPost.php` - Endpoint para recibir y guardar reseñas con fotografía.
- `backend/getPost.php` - Endpoint para recuperar reseñas almacenadas en la base de datos.
- `backend/uploads/` - Carpeta donde se guardan las imágenes subidas.
- `backend/resenas.sql` - Esquema SQL para crear la tabla `resennas`.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Geolocation API
- MediaDevices API para cámara
- LocalStorage
- Leaflet (biblioteca de mapas)
- PHP
- MySQL/MariaDB
- XAMPP (servidor local Apache + MySQL)

## Requisitos

- Servidor web local con soporte PHP (por ejemplo XAMPP).
- Base de datos MySQL o MariaDB.
- Navegador moderno con soporte para Geolocation y acceso a cámara.

## Instalación y uso

1. Copia el proyecto dentro de la carpeta de tu servidor local, por ejemplo `htdocs/resennas` en XAMPP.
2. Crea la base de datos `resenas` en MySQL/MariaDB.
3. Importa el archivo `backend/resenas.sql` para crear la tabla `resennas`.
4. Asegúrate de que el archivo `backend/conexion.php` tenga las credenciales correctas (usuario, contraseña, nombre de base de datos).
5. Inicia Apache y MySQL desde XAMPP.
6. Abre el navegador y navega a `http://localhost/resennas/index.html`.

## Notas

- Si el backend no está disponible, la aplicación carga las reseñas guardadas localmente desde LocalStorage.
- Las imágenes se almacenan en `backend/uploads/` y se guardan como rutas relativas en la base de datos.
- La aplicación usa Leaflet desde CDN para mostrar el mapa interactivo.

## Mejoras posibles

- Validar y sanitizar entradas en el backend para mayor seguridad.
- Mostrar la imagen subida en el historial al recuperar datos del servidor.
- Soporte para múltiples puntuaciones o categorías de reseña.
- Mejor manejo de errores en la interfaz de usuario.
