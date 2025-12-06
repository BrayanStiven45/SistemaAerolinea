# Sistema de Mensajes Cliente-Administrador 💬

## Descripción General

Sistema completo de mensajería que permite a los clientes enviar consultas, problemas o sugerencias a los administradores de Aero Penguin Airlines. Los administradores pueden ver, gestionar y responder a estos mensajes, con notificaciones automáticas por email.

---

## 📋 Arquitectura Backend Implementada

### 1. **Modelo de Base de Datos** (`mensaje.js`)
```javascript
{
  id_mensaje: INTEGER (PK, Auto-increment),
  usuario_id: INTEGER (FK a usuario),
  asunto: STRING(255),
  contenido: TEXT,
  estado: ENUM('PENDIENTE', 'LEIDO', 'RESPONDIDO'),
  respuesta: TEXT (nullable),
  admin_respondio_id: INTEGER (FK a usuario, nullable),
  fecha_creacion: DATE,
  fecha_respuesta: DATE (nullable)
}
```

**Asociaciones:**
- `cliente` → Usuario que creó el mensaje
- `admin` → Administrador que respondió (si aplica)

---

### 2. **API Endpoints Disponibles**

#### **Para Clientes Autenticados:**

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/v1/mensajes` | Crear nuevo mensaje |
| `GET` | `/api/v1/mensajes/mis-mensajes` | Ver mis mensajes |
| `GET` | `/api/v1/mensajes/:id` | Ver mensaje específico |

#### **Para Administradores:**

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/v1/mensajes` | Ver todos los mensajes |
| `GET` | `/api/v1/mensajes/estado/:estado` | Filtrar por estado |
| `GET` | `/api/v1/mensajes/usuario/:usuarioId` | Ver mensajes de usuario |
| `PUT` | `/api/v1/mensajes/:id/marcar-leido` | Marcar como leído |
| `PUT` | `/api/v1/mensajes/:id/responder` | Responder mensaje |
| `DELETE` | `/api/v1/mensajes/:id` | Eliminar mensaje |
| `GET` | `/api/v1/mensajes/estadisticas/resumen` | Ver estadísticas |

---

## 🎨 Guía de Implementación Frontend

### 1. **Servicio API para Mensajes**

Crear archivo: `src/utils/mensajeService.js`

