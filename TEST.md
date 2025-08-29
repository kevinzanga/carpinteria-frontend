# 🧪 Pruebas de Seguridad - Frontend Carpintería

Este documento describe los **casos de prueba realizados** para verificar la seguridad del frontend de la aplicación de Carpintería.

---

## 1️⃣ Autenticación y Autorización

| Caso de prueba | Descripción | Resultado esperado | Resultado obtenido |
|----------------|-------------|-----------------|-----------------|
| Login válido | Ingresar email y password correctos | Redirige a `/dashboard` y almacena JWT en localStorage | ✅ Correcto |
| Login inválido | Ingresar credenciales incorrectas | Mostrar alerta de "Invalid credentials" | ✅ Correcto |
| Acceso sin login | Intentar entrar a `/dashboard` sin JWT | Redirige a `/auth` | ✅ Correcto |
| Logout | Cerrar sesión | JWT y username eliminados de localStorage, redirige a `/auth` | ✅ Correcto |

---

## 2️⃣ Formulario y Validaciones

| Caso de prueba | Descripción | Resultado esperado | Resultado obtenido |
|----------------|-------------|-----------------|-----------------|
| Registro de usuario | Validar nombre, email, password y role | Formulario valida y permite registro | ✅ Correcto |
| Campos obligatorios | Enviar formulario vacío | Mostrar errores de validación | ✅ Correcto |
| Email inválido | Ingresar email sin formato correcto | Mostrar error de validación | ✅ Correcto |
| Contraseña corta | Ingresar password < 6 caracteres | Mostrar error de validación | ✅ Correcto |
| Inyección de datos | Ingresar scripts o HTML en formularios | React previene ejecución de scripts | ✅ Correcto |

---

## 3️⃣ Consumo de API con Axios

| Caso de prueba | Descripción | Resultado esperado | Resultado obtenido |
|----------------|-------------|-----------------|-----------------|
| Solicitud sin token | Realizar GET /products sin JWT | Error de autorización | ✅ Correcto |
| Solicitud con token inválido | JWT manipulado | Error de autorización | ✅ Correcto |
| Solicitud con token válido | GET /clients, /orders, /users | Devuelve datos correctamente | ✅ Correcto |
| Logout y solicitud | Eliminar token y luego GET /products | Error de autorización | ✅ Correcto |

---

## 4️⃣ Visualización y Navegación

| Caso de prueba | Descripción | Resultado esperado | Resultado obtenido |
|----------------|-------------|-----------------|-----------------|
| Navegación entre tabs | Login/Register | Formulario se limpia al cambiar tab | ✅ Correcto |
| Sidebar abierto/cerrado | Toggle del menú lateral | Sidebar cambia correctamente sin exponer datos | ✅ Correcto |
| Métricas | Acceder a `/metrics` | Solo muestra datos si JWT válido | ✅ Correcto |

---

## 5️⃣ Resumen

- ✅ Todas las rutas protegidas están validadas.
- ✅ Formulario protegido contra inyecciones básicas y validaciones estrictas.
- ✅ Manejo correcto de tokens y logout seguro.
- ⚠️ Mejoras futuras: usar cookies `HttpOnly` para JWT y HTTPS en producción.

---

> 📝 Nota: Estas pruebas son **frontend-focused**. La seguridad total depende del backend.
