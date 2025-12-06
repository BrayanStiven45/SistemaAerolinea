import { DataTypes } from 'sequelize'
import { sequelize } from '../db/sequelize/sequelize.js'
import Usuario from './usuario.js'

const Mensaje = sequelize.define('mensaje', {
  id_mensaje: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  asunto: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  contenido: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('PENDIENTE', 'LEIDO', 'RESPONDIDO'),
    defaultValue: 'PENDIENTE',
    allowNull: false
  },
  respuesta: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  fecha_creacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false
  },
  fecha_respuesta: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'mensaje',
  timestamps: false
})

// Asociaciones
Mensaje.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'cliente' })

export default Mensaje