```javascript
const API_URL = 'http://localhost:3001/api/v1';

export const mensajeService = {
  // Crear mensaje (Cliente)
  async create(asunto, contenido) {
    const response = await fetch(`${API_URL}/mensajes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ asunto, contenido })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Error al crear mensaje');
    }

    return await response.json();
  },

  // Ver mis mensajes (Cliente)
  async getMyMessages() {
    const response = await fetch(`${API_URL}/mensajes/mis-mensajes`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al obtener mensajes');
    return await response.json();
  },

  // Ver mensaje específico
  async getById(id) {
    const response = await fetch(`${API_URL}/mensajes/${id}`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al obtener mensaje');
    return await response.json();
  },

  // ADMIN: Ver todos los mensajes
  async getAll() {
    const response = await fetch(`${API_URL}/mensajes`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al obtener mensajes');
    return await response.json();
  },

  // ADMIN: Filtrar por estado
  async getByEstado(estado) {
    const response = await fetch(`${API_URL}/mensajes/estado/${estado}`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al filtrar mensajes');
    return await response.json();
  },

  // ADMIN: Marcar como leído
  async markAsRead(id) {
    const response = await fetch(`${API_URL}/mensajes/${id}/marcar-leido`, {
      method: 'PUT',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al marcar como leído');
    return await response.json();
  },

  // ADMIN: Responder mensaje
  async responder(id, respuesta) {
    const response = await fetch(`${API_URL}/mensajes/${id}/responder`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ respuesta })
    });

    if (!response.ok) throw new Error('Error al responder mensaje');
    return await response.json();
  },

  // ADMIN: Eliminar mensaje
  async delete(id) {
    const response = await fetch(`${API_URL}/mensajes/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al eliminar mensaje');
    return await response.json();
  },

  // ADMIN: Estadísticas
  async getEstadisticas() {
    const response = await fetch(`${API_URL}/mensajes/estadisticas/resumen`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al obtener estadísticas');
    return await response.json();
  }
};
```

---

### 2. **Componente: Formulario de Contacto (Cliente)**

Crear: `src/app/contacto/page.jsx`

```jsx
'use client';
import { useState } from 'react';
import { mensajeService } from '@/utils/mensajeService';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    asunto: '',
    contenido: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await mensajeService.create(formData.asunto, formData.contenido);
      setSuccess(true);
      setFormData({ asunto: '', contenido: '' });
      
      // Opcional: redirigir después de 2 segundos
      setTimeout(() => {
        window.location.href = '/perfil/mensajes';
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Contactar con Soporte</h1>

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          ¡Mensaje enviado exitosamente! Te responderemos pronto.
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Asunto</label>
          <input
            type="text"
            value={formData.asunto}
            onChange={(e) => setFormData({...formData, asunto: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Problema con mi reserva"
            required
            minLength={5}
            maxLength={255}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Mensaje</label>
          <textarea
            value={formData.contenido}
            onChange={(e) => setFormData({...formData, contenido: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows={8}
            placeholder="Describe tu consulta o problema..."
            required
            minLength={10}
            maxLength={5000}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Enviando...' : 'Enviar Mensaje'}
        </button>
      </form>
    </div>
  );
}
```

---

### 3. **Componente: Mis Mensajes (Cliente)**

Crear: `src/app/perfil/mensajes/page.jsx`

```jsx
'use client';
import { useState, useEffect } from 'react';
import { mensajeService } from '@/utils/mensajeService';

export default function MisMensajesPage() {
  const [mensajes, setMensajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMensaje, setSelectedMensaje] = useState(null);

  useEffect(() => {
    loadMensajes();
  }, []);

  const loadMensajes = async () => {
    try {
      const data = await mensajeService.getMyMessages();
      setMensajes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoBadge = (estado) => {
    const badges = {
      PENDIENTE: 'bg-yellow-100 text-yellow-800',
      LEIDO: 'bg-blue-100 text-blue-800',
      RESPONDIDO: 'bg-green-100 text-green-800'
    };
    return badges[estado] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Mis Mensajes</h1>

      <div className="grid gap-4">
        {mensajes.map((mensaje) => (
          <div key={mensaje.id_mensaje} className="bg-white border rounded-lg p-4 hover:shadow-md">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">{mensaje.asunto}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoBadge(mensaje.estado)}`}>
                {mensaje.estado}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-3">
              {mensaje.contenido.substring(0, 150)}...
            </p>

            {mensaje.respuesta && (
              <div className="bg-green-50 border-l-4 border-green-500 p-3 mb-3">
                <p className="text-sm font-medium text-green-800 mb-1">Respuesta del equipo:</p>
                <p className="text-sm text-gray-700">{mensaje.respuesta}</p>
              </div>
            )}

            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>{new Date(mensaje.fecha_creacion).toLocaleDateString()}</span>
              <button
                onClick={() => setSelectedMensaje(mensaje)}
                className="text-blue-600 hover:underline"
              >
                Ver detalles
              </button>
            </div>
          </div>
        ))}
      </div>

      {mensajes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No tienes mensajes aún. <a href="/contacto" className="text-blue-600">Enviar mensaje</a>
        </div>
      )}
    </div>
  );
}
```

---

### 4. **Panel de Administración**

Crear: `src/app/admin/mensajes/page.jsx`

```jsx
'use client';
import { useState, useEffect } from 'react';
import { mensajeService } from '@/utils/mensajeService';

