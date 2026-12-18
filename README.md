# BEER X - Cervecería Artesanal

BEER X es un sitio web desarrollado para una cervecería artesanal. Permite conocer la historia del emprendimiento, explorar sus novedades y ponerse en contacto mediante un formulario.

## Tecnologías utilizadas

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Node.js
- Express
- Handlebars
- MySQL
- Cloudinary
- Nodemailer

## Funcionalidades

- Navegación por las distintas secciones del sitio.
- Visualización de novedades.
- Panel de administración privado.
- Inicio y cierre de sesión.
- Crear, consultar, modificar y eliminar novedades.
- Subida y administración de imágenes mediante Cloudinary.
- Formulario de contacto con envío de correos electrónicos.

## Instalación

1. Clonar el repositorio:

   `git clone https://github.com/TrowTB/Utn.git`

2. Ingresar a la carpeta del proyecto:

   `cd Utn/node`

3. Instalar las dependencias:

   `npm install`

4. Crear una base de datos MySQL llamada `cerveceria` e importar el archivo `Cerveceria.sql`, ubicado en la raíz del repositorio.

5. Crear un archivo `.env` tomando como referencia `.env.example` y completar las credenciales de MySQL, sesión, SMTP y Cloudinary.

6. Iniciar el servidor:

   `npm start`

El sitio estará disponible en `http://localhost:3000`.