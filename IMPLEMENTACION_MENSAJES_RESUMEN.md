# 🚀 Sistema de Mensajes - Resumen de Implementación

## ✅ IMPLEMENTACIÓN COMPLETADA

### Archivos Creados/Modificados:

#### Backend - Nuevos Archivos:
1. ✅ `src/models/mensaje.js` - Modelo Sequelize con asociaciones
2. ✅ `src/schema/mensajeSchema.js` - Validaciones Zod
3. ✅ `src/repositories/mensajeRepository.js` - Capa de acceso a datos
4. ✅ `src/services/mensajeService.js` - Lógica de negocio
5. ✅ `src/controllers/mensajeController.js` - Controladores HTTP
6. ✅ `src/routes/mensajeRoutes.js` - Definición de rutas
7. ✅ `pruebas/request_mensajes.http` - Testing endpoints

#### Backend - Archivos Modificados:
8. ✅ `src/app.js` - Registradas rutas de mensajes
9. ✅ `src/utils/mailer.js` - Función `sendMessageResponse()` agregada

#### Documentación:
10. ✅ `SISTEMA_MENSAJES.md` - Guía completa de implementación

---

## 📊 Estructura de la Tabla en Base de Datos

```sql
CREATE TABLE mensaje (
  id_mensaje INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  asunto VARCHAR(255) NOT NULL,
  contenido TEXT NOT NULL,
  estado ENUM('PENDIENTE', 'LEIDO', 'RESPONDIDO') DEFAULT 'PENDIENTE',
  respuesta TEXT,
  admin_respondio_id INT,
  fecha_creacion DATETIME DEFAULT NOW(),
  fecha_respuesta DATETIME,
  
  FOREIGN KEY (usuario_id) REFERENCES usuario(id_usuario),
  FOREIGN KEY (admin_respondio_id) REFERENCES usuario(id_usuario)
);
```

---

## 🔌 API Endpoints Disponibles

### Para Clientes (requieren autenticación):
- `POST /api/v1/mensajes` - Crear mensaje
- `GET /api/v1/mensajes/mis-mensajes` - Ver mis mensajes
- `GET /api/v1/mensajes/:id` - Ver mensaje específico

### Para Administradores (requieren rol admin):
- `GET /api/v1/mensajes` - Ver todos
- `GET /api/v1/mensajes/estado/:estado` - Filtrar por estado
- `GET /api/v1/mensajes/usuario/:usuarioId` - Mensajes de un usuario
- `PUT /api/v1/mensajes/:id/marcar-leido` - Marcar como leído
- `PUT /api/v1/mensajes/:id/responder` - Responder mensaje
- `DELETE /api/v1/mensajes/:id` - Eliminar mensaje
- `GET /api/v1/mensajes/estadisticas/resumen` - Estadísticas

---

## 🎯 Cómo Iniciar el Sistema

### 1. Sincronizar Base de Datos

Asegúrate de que tu `.env` tenga:
```
DB_SYNC=true
```

Luego reinicia el servidor para que Sequelize cree la tabla automáticamente:
```bash
cd backend_aerolinea
npm start
```

Verás en consola:
```
✅ Conectado a la base de datos correctamente
🛠️ Modelos sincronizados con la BD
🚀 Servidor en ejecución: http://localhost:3001
```

### 2. Probar con REST Client

Abre `backend_aerolinea/pruebas/request_mensajes.http` en VS Code con la extensión REST Client instalada.

**Importante:** Debes estar autenticado (tener cookie de sesión activa).

### 3. Flujo de Prueba Completo

1. **Autenticarse como cliente** (rol 3)
2. **Crear mensaje** usando el endpoint POST
3. **Autenticarse como admin** (rol 2)
4. **Ver todos los mensajes** con GET /mensajes
5. **Marcar como leído** con PUT /mensajes/:id/marcar-leido
6. **Responder mensaje** con PUT /mensajes/:id/responder
7. **Verificar email** - El cliente recibirá notificación automática

---

## 📧 Sistema de Notificaciones

Cuando un admin responde un mensaje:
1. El estado cambia a `RESPONDIDO`
2. Se registra fecha y admin que respondió
3. Se envía email automático al cliente con:
   - Mensaje original
   - Respuesta del admin
   - Fecha de respuesta
   - Link para ver más mensajes

---

## 🔐 Seguridad Implementada

- ✅ JWT obligatorio en todas las rutas
- ✅ Clientes solo ven sus propios mensajes
- ✅ Admins tienen acceso completo
- ✅ Validación Zod en todos los inputs
- ✅ Sanitización de datos
- ✅ Control de permisos en cada endpoint

---

## 📱 Próximos Pasos - Frontend

Para completar la implementación, necesitas crear en Next.js:

### Páginas del Cliente:
1. **Formulario de contacto** → `src/app/contacto/page.jsx`
2. **Lista de mis mensajes** → `src/app/perfil/mensajes/page.jsx`
3. **Detalle de mensaje** → `src/app/perfil/mensajes/[id]/page.jsx`

### Páginas de Administrador:
1. **Panel de mensajes** → `src/app/admin/mensajes/page.jsx`
2. **Responder mensaje** → Modal o página dedicada
3. **Estadísticas** → Widget en dashboard

### Servicio API:
1. **Crear servicio** → `src/utils/mensajeService.js`

📖 **Consulta `SISTEMA_MENSAJES.md` para código completo de implementación frontend.**

---

## 🐛 Testing y Debugging

### Verificar tabla creada:
```sql
DESCRIBE mensaje;
SELECT * FROM mensaje;
```

### Logs importantes:
- `✅ Mensaje creado por usuario [email]`
- `✅ Mensaje [id] respondido por [admin_email]`
- `📧 Enviando notificación de respuesta a: [email]`
- `✅ Notificación de respuesta enviada`

### Errores comunes:
- **401 No autorizado** → No hay token JWT (falta autenticarse)
- **403 Acceso denegado** → Usuario no es admin
- **404 Mensaje no encontrado** → ID inválido
- **400 Validation Error** → Campos no cumplen validación Zod

---

## ✨ Características Implementadas

- ✅ CRUD completo de mensajes
- ✅ Sistema de estados (PENDIENTE → LEIDO → RESPONDIDO)
- ✅ Control de acceso basado en roles
- ✅ Notificaciones por email
- ✅ Estadísticas para administradores
- ✅ Filtrado por estado
- ✅ Historial completo de mensajes
- ✅ Registro de admin que respondió
- ✅ Timestamps de creación y respuesta

---

## 🎉 ¡Sistema Listo para Usar!

El backend está 100% funcional. Solo falta implementar las interfaces de usuario en el frontend siguiendo la guía en `SISTEMA_MENSAJES.md`.

**Cualquier duda, consulta los archivos de ejemplo en `pruebas/request_mensajes.http`**

---

**Desarrollado para Aero Penguin Airlines © 2025**
