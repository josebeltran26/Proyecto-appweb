# GameDepot (Storefront y Panel Administrativo)

Proyecto web de una tienda de videojuegos desarrollado para la materia de Aplicaciones Web (ITSON). Este repositorio contiene el Storefront del cliente (`ECOMMERCE`, hecho con HTML, CSS y JavaScript usando `fetch`) y el panel administrativo (`GameDepot`, hecho con Spring Boot y Thymeleaf).

## Requisitos previos

- Java 21 o superior
- MySQL 8 corriendo en el puerto `3306`
- Python 3 o la extensión Live Server de VS Code para servir el Storefront
- Tener corriendo la API REST (`GameDepot_API`) en el puerto `8081`

## Configuración del entorno

1. Clona el repositorio:
   ```bash
   git clone https://github.com/josebeltran26/Proyecto-appweb.git
   cd Proyecto-appweb
   ```
2. Asegúrate de tener MySQL encendido con usuario `root` y contraseña `123456` (se puede cambiar en `GameDepot/src/main/resources/application.properties`). La base `gamedepot` se crea automáticamente al iniciar.
3. En `ECOMMERCE/src/main/webapp/js/api.js`, la variable `API_BASE_URL` apunta por defecto a `http://localhost:8081/api`.

## Cómo ejecutar

### Backend (API REST)
Se ejecuta desde el repositorio `GameDepot_API` en el puerto `8081` (definiendo la variable `JWT_SECRET` y ejecutando `.\mvnw.cmd spring-boot:run`).

### Panel Administrativo (puerto `8080`)
```powershell
cd GameDepot
.\mvnw.cmd spring-boot:run
```
Abrir en el navegador: `http://localhost:8080/login`

### Frontend Storefront (puerto `5500`)
```powershell
python -m http.server 5500 --directory ECOMMERCE/src/main/webapp
```
También puedes abrir `ECOMMERCE/src/main/webapp/index.html` con Live Server en VS Code.
Abrir en el navegador: `http://localhost:5500/index.html`

## Credenciales de prueba

- **Panel Admin (`8080`):** `admin@gamedepot.com` / `admin123`
- **Storefront (`5500`):** puedes registrar un usuario nuevo desde `registro.html` (la contraseña requiere mínimo 8 caracteres, mayúscula, minúscula, número y símbolo) o iniciar sesión con `cliente@gamedepot.com` / `Password123*`.

## Tecnologías utilizadas

- HTML5, CSS3 (con media queries para tablet y móvil) y JavaScript Vanilla (`Fetch API`)
- Spring Boot 4, Spring Security, Thymeleaf y Spring Data JPA
- MySQL 8
- Cloudinary para alojamiento de portadas

## Estructura del proyecto

- `ECOMMERCE/src/main/webapp/` — Pantallas HTML del cliente (`index.html`, `catalogo.html`, `detalle-producto.html`, `carrito.html`, `checkout-paso1.html`, `checkout-paso2.html`, `confirmacion-pedido.html`, `login.html`, `registro.html`, `perfil.html`), estilos en `css/styles.css` y scripts en `js/api.js` y `js/app.js`.
- `GameDepot/` — Proyecto Spring Boot del panel administrativo (controladores, modelos, repositorios, servicios y vistas Thymeleaf).
