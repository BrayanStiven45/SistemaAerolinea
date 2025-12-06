# ⚙️ Variables de Entorno para Railway

## 📋 Configuración Requerida

Cuando despliegues el backend a Railway, debes agregar estas variables de entorno:

### 1. Base de Datos (Clever Cloud)
```env
DB_HOST=b4lwhtahnwflpoatj7lz-mysql.services.clever-cloud.com
DB_NAME=b4lwhtahnwflpoatj7lz
DB_USER=uy9ttshs1faqzyzv
DB_PORT=3306
DB_PASS=OY2PLrww52tdVRbIoA5A
```

### 2. Email (Gmail)
```env
MAIL_USER=aeropenguin018@gmail.com
MAIL_PASS=epsj uhzg jlkx cugq
MAIL_FROM=AeroPenguin <aeropenguin018@gmail.com>
```

### 3. JWT Private Key
```env
JWT_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQChWt7yOOABCIma\ncAQz5vp03BPfE+bV56naz9eo+1oggyc2MN8I5qXcI+XKPrvVpaGMJp7b67GlOzCI\n7Lq8++FEk17AkL34LTBofqOUgKrVt/pauCzAx8mwPslI56UxnvSu7yujVEwIkIaR\nirlkU4vn3iG3NHI570aELUWJ6tDo+rn3BCc46+c8uvYXpJJCyKUhDo9p/0BmBRJ5\ngLhFL3PFPpDAYFWdQ/41syyB5HeARoeMToqlvfzZ11yGddQDYf5VpMq+/1Hit/Hz\nJ5ryH/JJhNZpPhNPQhFubGKEbQRXcXbtzphtZyZDYDXUF12qsgwCYOkim5r53l7d\natSQaid/AgMBAAECggEAB9p36C19xsOrr3OM/6xHspNiwaR1HtkoDy3b2BLCFZcq\nTjO0T1TPtRsMLqi9cCBElPyj8XlKXh43LQiiWm2w4M/wSpyqCBahQgp4dwobT6fJ\nqCclHMSqUpt/JPXmgYC0URMYlbWV/zolk7u/JBy4mZb+sYizTttHLrguzFkqIE3i\n0FfMRAvVYNzP0jhDRYb9dHF0jRvQ/7a3F2RwclBE9JHtGQUqOH060feoGb8sBLAB\nWBBUIrYJL+ulTvktwHvx0Qm1FkTrOYauv22PtQa2C2pycUztIh6kvZCcxg9Dm7Kg\nxFCydAPLzg/rgZmfAWR72jj1/FubMCs2T7VdMNsyMQKBgQDW9pzXuPKenjIpui49\n01Cz751GsL3Q3b8O7JKNAePbVtGdiCnDsk8bWlW8hj0ypmaBD9sm7F+NvzLOQOyH\nU89kCQZxf5/bPW8uy3FQyj/udFRxwbcdsP81caeXcrmvuWAB6HC3NCuzWOIg0cdt\ncYfUOXIIxrxhOCbECEYM2cjEMQKBgQDAKGKVeoUUKueDtqkEnVTEuaCUDl9Gz7UN\nbjra8MfFMVq63HKjvU/fMH1v3tHObtKr7zb1NUmwsa5eZpXwY75UZcbliYd1zq/I\nliMPcnN5akKDhwXCD7cn8Fi35CzOxrF5O7VyRnuvfIMUxEOWcEALjYwMETKbq4u8\nJTDcbLwqrwKBgEKlnUUo21ggVg8n4TRb8vaGwO1s2L0MMzNOV7WOM3YKudysnb5F\n507kuBZGTG0KuFclcl3kBVAuSnM2H99pNbCfN7cyyX4w0urgOpbAzgeBW7kVRU/Y\nU5ffUAWdlUKNJ94PkfrLGw107k8cm0csXt+Gm/tqmndN8H7wzb8oOp3RAoGAC2KZ\nLLgcqGw+WVx6OS7FNf61l/AeDwkBdjFAxXYcr/9Tm9yx4ie2UsgBtp4iGjQQwWUk\nAXVNz21Hooo7egm+3itFlJYIc59yZNUYcLLcSqZUGIzod24M8Q3Zg9O+H+Y/36n8\n/y9T5rre3V0fkAtIkCar1I80S2rnlZcyhOzgXTsCgYEArXNZeK539Jx0rDRmH8DE\n4nr0UJRYg9MlmQ+LTO4zeARMHnJTInqYDRMOPLJ/aH8i7fjpvGziYjsyKXWYsvt7\nyN6jFB3a8VpoBYrZKuuK/u4+Q1vKDfZSAfzlirlHBoLQe/7Wfo9mrkEj1evL378J\nRIVXEyMyOgyYZPpVVEol+Co=\n-----END PRIVATE KEY-----
```
⚠️ **IMPORTANTE:** Copia esta clave EXACTAMENTE como está (con los `\n` que representan saltos de línea)

### 4. Entorno de Producción
```env
NODE_ENV=production
```

### 5. URL del Frontend (Después de desplegar a Vercel)
```env
FRONTEND_URL=https://tu-app.vercel.app
```

⚠️ Esta variable se agrega DESPUÉS de desplegar el frontend y obtener la URL de Vercel.

---

## 🔒 IMPORTANTE: Seguridad

❌ **NO subas el archivo `.env` a GitHub**
✅ El archivo `.gitignore` ya está configurado para ignorarlo
✅ Railway te permite agregar variables de entorno de forma segura en su dashboard

---

## 📝 Pasos para Configurar en Railway:

1. Ve a tu proyecto en Railway
2. Click en tu servicio → "Variables"
3. Click en "New Variable"
4. Agrega cada variable una por una
5. Railway se redesplegarán automáticamente

---

## ✅ Verificación:

Después de agregar las variables, verifica en los logs de Railway que:
- La conexión a la base de datos sea exitosa
- No haya errores de variables faltantes
- El servidor se inicie correctamente
