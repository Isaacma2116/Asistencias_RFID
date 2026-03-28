export const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'No autorizado' });
    }

    const userRole = req.user.rol_id;
    
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: 'Acceso denegado. No tienes permisos suficientes.' });
    }
    
    next();
  };
};