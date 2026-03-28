import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import userModel from '../models/userModel.js';

const router = express.Router();

// Ruta protegida solo para admin
router.get('/roles', 
  authMiddleware, 
  roleMiddleware([1]), // Solo admin
  async (req, res) => {
    try {
      const roles = await userModel.getRoles();
      res.json({ roles });
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener roles' });
    }
  }
);

// Ruta de ejemplo con múltiples roles permitidos
router.get('/dashboard-data',
  authMiddleware,
  roleMiddleware([1, 2, 3, 4, 5, 6]), // Todos los roles
  async (req, res) => {
    try {
      // Datos según el rol
      const data = {
        user: req.user,
        roleAccess: {
          1: 'admin',
          2: 'empleado',
          3: 'supervisor',
          4: 'rh',
          5: 'super_us ER',
          6: 'nomINA'
        }
      };
      res.json({ data });
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener datos' });
    }
  }
);

export default router;