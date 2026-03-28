import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import pool from '../config/database.js';

// Configurar dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../../.env') });

async function createAdmin() {
    let connection;
    try {
        // Obtener conexión
        connection = await pool.getConnection();
        console.log('✅ Conectado a MySQL');

        // Datos del admin
        const adminData = {
            nombre: 'Administrador',
            email: 'admin@example.com',
            password: 'admin123',
            rol_id: 1, // Asumiendo que rol_id 1 es administrador
            activo: 1
        };

        // Verificar si ya existe un admin con ese email
        const [existingUsers] = await connection.execute(
            'SELECT id, email FROM usuarios WHERE email = ?',
            [adminData.email]
        );

        if (existingUsers.length > 0) {
            console.log('⚠️  Ya existe un usuario con ese email:', adminData.email);
            console.log('ID del usuario existente:', existingUsers[0].id);
            process.exit(0);
        }

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminData.password, salt);

        // Insertar admin
        const [result] = await connection.execute(
            'INSERT INTO usuarios (nombre, email, password, rol_id, activo, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
            [adminData.nombre, adminData.email, hashedPassword, adminData.rol_id, adminData.activo]
        );

        console.log('✅ Administrador creado exitosamente:');
        console.log('📧 Email:', adminData.email);
        console.log('🔑 Contraseña:', adminData.password);
        console.log('🆔 ID:', result.insertId);
        console.log('⚠️  Por favor cambia la contraseña después del primer inicio de sesión');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error al crear administrador:', error.message);
        console.error(error);
        process.exit(1);
    } finally {
        if (connection) connection.release();
    }
}

createAdmin();