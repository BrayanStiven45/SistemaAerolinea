import { MensajeService } from '../services/mensajeService.js'
import { ValidationError } from '../utils/validateError.js'
import { formatErrors } from '../utils/formatErrors.js'
import { validateCreateMensaje, validateRespuestaMensaje } from '../schema/mensajeSchema.js'

export class MensajeController {
  /**
   * Crear un nuevo mensaje (Cliente autenticado)
   */
  static async create (req, res) {
    const validation = validateCreateMensaje(req.body)
    
    if (!validation.success) {
      console.log('Validation error:', validation.error)
      return res.status(400).json({ error: validation.error.issues })
    }

    try {
      const { asunto, contenido } = req.body
      const usuarioId = req.user.id // Desde el token JWT (el token tiene 'id' no 'user_id')

      const mensaje = await MensajeService.create({
        asunto,
        contenido,
        usuarioId
      })

      return res.status(201).json(mensaje)
    } catch (err) {
      console.error('Error creando mensaje:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al crear el mensaje' })
    }
  }

  /**
   * Obtener todos los mensajes (Admin)
   */
  static async getAll (req, res) {
    try {
      const mensajes = await MensajeService.findAll()
      return res.json(mensajes)
    } catch (err) {
      console.error('Error obteniendo mensajes:', err)
      return res.status(500).json({ error: 'Error al obtener los mensajes' })
    }
  }

  /**
   * Obtener mensajes por estado (Admin)
   */
  static async getByEstado (req, res) {
    try {
      const { estado } = req.params
      
      if (!['PENDIENTE', 'LEIDO', 'RESPONDIDO'].includes(estado)) {
        return res.status(400).json({ error: 'Estado inválido' })
      }

      const mensajes = await MensajeService.findByEstado(estado)
      return res.json(mensajes)
    } catch (err) {
      console.error('Error obteniendo mensajes por estado:', err)
      return res.status(500).json({ error: 'Error al obtener los mensajes' })
    }
  }

  /**
   * Obtener mensaje por ID
   */
  static async getById (req, res) {
    try {
      const { id } = req.params
      const mensaje = await MensajeService.findById(id)
      
      // Verificar permisos: solo el cliente dueño o un admin pueden ver el mensaje
      const esCliente = req.user.id === mensaje.usuario_id
      const esAdmin = req.user.role === 2 || req.user.role === 1
      
      if (!esCliente && !esAdmin) {
        return res.status(403).json({ error: 'No tienes permiso para ver este mensaje' })
      }

      return res.json(mensaje)
    } catch (err) {
      console.error('Error obteniendo mensaje:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al obtener el mensaje' })
    }
  }

  /**
   * Obtener los mensajes del usuario autenticado (Cliente)
   */
  static async getMyMessages (req, res) {
    try {
      const usuarioId = req.user.id
      const mensajes = await MensajeService.findByUserId(usuarioId)
      return res.json(mensajes)
    } catch (err) {
      console.error('Error obteniendo mensajes del usuario:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al obtener tus mensajes' })
    }
  }

  /**
   * Obtener mensajes de un usuario específico (Admin)
   */
  static async getByUserId (req, res) {
    try {
      const { usuarioId } = req.params
      const mensajes = await MensajeService.findByUserId(usuarioId)
      return res.json(mensajes)
    } catch (err) {
      console.error('Error obteniendo mensajes del usuario:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al obtener los mensajes del usuario' })
    }
  }

  /**
   * Marcar mensaje como leído (Admin)
   */
  static async markAsRead (req, res) {
    try {
      const { id } = req.params
      const mensaje = await MensajeService.markAsRead(id)
      return res.json(mensaje)
    } catch (err) {
      console.error('Error marcando mensaje como leído:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al marcar el mensaje como leído' })
    }
  }

  /**
   * Responder a un mensaje (Admin)
   */
  static async responder (req, res) {
    const validation = validateRespuestaMensaje(req.body)
    
    if (!validation.success) {
      console.log('Validation error:', validation.error)
      return res.status(400).json({ error: validation.error.issues })
    }

    try {
      const { id } = req.params
      const { respuesta } = req.body

      const mensaje = await MensajeService.responder({
        id,
        respuesta
      })

      return res.json(mensaje)
    } catch (err) {
      console.error('Error respondiendo mensaje:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al responder el mensaje' })
    }
  }

  /**
   * Eliminar un mensaje (Admin)
   */
  static async delete (req, res) {
    try {
      const { id } = req.params
      await MensajeService.delete(id)
      return res.json({ message: 'Mensaje eliminado exitosamente' })
    } catch (err) {
      console.error('Error eliminando mensaje:', err)
      
      if (err instanceof ValidationError) {
        const formatted = formatErrors(err)
        return res.status(formatted.status).json(formatted.error)
      }
      
      return res.status(500).json({ error: 'Error al eliminar el mensaje' })
    }
  }

  /**
   * Obtener estadísticas de mensajes (Admin)
   */
  static async getEstadisticas (req, res) {
    try {
      const estadisticas = await MensajeService.getEstadisticas()
      return res.json(estadisticas)
    } catch (err) {
      console.error('Error obteniendo estadísticas:', err)
      return res.status(500).json({ error: 'Error al obtener las estadísticas' })
    }
  }
}
