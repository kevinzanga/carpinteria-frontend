# 🪚 Carpinteria - Frontend

Frontend de la aplicación de gestión de Carpintería construida con **React**, **Material UI** y **Axios** para consumir la API del backend.

## 🛠 Tecnologías principales
- ⚛️ React 18
- 🎨 Material UI 5
- 🌐 React Router v6
- 📡 Axios
- 🔑 JWT para autenticación
- 📝 react-hook-form para formularios
- 📊 Recharts para métricas y gráficos

## 📥 Instalación

1. Clonar el repositorio:
    ```bash
    git clone https://github.com/kevinzanga/carpinteria-frontend.git
    ```

2. Instalar dependencias:
    ```bash
    npm install
    ```

3. Configurar variables de entorno:
    ```env
    PORT=3001  # Si se cambia, modificar main.js del backend
    ```

4. Iniciar el servidor de desarrollo:
    ```bash
    npm start
    ```

La aplicación estará disponible en 🌐 [http://localhost:3001](http://localhost:3001) (o el puerto que indique React).

## 📂 Estructura principal

        src/
        components/ # 🧩 Formularios, listas, etc.
        pages/ # 📄 Páginas como LoginPage, DashboardPage, etc.
        services/ # 🔗 Servicios de API (Axios)
        routes/ # 🛣 Configuración de rutas


## ✨ Funcionalidades

- 🔐 Login y registro de usuarios
- 📦 Gestión de productos, clientes, órdenes y usuarios
- 📈 Visualización de métricas con gráficos
- 📑 Paginación en listas
- 🚪 Logout seguro con eliminación de JWT
