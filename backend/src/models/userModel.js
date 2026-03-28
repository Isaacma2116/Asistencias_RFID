import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

const userModel = {
  // Buscar usuario por email
  findByEmail: async (email) => {
    try {
      console.log('🔍 Buscando usuario con email:', email);
      const [rows] = await pool.execute(
        'SELECT id, nombre, email, password, rol_id, activo FROM usuarios WHERE email = ?',
        [email]
      );
      console.log('📊 Resultados encontrados:', rows.length);
      return rows[0];
    } catch (error) {
      console.error('❌ Error en findByEmail:', error);
      throw error;
    }
  },

  // Buscar usuario por ID
  findById: async (id) => {
    try {
      const [rows] = await pool.execute(
        'SELECT id, nombre, email, rol_id FROM usuarios WHERE id = ? AND activo = 1',
        [id]
      );
      return rows[0];
    } catch (error) {
      console.error('Error en findById:', error);
      throw error;
    }
  }
};

export default userModel;