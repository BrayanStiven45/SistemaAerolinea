import Mensaje from '../models/mensaje.js'
import Usuario from '../models/usuario.js'
import Rol from '../models/rol.js'

export class MensajeRepository {
  /**
   * Crear un nuevo mensaje
   */
  static async create (mensajeData) {
    const mensaje = await Mensaje.create(mensajeData)
    return mensaje
  }

  /**
   * Obtener todos los mensajes (para admins) con información del cliente
   */
  static async findAll () {
    return await Mensaje.findAll({
      include: [
        {
          model: Usuario,
          as: 'cliente',
          attributes: ['id_usuario', 'descripcion_usuario', 'correo_electronico'],
          include: [
            {
              model: Rol,
              attributes: ['id_rol', 'descripcion']
            }
          ]
        }
      ],
      order: [['fecha_creacion', 'DESC']]
    })
  }

  /**
   * Obtener mensaje por ID con información completa
   */
  static async findById (id) {
    return await Mensaje.findByPk(id, {
      include: [
        {
          model: Usuario,
          as: 'cliente',
          attributes: ['id_usuario', 'descripcion_usuario', 'correo_electronico'],
          include: [
            {
              model: Rol,
              attributes: ['id_rol', 'descripcion']
            }
          ]
        }
      ]
    })
  }

  /**
   * Obtener todos los mensajes de un usuario específico
   */
  static async findByUserId (usuarioId) {
    return await Mensaje.findAll({
      where: { usuario_id: usuarioId },
      order: [['fecha_creacion', 'DESC']]
    })
  }

  /**
   * Obtener mensajes por estado
   */
  static async findByEstado (estado) {
    return await Mensaje.findAll({
      where: { estado },
      include: [
        {
          model: Usuario,
          as: 'cliente',
          attributes: ['id_usuario', 'descripcion_usuario', 'correo_electronico']
        }
      ],
      order: [['fecha_creacion', 'DESC']]
    })
  }

  /**
   * Actualizar un mensaje
   */
  static async update (id, updateData) {
    const mensaje = await Mensaje.findByPk(id)
    if (!mensaje) {
      throw new Error('Mensaje no encontrado')
    }
    await mensaje.update(updateData)
    return await this.findById(id)
  }

  /**
   * Marcar mensaje como leído
   */
  static async markAsRead (id) {
    const mensaje = await Mensaje.findByPk(id)
    if (!mensaje) {
      throw new Error('Mensaje no encontrado')
    }
    await mensaje.update({ estado: 'LEIDO' })
    return await this.findById(id)
  }

  /**
   * Responder a un mensaje
   */
  static async respondToMessage (id, respuesta) {
    const mensaje = await Mensaje.findByPk(id)
    if (!mensaje) {
      throw new Error('Mensaje no encontrado')
    }
    await mensaje.update({
      respuesta,
      estado: 'RESPONDIDO',
      fecha_respuesta: new Date()
    })
    return await this.findById(id)
  }

  /**
   * Eliminar un mensaje
   */
  static async delete (id) {
    const mensaje = await Mensaje.findByPk(id)
    if (!mensaje) {
      throw new Error('Mensaje no encontrado')
    }
    await mensaje.destroy()
    return true
  }

  /**
   * Contar mensajes por estado
   */
  static async countByEstado (estado) {
    return await Mensaje.count({ where: { estado } })
  }

  /**
   * Obtener estadísticas de mensajes
   */
  static async getEstadisticas () {
    const total = await Mensaje.count()
    const pendientes = await this.countByEstado('PENDIENTE')
    const leidos = await this.countByEstado('LEIDO')
    const respondidos = await this.countByEstado('RESPONDIDO')

    return {
      total,
      pendientes,
      leidos,
      respondidos
    }
  }
}
