import { Router } from 'express'
import { MensajeController } from '../controllers/mensajeController.js'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'

export const mensajeRoutes = Router()

// Todas las rutas requieren autenticación
mensajeRoutes.use(authMiddleware)

// Rutas específicas PRIMERO (antes de /:id)
mensajeRoutes.post('/', MensajeController.create) // Crear mensaje
mensajeRoutes.get('/mis-mensajes', MensajeController.getMyMessages) // Ver mis mensajes

// Rutas exclusivas para administradores (rutas específicas antes de /:id)
mensajeRoutes.get('/estadisticas/resumen', adminMiddleware, MensajeController.getEstadisticas) // Estadísticas
mensajeRoutes.get('/estado/:estado', adminMiddleware, MensajeController.getByEstado) // Filtrar por estado
mensajeRoutes.get('/usuario/:usuarioId', adminMiddleware, MensajeController.getByUserId) // Ver mensajes de un usuario

// Rutas con adminMiddleware aplicado directamente
mensajeRoutes.get('/', adminMiddleware, MensajeController.getAll) // Ver todos los mensajes

// Rutas con parámetros dinámicos AL FINAL
mensajeRoutes.get('/:id', MensajeController.getById) // Ver mensaje específico (con validación de permisos)
mensajeRoutes.put('/:id/marcar-leido', adminMiddleware, MensajeController.markAsRead) // Marcar como leído
mensajeRoutes.put('/:id/responder', adminMiddleware, MensajeController.responder) // Responder mensaje
mensajeRoutes.delete('/:id', adminMiddleware, MensajeController.delete) // Eliminar mensaje