export default function AdminMensajesPage() {
  const [mensajes, setMensajes] = useState([]);
  const [filtro, setFiltro] = useState('TODOS');
  const [selectedMensaje, setSelectedMensaje] = useState(null);
  const [respuesta, setRespuesta] = useState('');
  const [estadisticas, setEstadisticas] = useState(null);

  useEffect(() => {
    loadData();
  }, [filtro]);

  const loadData = async () => {
    try {
      const stats = await mensajeService.getEstadisticas();
      setEstadisticas(stats);

      if (filtro === 'TODOS') {
        const data = await mensajeService.getAll();
        setMensajes(data);
      } else {
        const data = await mensajeService.getByEstado(filtro);
        setMensajes(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleResponder = async (id) => {
    if (!respuesta.trim()) return;

    try {
      await mensajeService.responder(id, respuesta);
      setRespuesta('');
      setSelectedMensaje(null);
      loadData();
      alert('Respuesta enviada exitosamente');
    } catch (err) {
      alert('Error al enviar respuesta');
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await mensajeService.markAsRead(id);
      loadData();
    } catch (err) {
      alert('Error al marcar como leído');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Gestión de Mensajes</h1>

      {/* Estadísticas */}
      {estadisticas && (
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-bold">{estadisticas.total}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600">Pendientes</p>
            <p className="text-2xl font-bold text-yellow-600">{estadisticas.pendientes}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600">Leídos</p>
            <p className="text-2xl font-bold text-blue-600">{estadisticas.leidos}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600">Respondidos</p>
            <p className="text-2xl font-bold text-green-600">{estadisticas.respondidos}</p>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="flex gap-2 mb-6">
        {['TODOS', 'PENDIENTE', 'LEIDO', 'RESPONDIDO'].map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`px-4 py-2 rounded-lg ${
              filtro === f ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Lista de mensajes */}
      <div className="space-y-4">
        {mensajes.map((mensaje) => (
          <div key={mensaje.id_mensaje} className="bg-white border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">{mensaje.asunto}</h3>
                <p className="text-sm text-gray-600">
                  De: {mensaje.cliente?.correo_electronico}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${
                mensaje.estado === 'PENDIENTE' ? 'bg-yellow-100' :
                mensaje.estado === 'LEIDO' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                {mensaje.estado}
              </span>
            </div>

            <p className="text-gray-700 mb-3">{mensaje.contenido}</p>

            <div className="flex gap-2">
              {mensaje.estado === 'PENDIENTE' && (
                <button
                  onClick={() => handleMarkAsRead(mensaje.id_mensaje)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Marcar como leído
                </button>
              )}
              {mensaje.estado !== 'RESPONDIDO' && (
                <button
                  onClick={() => setSelectedMensaje(mensaje)}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Responder
                </button>
              )}
            </div>

            {/* Modal de respuesta */}
            {selectedMensaje?.id_mensaje === mensaje.id_mensaje && (
              <div className="mt-4 p-4 bg-gray-50 rounded">
                <textarea
                  value={respuesta}
                  onChange={(e) => setRespuesta(e.target.value)}
                  className="w-full p-2 border rounded"
                  rows={4}
                  placeholder="Escribe tu respuesta..."
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleResponder(mensaje.id_mensaje)}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Enviar Respuesta
                  </button>
                  <button
                    onClick={() => setSelectedMensaje(null)}
                    className="px-4 py-2 bg-gray-300 rounded"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 🔐 Consideraciones de Seguridad

1. **Autenticación requerida:** Todas las rutas requieren token JWT válido
2. **Control de permisos:** Clientes solo ven sus mensajes, admins ven todos
3. **Validación de datos:** Zod valida todos los inputs (5-255 chars asunto, 10-5000 chars contenido)
4. **Protección de rutas admin:** Middleware `adminMiddleware` verifica rol = 2

---

## 📧 Sistema de Notificaciones

- **Al responder:** Cliente recibe email automático con la respuesta
- **Template HTML:** Email profesional con formato Aero Penguin
- **Contenido:** Muestra mensaje original y respuesta del admin

---

## ✅ Testing

Usa el archivo `backend_aerolinea/pruebas/request_mensajes.http` para probar todos los endpoints con ejemplos reales.

---

## 🚀 Próximos Pasos

1. Implementar interfaces frontend según esta guía
2. Agregar sistema de archivos adjuntos (opcional)
3. Implementar notificaciones en tiempo real con WebSockets (opcional)
4. Agregar categorías de mensajes (Consulta, Reclamo, Sugerencia)

---

**Desarrollado para Aero Penguin Airlines © 2025**
