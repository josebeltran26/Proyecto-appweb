# GameDepot — Storefront Web (Frontend)

Interfaz web dirigida al usuario final (Storefront) para la tienda de videojuegos **GameDepot**, desarrollada con **HTML5, CSS3 y JavaScript Vanilla (Fetch API, DOM, BOM, async/await)** y conectada a la API REST de [GameDepot_API](https://github.com/adrian252699/GameDepot_API.git).

---

## Requisitos previos

- Navegador web moderno (Chrome, Edge, Firefox)
- Servidor HTTP estático local (por ejemplo **Live Server** en VS Code, `npx serve`, o `python -m http.server`)
- Backend **GameDepot_API** ejecutándose en `http://localhost:8081` con MySQL activo

---

## Configuración del entorno de desarrollo

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/josebeltran26/Proyecto-appweb.git
   cd Proyecto-appweb
   ```

2. **Configurar la URL de la API (opcional):**
   Por defecto, `ECOMMERCE/src/main/webapp/js/api.js` apunta a `http://localhost:8081/api`. Si ejecutas la API en otro puerto, puedes modificar `API_BASE_URL` en `js/api.js`.

---

## Instrucciones para ejecutar

### Backend (API REST)
1. Clona y configura [GameDepot_API](https://github.com/adrian252699/GameDepot_API.git) siguiendo su `README.md`.
2. Define la variable de entorno `JWT_SECRET` y ejecuta el proyecto Spring Boot en el puerto `8081`.

### Frontend (Storefront)
Sirve la carpeta `ECOMMERCE/src/main/webapp`:
- **Con VS Code Live Server:** abre `ECOMMERCE/src/main/webapp/index.html` y haz clic en *Go Live*.
- **Con Node.js:**
  ```bash
  npx serve ECOMMERCE/src/main/webapp -l 5500
  ```
- **Con Python:**
  ```bash
  python -m http.server 5500 --directory ECOMMERCE/src/main/webapp
  ```

Luego abre `http://localhost:5500/index.html` en tu navegador.

---

## Credenciales de prueba

Puedes crear una cuenta nueva en `registro.html` o iniciar sesión en `login.html` con un usuario registrado en la base de datos:
- **Email:** `cliente@gamedepot.com`
- **Contraseña:** `Password123*`

*(La contraseña debe tener mínimo 8 caracteres, mayúscula, minúscula, número y símbolo especial).*

---

## Tecnologías utilizadas

- **HTML5** semántico
- **CSS3** (Variables CSS, Flexbox, Grid, Media Queries responsivas para escritorio, tablet y móvil)
- **JavaScript Vanilla (ES6+)** — Fetch API, `async/await`, manipulación del DOM/BOM, `localStorage` para JWT y `sessionStorage` para flujo de checkout
- **SVG** para identidad gráfica e iconos

---

## Estructura general del proyecto

```text
Proyecto-appweb/
├── README.md
└── ECOMMERCE/
    └── src/main/webapp/
        ├── index.html                 # Inicio (Hero, destacados, géneros, novedades)
        ├── catalogo.html              # Catálogo completo con búsqueda y filtros
        ├── detalle-producto.html      # Detalle de videojuego y selector de cantidad
        ├── login.html                 # Inicio de sesión (JWT)
        ├── registro.html              # Registro de nuevo cliente
        ├── carrito.html               # Carrito de compras conectado a la API
        ├── checkout-paso1.html        # Confirmación y creación de orden
        ├── checkout-paso2.html        # Procesamiento de pago
        ├── confirmacion-pedido.html   # Confirmación de orden y claves digitales
        ├── perfil.html                # Perfil del usuario e historial de órdenes
        ├── css/
        │   └── styles.css             # Estilos globales, contraste mejorado y media queries
        └── js/
            ├── api.js                 # Cliente Fetch API + manejo de JWT y errores
            └── app.js                 # Lógica de UI y controladores por pantalla
```
