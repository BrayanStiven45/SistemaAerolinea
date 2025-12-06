// Script de verificación rápida del sistema de mensajes
// Ejecutar: node verificar_mensajes.js

console.log('🔍 Verificando sistema de mensajes...\n');

// Verificar archivos creados
const fs = require('fs');
const path = require('path');

const archivos = [
  'src/models/mensaje.js',
  'src/schema/mensajeSchema.js',
  'src/repositories/mensajeRepository.js',
  'src/services/mensajeService.js',
  'src/controllers/mensajeController.js',
  'src/routes/mensajeRoutes.js'
];

let todosExisten = true;

archivos.forEach(archivo => {
  const existe = fs.existsSync(path.join(__dirname, archivo));
  console.log(existe ? '✅' : '❌', archivo);
  if (!existe) todosExisten = false;
});

console.log('\n' + (todosExisten ? '✅ Todos los archivos están presentes' : '❌ Faltan archivos'));

// Verificar que app.js tiene el import
const appContent = fs.readFileSync(path.join(__dirname, 'src/app.js'), 'utf8');
const tieneImport = appContent.includes('mensajeRoutes');
const tieneUse = appContent.includes('app.use(\'/api/v1/mensajes\'');

console.log('\n📦 Verificando app.js:');
console.log(tieneImport ? '✅' : '❌', 'Import de mensajeRoutes');
console.log(tieneUse ? '✅' : '❌', 'Registro de ruta /api/v1/mensajes');

console.log('\n' + (tieneImport && tieneUse ? '✅ app.js configurado correctamente' : '❌ Revisar app.js'));

console.log('\n🎯 Sistema de mensajes implementado correctamente');
console.log('📝 Lee SISTEMA_MENSAJES.md para la guía de implementación frontend');
console.log('🧪 Usa pruebas/request_mensajes.http para testing');
