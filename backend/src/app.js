import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import os from 'os';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Función para obtener la IP local de la máquina
const getLocalIp = () => {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Saltar interfaces internas y no IPv4
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
};

// Configuración CORS mejorada para permitir conexiones externas
app.use(cors({
  origin: '*', // Permite cualquier origen (útil para desarrollo con múltiples dispositivos)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true,
  optionsSuccessStatus: 200
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para logging de peticiones (opcional, útil para depuración)
app.use((req, res, next) => {
  console.log(`📝 ${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Rutas - ¡IMPORTANTE! Deben estar antes del middleware de errores
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Servidor funcionando',
    timestamp: new Date().toISOString(),
    clientIp: req.ip || req.connection.remoteAddress
  });
});

// Ruta para obtener información de conexión (útil para depuración)
app.get('/api/network-info', (req, res) => {
  res.json({
    serverIp: getLocalIp(),
    port: PORT,
    serverUrl: `http://${getLocalIp()}:${PORT}`,
    localhostUrl: `http://localhost:${PORT}`
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ 
    message: 'Algo salió mal!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({ 
    message: 'Ruta no encontrada',
    path: req.url 
  });
});

// Iniciar servidor escuchando en todas las interfaces de red
app.listen(PORT, '0.0.0.0', () => {
  const localIp = getLocalIp();
  
  console.log('\n=================================');
  console.log('✅ SERVICIOS INICIADOS CORRECTAMENTE');
  console.log('=================================');
  console.log(`📡 Servidor corriendo en:`);
  console.log(`   • Local: http://localhost:${PORT}`);
  console.log(`   • Red: http://${localIp}:${PORT}`);
  console.log(`\n🔗 Endpoints disponibles:`);
  console.log(`   • Health check: http://${localIp}:${PORT}/api/health`);
  console.log(`   • Network info: http://${localIp}:${PORT}/api/network-info`);
  console.log(`   • Login: http://${localIp}:${PORT}/api/auth/login`);
  console.log(`   • Users: http://${localIp}:${PORT}/api/users`);
  console.log(`\n📱 Para conectar desde otros dispositivos:`);
  console.log(`   Usa la IP: http://${localIp}:${PORT}`);
  console.log(`   Asegúrate que los dispositivos estén en la misma red`);
  console.log('=================================\n');
});