# ✅ Backend - Estado de Despliegue

## 🎉 BACKEND LISTO PARA DESPLEGAR

### ✅ Correcciones Aplicadas:

1. ✅ **Cookies configuradas para producción**
   - `secure: process.env.NODE_ENV === 'production'`
   - `sameSite: 'none'` en producción para cross-domain

2. ✅ **Email con URL dinámica**
   - Usa variable `FRONTEND_URL` en lugar de localhost hardcodeado

3. ✅ **CORS preparado**
   - Comentario agregado para recordar agregar URL de Vercel

---

## 📋 Checklist Pre-Despliegue

### ✅ Configuración Correcta:
- [x] Variables de entorno en uso (DB, Mail, JWT)
- [x] Puerto dinámico (`process.env.PORT || 3001`)
- [x] Base de datos remota (Clever Cloud)
- [x] Cookies configuradas dinámicamente
- [x] Script `start` en package.json
- [x] `.env` en `.gitignore`

### ⚠️ Acciones Requeridas DESPUÉS del Despliegue:

1. **Agregar URL de Vercel a CORS** (CRÍTICO)
   - Archivo: `src/middleware/cors.js`
   - Línea: ~7
   - Agregar: `'https://tu-app.vercel.app'`
   - Hacer commit y push (Railway se redesplegarán automáticamente)

2. **Agregar Variable FRONTEND_URL en Railway**
   - Variable: `FRONTEND_URL`
   - Valor: `https://tu-app.vercel.app`

---

## 🚀 Orden de Despliegue Recomendado:

### PASO 1: Desplegar Backend a Railway
```bash
1. Ve a railway.app
2. Nuevo proyecto desde GitHub
3. Selecciona: backend_aerolinea
4. Agrega todas las variables de entorno (ver RAILWAY_ENV.md)
5. Despliega
6. COPIA LA URL: https://tu-backend.railway.app
```

### PASO 2: Desplegar Frontend a Vercel
```bash
1. Ve a vercel.com
2. Nuevo proyecto desde GitHub
3. Root directory: frontend_aereolinea
4. Variable: NEXT_PUBLIC_API_URL = https://tu-backend.railway.app
5. Despliega
6. COPIA LA URL: https://tu-frontend.vercel.app
```

### PASO 3: Actualizar Backend con URL de Vercel
```bash
1. Edita src/middleware/cors.js
2. Agrega la URL de Vercel a ACCEPTED_ORIGINS
3. Commit y push
4. Railway se redesplegarán automáticamente
```

### PASO 4: Agregar FRONTEND_URL en Railway
```bash
1. Ve a Railway dashboard
2. Variables → New Variable
3. FRONTEND_URL = https://tu-frontend.vercel.app
4. Save (Railway se redesplegarán)
```

---

## 🔍 Verificación de Funcionamiento:

### Test 1: Backend Funcionando
```bash
# Abre en navegador:
https://tu-backend.railway.app/api/v1/ciudades

# Debe retornar JSON con ciudades
```

### Test 2: CORS Configurado
```bash
# Desde la consola del navegador en tu app de Vercel:
fetch('https://tu-backend.railway.app/api/v1/ciudades')
  .then(r => r.json())
  .then(console.log)

# NO debe dar error de CORS
```

### Test 3: Autenticación
```bash
# Intenta hacer login desde el frontend en Vercel
# Verifica que:
# - El login sea exitoso
# - Las cookies se establezcan
# - Puedas acceder a "Mi Cuenta"
```

---

## ⚠️ BLOCKER: Sistema de Archivos

### Problema:
Railway usa contenedores efímeros. El directorio `uploads/` NO persistirá entre redespliegues.

### Impacto:
- ❌ Imágenes de perfil se perderán
- ❌ Imágenes de ciudades se perderán

### Solución:
Migrar a Cloudinary o AWS S3 (ver documentación en el frontend)

---

## 🐛 Solución de Problemas Comunes:

### Error: "Database connection failed"
- Verifica que todas las variables DB_* estén configuradas en Railway
- Revisa los logs de Railway para detalles

### Error: CORS
- Verifica que la URL de Vercel esté en `ACCEPTED_ORIGINS`
- Asegúrate de haber hecho commit y push después de agregar la URL

### Error: "No autorizado" después de login
- Verifica que `NODE_ENV=production` esté configurado en Railway
- Las cookies requieren HTTPS en producción

### Emails con enlaces rotos
- Verifica que `FRONTEND_URL` esté configurada en Railway
- Debe ser la URL de Vercel, no localhost

---

## 📊 Estado Final:

**Código:** ✅ LISTO PARA PRODUCCIÓN  
**Configuración:** ✅ PREPARADA  
**Variables de Entorno:** ✅ DOCUMENTADAS  
**Archivos Sensibles:** ✅ PROTEGIDOS (.gitignore)  
**Sistema de Archivos:** ⚠️ REQUIERE CLOUDINARY

---

## 📞 Documentación:
- `RAILWAY_ENV.md` - Variables de entorno para Railway
- `.env` - Variables locales (NO subir a GitHub)
- `.gitignore` - Configurado correctamente

**Última actualización:** Diciembre 4, 2025
