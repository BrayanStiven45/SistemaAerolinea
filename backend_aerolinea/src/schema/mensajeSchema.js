import z from 'zod'

function transformEmptyToUndefined (val) {
  if (typeof val === 'string' && val.trim() === '') return undefined
  return val
}

const mensajeSchema = z.object({
  id_mensaje: z.number().int().positive().optional(),
  usuario_id: z.number().int().positive().optional(), // Se toma del token JWT
  asunto: z.string()
    .min(5, { message: 'El asunto debe tener al menos 5 caracteres' })
    .max(255, { message: 'El asunto no puede exceder 255 caracteres' }),
  contenido: z.string()
    .min(10, { message: 'El contenido debe tener al menos 10 caracteres' })
    .max(5000, { message: 'El contenido no puede exceder 5000 caracteres' }),
  estado: z.enum(['PENDIENTE', 'LEIDO', 'RESPONDIDO']).optional(),
  respuesta: z.preprocess(
    transformEmptyToUndefined,
    z.string()
      .min(10, { message: 'La respuesta debe tener al menos 10 caracteres' })
      .max(5000, { message: 'La respuesta no puede exceder 5000 caracteres' })
      .optional()
  ),
  admin_respondio_id: z.number().int().positive().optional(),
  fecha_creacion: z.date().optional(),
  fecha_respuesta: z.date().optional()
})

const createMensajeSchema = z.object({
  asunto: z.string()
    .min(5, { message: 'El asunto debe tener al menos 5 caracteres' })
    .max(255, { message: 'El asunto no puede exceder 255 caracteres' }),
  contenido: z.string()
    .min(10, { message: 'El contenido debe tener al menos 10 caracteres' })
    .max(5000, { message: 'El contenido no puede exceder 5000 caracteres' })
})

const respuestaMensajeSchema = z.object({
  respuesta: z.string()
    .min(10, { message: 'La respuesta debe tener al menos 10 caracteres' })
    .max(5000, { message: 'La respuesta no puede exceder 5000 caracteres' })
})

const partialMensajeSchema = mensajeSchema.partial()

export function validateMensaje (object) {
  return mensajeSchema.safeParse(object)
}

export function validateCreateMensaje (object) {
  return createMensajeSchema.safeParse(object)
}

export function validateRespuestaMensaje (object) {
  return respuestaMensajeSchema.safeParse(object)
}

export function validatePartialMensaje (object) {
  return partialMensajeSchema.safeParse(object)
}
