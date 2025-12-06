import { MensajeRepository } from '../repositories/mensajeRepository.js'
import { AppError } from '../utils/appError.js'
import { ValidationError } from '../utils/validateError.js'
import Usuario from '../models/usuario.js'
import { sendMessageResponse } from '../utils/mailer.js'

export class MensajeService {
  static errors = []

  /**
   * Validar que el usuario existe
   */
  static async validarUsuario (usuarioId) {
    const usuario = await Usuario.findByPk(usuarioId)
    if (!usuario) {
      this.errors.push(new AppError(404, 'USER_NOT_FOUND', 'Usuario no encontrado', 'usuario_id'))
    }
    return usuario
  }

  /**
   * Validar que el mensaje existe
   */
  static async validarMensajeExiste (mensajeId) {
    const mensaje = await MensajeRepository.findById(mensajeId)
    if (!mensaje) {
      this.errors.push(new AppError(404, 'MESSAGE_NOT_FOUND', 'Mensaje no encontrado', 'id_mensaje'))
    }
    return mensaje
  }

  /**
   * Crear un nuevo mensaje
   */
  static async create ({ asunto, contenido, usuarioId }) {
    this.errors = []

    // Validar que el usuario existe
    const usuario = await this.validarUsuario(usuarioId)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    const mensajeData = {
      usuario_id: usuarioId,
      asunto,
      contenido,
      estado: 'PENDIENTE',
      fecha_creacion: new Date()
    }

    try {
      const mensaje = await MensajeRepository.create(mensajeData)
      console.log(`✅ Mensaje creado por usuario ${usuario.correo_electronico}`)
      return await MensajeRepository.findById(mensaje.id_mensaje)
    } catch (error) {
      console.error('Error creando mensaje:', error)
      throw error
    }
  }

  /**
   * Obtener todos los mensajes (Admin)
   */
  static async findAll () {
    try {
      return await MensajeRepository.findAll()
    } catch (error) {
      console.error('Error obteniendo mensajes:', error)
      throw error
    }
  }

  /**
   * Obtener mensajes por estado (Admin)
   */
  static async findByEstado (estado) {
    try {
      return await MensajeRepository.findByEstado(estado)
    } catch (error) {
      console.error('Error obteniendo mensajes por estado:', error)
      throw error
    }
  }

  /**
   * Obtener mensaje por ID
   */
  static async findById (id) {
    this.errors = []

    const mensaje = await this.validarMensajeExiste(id)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    return mensaje
  }

  /**
   * Obtener mensajes de un usuario específico
   */
  static async findByUserId (usuarioId) {
    this.errors = []

    await this.validarUsuario(usuarioId)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    try {
      return await MensajeRepository.findByUserId(usuarioId)
    } catch (error) {
      console.error('Error obteniendo mensajes del usuario:', error)
      throw error
    }
  }

  /**
   * Marcar mensaje como leído (Admin)
   */
  static async markAsRead (id) {
    this.errors = []

    await this.validarMensajeExiste(id)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    try {
      const mensaje = await MensajeRepository.markAsRead(id)
      console.log(`✅ Mensaje ${id} marcado como LEÍDO`)
      return mensaje
    } catch (error) {
      console.error('Error marcando mensaje como leído:', error)
      throw error
    }
  }

  /**
   * Responder a un mensaje (Admin)
   */
  static async responder ({ id, respuesta }) {
    this.errors = []

    const mensaje = await this.validarMensajeExiste(id)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    try {
      const mensajeActualizado = await MensajeRepository.respondToMessage(id, respuesta)
      console.log(`✅ Mensaje ${id} respondido`)

      // Enviar notificación por email al cliente
      await this.sendResponseNotification(mensajeActualizado)

      return mensajeActualizado
    } catch (error) {
      console.error('Error respondiendo mensaje:', error)
      throw error
    }
  }

  /**
   * Eliminar un mensaje (Admin)
   */
  static async delete (id) {
    this.errors = []

    await this.validarMensajeExiste(id)

    if (this.errors.length > 0) {
      const errors = this.errors
      this.errors = []
      throw new ValidationError(errors)
    }

    try {
      await MensajeRepository.delete(id)
      console.log(`✅ Mensaje ${id} eliminado`)
      return true
    } catch (error) {
      console.error('Error eliminando mensaje:', error)
      throw error
    }
  }

  /**
   * Obtener estadísticas de mensajes (Admin)
   */
  static async getEstadisticas () {
    try {
      return await MensajeRepository.getEstadisticas()
    } catch (error) {
      console.error('Error obteniendo estadísticas:', error)
      throw error
    }
  }

  /**
   * Enviar notificación de respuesta al cliente
   */
  static async sendResponseNotification (mensaje) {
    try {
      const cliente = await Usuario.findByPk(mensaje.usuario_id)
      if (cliente && cliente.correo_electronico) {
        console.log(`📧 Enviando notificación de respuesta a: ${cliente.correo_electronico}`)
        await sendMessageResponse(cliente.correo_electronico, mensaje)
      }
    } catch (error) {
      console.error('⚠️ Error enviando notificación (mensaje respondido exitosamente):', error.message)
      // No lanzar error para no fallar la operación principal
    }
  }
}
