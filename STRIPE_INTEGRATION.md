# 💳 Integración de Stripe para Pagos

## 🎯 Configuración Completada

La pasarela de pagos con Stripe está completamente integrada en el sistema. Utiliza el **modo de prueba (test mode)** de Stripe.

## 🔑 Credenciales (Test Mode)

Ya configuradas en `.env.local`:

- **Clave Pública**: `pk_test_51SY9139WzPxHLgD0vKlfbUFk30cPozGQiPWxVQa3BnVz941PQDMJUG6XsuUcgjVt4ObBDqty4unImKbWjM8dBuLB00RuMGM1C9`
- **Clave Secreta**: `sk_test_51SY9139WzPxHLgD0SksPxjFgW87Uu91I5p869lXtyvY4cXITVnI10scC0lYvXxoyDzFpOIxn8enfW3gMpYdmPLa700bb5qT1vF`

## 🚀 Cómo Funciona

### Flujo de Pago:

1. **Usuario tiene una reserva ACTIVA** → Ve botón "💳 Pagar con Stripe"
2. **Click en botón** → Sistema crea sesión de checkout en Stripe
3. **Redirección a Stripe** → Pasarela oficial de Stripe se abre
4. **Usuario ingresa datos de tarjeta de prueba** (ver abajo)
5. **Pago exitoso** → Stripe redirige a `/payment/success`
6. **Sistema verifica pago** → Marca reserva como PAGADA
7. **Envío de correos** → Backend envía confirmaciones a todos los pasajeros
8. **Pantalla de confirmación** → Usuario ve detalles del pago

### Si el usuario cancela:
- Stripe redirige a `/payment/cancel`
- Reserva permanece ACTIVA
- Usuario puede intentar nuevamente

## 🧪 Tarjetas de Prueba

Para simular pagos exitosos:

### Tarjeta Principal (Pago Exitoso)
```
Número: 4242 4242 4242 4242
Fecha: 12/34 (cualquier fecha futura)
CVC: 123 (cualquier 3 dígitos)
ZIP: 12345 (cualquier código postal)
```

### Otras Tarjetas de Prueba

**Pago declinado (fondos insuficientes):**
```
4000 0000 0000 9995
```

**Tarjeta que requiere autenticación 3D Secure:**
```
4000 0027 6000 3184
```

**Pago declinado (tarjeta perdida):**
```
4000 0000 0000 9987
```

## 📁 Archivos Creados

### API Routes (Backend de Next.js):
- `/src/app/api/create-checkout-session/route.js` - Crea sesión de pago
- `/src/app/api/verify-payment/route.js` - Verifica estado del pago

### Páginas:
- `/src/app/payment/success/page.js` - Pantalla de pago exitoso
- `/src/app/payment/cancel/page.js` - Pantalla de pago cancelado

### Archivos Modificados:
- `/src/app/account/reservations/page.js` - Integrado botón de Stripe
- `.env.local` - Variables de entorno de Stripe

## 🎨 Características

✅ **Integración Nativa**: Usa Stripe Checkout (hosted)
✅ **Seguro**: Claves en variables de entorno
✅ **Responsive**: Funciona en móvil y desktop
✅ **Mensajes Claros**: Feedback visual en cada paso
✅ **Manejo de Errores**: Captura y muestra errores amigables
✅ **Verificación de Pago**: Doble verificación (Stripe + Backend)
✅ **Envío de Correos**: Automático al confirmar pago
✅ **Metadata**: Guarda ID de reserva en transacción

## 🔍 Testing

### Paso a Paso para Probar:

1. **Iniciar servidor frontend**:
   ```bash
   cd frontend_aereolinea
   npm run dev
   ```

2. **Crear una reserva** (no comprar, solo reservar)

3. **Ir a "Reservas Activas"** (`/account/reservations`)

4. **Click en "💳 Pagar con Stripe"**

5. **En Stripe Checkout usar**:
   - Número: `4242 4242 4242 4242`
   - Fecha: `12/34`
   - CVC: `123`
   - Nombre: Cualquiera
   - Email: Tu email

6. **Click "Pay"**

7. **Observar**:
   - Redirección a `/payment/success`
   - Mensaje de éxito
   - Correos enviados (número mostrado)

8. **Verificar en Dashboard de Stripe**:
   - Ir a: https://dashboard.stripe.com/test/payments
   - Ver el pago registrado

## 🌐 URLs de Redirección

- **Éxito**: `http://localhost:3000/payment/success?session_id={CHECKOUT_SESSION_ID}&reserva_id={ID}`
- **Cancelación**: `http://localhost:3000/payment/cancel?reserva_id={ID}`

## 📊 Dashboard de Stripe

Puedes ver todos los pagos de prueba en:
https://dashboard.stripe.com/test/payments

## ⚠️ Notas Importantes

1. **Modo Test**: Ningún pago real se procesa
2. **Expiración**: Sesiones expiran en 30 minutos
3. **Moneda**: Configurado para USD (dólares)
4. **Conversión**: Backend espera precio en dólares, Stripe usa centavos
5. **Correos**: Se envían después de verificar el pago con Stripe

## 🔄 Producción (Futuro)

Para usar en producción:

1. Activar cuenta Stripe en Colombia
2. Cambiar claves test por claves live (`pk_live_...` y `sk_live_...`)
3. Configurar webhooks para eventos de Stripe
4. Actualizar URLs de redirección con dominio real
5. Considerar agregar más métodos de pago (Apple Pay, Google Pay, etc.)

## 🛠️ Dependencias Instaladas

```json
{
  "@stripe/stripe-js": "^4.x.x",
  "stripe": "^17.x.x"
}
```

## 📞 Soporte

Si necesitas ayuda:
- Documentación Stripe: https://stripe.com/docs
- Dashboard: https://dashboard.stripe.com/test
- API Reference: https://stripe.com/docs/api

---

🎉 **¡La integración está lista para usar!** Solo corre el servidor y prueba con las tarjetas de test.
