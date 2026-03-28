// routes/authRoutes.js
import express from 'express';
import { body } from 'express-validator';
import { login, getMe } from '../controllers/authController.js'; // Agrega getMe

const router = express.Router();

// Ruta de login
router.post('/login', [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').notEmpty().withMessage('La contraseña es requerida')
], login);

// 🔥 NUEVA RUTA: Obtener usuario actual
router.get('/me', getMe);

// Ruta de prueba
router.get('/test', (req, res) => {
  res.json({ message: 'Auth routes working!' });
});

export default router;