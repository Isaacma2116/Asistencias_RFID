// authController.js
import userModel from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import { generateToken, verifyToken } from '../utils/jwtUtils.js';
import { validationResult } from 'express-validator';

export const login = async (req, res) => {
  // Tu código existente...
  console.log('🔐 Login endpoint called');
  console.log('📧 Email:', req.body.email);
  
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await userModel.findByEmail(email);
    console.log('👤 User found:', user ? 'Yes' : 'No');
    
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    if (!user.activo) {
      return res.status(401).json({ message: 'Usuario desactivado' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    console.log('🔑 Password valid:', isValidPassword);
    
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      rol_id: user.rol_id,
      nombre: user.nombre
    });

    console.log('✅ Login successful for:', email);
    
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol_id: user.rol_id
      }
    });
  } catch (error) {
    console.error('❌ Error en login:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// 🔥 NUEVO CONTROLADOR: Obtener usuario actual
export const getMe = async (req, res) => {
  try {
    console.log('🔍 getMe endpoint called');
    
    // Obtener token del header
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];
    
    if (!token) {
      console.log('❌ No token provided');
      return res.status(401).json({ message: 'Token no proporcionado' });
    }
    
    console.log('🔑 Token received, verifying...');
    
    // Verificar token
    const decoded = verifyToken(token);
    
    if (!decoded) {
      console.log('❌ Invalid token');
      return res.status(401).json({ message: 'Token inválido' });
    }
    
    console.log('✅ Token verified for user ID:', decoded.id);
    
    // Buscar usuario por ID
    const user = await userModel.findById(decoded.id);
    
    if (!user) {
      console.log('❌ User not found');
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    
    // Verificar si está activo
    if (!user.activo) {
      return res.status(401).json({ message: 'Usuario desactivado' });
    }
    
    console.log('✅ User found:', user.email);
    
    // Devolver usuario sin contraseña
    res.json({
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol_id: user.rol_id
      }
    });
    
  } catch (error) {
    console.error('❌ Error en getMe:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};