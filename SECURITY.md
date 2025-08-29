# 🛡️ Seguridad - Frontend Carpintería

Este documento describe los principales riesgos de seguridad identificados en el frontend de la aplicación de gestión de Carpintería, las medidas adoptadas y posibles mejoras.

---

## ⚠️ Principales riesgos identificados

- 🔑 **Exposición de tokens JWT:** Los tokens se almacenan en `localStorage`, lo que puede ser vulnerable a ataques XSS.
- 🖥 **Formularios vulnerables:** Posible inyección de datos en campos de login, registro y formularios de productos, clientes y órdenes.
- 🌐 **Comunicación con API:** Solicitudes HTTP no cifradas o sin encabezados de autorización adecuados.
- 🧑‍💻 **Riesgo de manipulación de UI:** Usuarios maliciosos podrían intentar acceder a vistas restringidas mediante la consola del navegador.
- 🐞 **Errores no controlados:** Posibles fallos en la carga de datos si el backend responde con errores inesperados.

---

## 🛠️ Medidas adoptadas

- 🔐 **Autenticación JWT:** Todas las rutas protegidas requieren un token válido. Se envía en el header `Authorization: Bearer <token>`.
- 🚫 **Control de rutas:** Rutas como `/dashboard` y `/profile` solo se muestran si el usuario está autenticado.
- 📝 **Validación en formularios:** Uso de `react-hook-form` para validar campos antes de enviar solicitudes al backend.
- 📡 **Encabezados de autorización en Axios:** Todas las solicitudes incluyen `Authorization` con el token.
- 🧹 **Gestión de estado y logout seguro:** Al cerrar sesión, se eliminan todos los tokens y datos del usuario de `localStorage`.
- 📊 **Manejo de errores:** Se capturan errores de Axios y se muestran alertas al usuario.

---

## 💡 Justificación de decisiones de seguridad

- ✅ **JWT en localStorage**: Fácil de implementar y suficiente para un frontend controlado, combinado con validación de rutas y logout seguro.
- ✅ **react-hook-form**: Minimiza errores de validación y reduce inyección de datos desde formularios.
- ✅ **Encabezados de autorización**: Garantiza que el backend reciba solicitudes autenticadas, evitando accesos no autorizados.
- ✅ **Control de rutas y navegación**: Impide que usuarios no autenticados accedan a páginas sensibles.

---

## 🛠️ Limitaciones y posibles mejoras

- 🕵️ **XSS**: Aunque React mitiga gran parte de XSS, almacenar JWT en `localStorage` sigue siendo un riesgo. Mejor alternativa: cookies con `HttpOnly`.
- 🌐 **HTTPS obligatorio**: Actualmente las solicitudes se realizan sobre `http://localhost`. En producción, es obligatorio HTTPS.
- 🧪 **Validación adicional en frontend**: Se puede implementar sanitización más estricta de datos ingresados por el usuario.
- 🔒 **Seguridad en dependencias**: Mantener actualizadas librerías como React, Axios y Material UI para evitar vulnerabilidades conocidas.
- 🔄 **Renovación de tokens**: Implementar refresh tokens para mayor seguridad en sesiones prolongadas.

---

> ⚠️ Nota: Este documento se centra únicamente en el **frontend**. La seguridad completa depende de la correcta implementación del backend.
