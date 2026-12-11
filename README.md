# API RESTful - Distribuidora de Abarrotes "Pura Calidad" (Proyecto Integrador Etapa 3)

Servicio web RESTful desarrollado en **Node.js** con **Express** que permite el intercambio de información en formato **JSON** entre la aplicación móvil cliente (Android) y el sistema central de gestión de inventarios y pedidos de **Distribuidora de Abarrotes "Pura Calidad"**.

## Integrantes del Equipo (UVM - Tecnologías de Construcción de Servicios Web)
* **Hernández Torres Carlos** — Arquitectura base, servidor Express, despliegue productivo, QA e integración documental
* **Hernández Chisco Samuel** — Módulo de autenticación y seguridad JWT (`routes/auth.js`)
* **Gómez Herrera Diego** — Endpoints CRUD del catálogo de productos (`routes/products.js`) y documentación técnica
* **García Pérez Rogelio Adán** — Endpoints de gestión de pedidos y control de inventario (`routes/orders.js`)

## Tecnologías Utilizadas
* **Entorno de ejecución:** Node.js (v18+)
* **Framework Web:** Express.js
* **Autenticación:** JSON Web Tokens (`jsonwebtoken`)
* **Formato de intercambio:** JSON (`application/json`)
* **Despliegue:** Render Cloud

## Estructura del Proyecto
```text
pura-calidad-api/
├── routes/
│   ├── auth.js        # Autenticación y generación de JWT
│   ├── products.js    # Operaciones CRUD para el catálogo de abarrotes
│   └── orders.js      # Creación de pedidos con descuento de stock e historial
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js          # Punto de entrada y configuración del servidor Express
```

## Instalación y Ejecución Local
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/TU_USUARIO/pura-calidad-api.git
   cd pura-calidad-api
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor:
   ```bash
   npm start
   ```
El servidor iniciará por defecto en `http://localhost:3000`.

## Endpoints Disponibles (CRUD)

| Método | Endpoint | Acción CRUD | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Read | Verificación de estado del servicio (Health Check) |
| `POST` | `/api/v1/auth/login` | Create | Autenticación de cliente y generación de token JWT |
| `GET` | `/api/v1/products` | Read | Consulta catálogo completo (filtro opcional `?category=`) |
| `GET` | `/api/v1/products/:id` | Read | Consulta detalle y stock de un producto específico |
| `POST` | `/api/v1/products` | Create | Registra un nuevo producto en el catálogo |
| `PUT` | `/api/v1/products/:id` | Update | Actualiza precio, categoría o inventario de un producto |
| `DELETE` | `/api/v1/products/:id` | Delete | Elimina un producto del catálogo |
| `POST` | `/api/v1/orders` | Create | Crea un nuevo pedido y descuenta inventario en tiempo real |
| `GET` | `/api/v1/orders/user/:clientId` | Read | Consulta el historial y estatus de pedidos de un cliente |

## Enlaces del Proyecto
* **Ambiente Productivo (Render):** (https://tienda-de-abarrotes-pura-calidad.onrender.com/)`
* **Tablero de Gestión (Trello):** `(https://trello.com/invite/b/6b1b838932b7a7835d700eef/ATTIa4b63b48f136fba62e5e53a0045d9767C4B5B62C/proyecto-integrador-etapa-3)`
