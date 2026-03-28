import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Home = () => {
  const { user, logout, hasRole } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mapeo de roles para mostrar nombres
  const roleNames = {
    1: 'Administrador',
    2: 'Empleado',
    3: 'Supervisor',
    4: 'Recursos Humanos',
    5: 'Super Usuario',
    6: 'Nómina'
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/users/dashboard-data');
        setDashboardData(response.data.data);
      } catch (error) {
        console.error('Error al cargar datos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Menú según rol
  const getMenuByRole = () => {
    if (!user) return [];

    const menus = {
      1: [ // admin
        { name: 'Dashboard', path: '/dashboard', icon: '📊' },
        { name: 'Usuarios', path: '/users', icon: '👥' },
        { name: 'Roles', path: '/roles', icon: '🔑' },
        { name: 'Reportes', path: '/reports', icon: '📈' },
        { name: 'Configuración', path: '/settings', icon: '⚙️' }
      ],
      2: [ // empleado
        { name: 'Mi Perfil', path: '/profile', icon: '👤' },
        { name: 'Tareas', path: '/tasks', icon: '✅' },
        { name: 'Asistencias', path: '/attendance', icon: '📅' }
      ],
      3: [ // supervisor
        { name: 'Dashboard', path: '/dashboard', icon: '📊' },
        { name: 'Equipo', path: '/team', icon: '👥' },
        { name: 'Reportes', path: '/reports', icon: '📈' }
      ],
      4: [ // rh
        { name: 'Dashboard RRHH', path: '/hr/dashboard', icon: '📊' },
        { name: 'Empleados', path: '/hr/employees', icon: '👥' },
        { name: 'Contratos', path: '/hr/contracts', icon: '📄' },
        { name: 'Vacaciones', path: '/hr/vacations', icon: '🏖️' }
      ],
      5: [ // super_us ER
        { name: 'Super Dashboard', path: '/super/dashboard', icon: '👑' },
        { name: 'Todos los Módulos', path: '/all', icon: '📦' },
        { name: 'Auditoría', path: '/audit', icon: '🔍' }
      ],
      6: [ // nomINA
        { name: 'Dashboard Nómina', path: '/payroll/dashboard', icon: '💰' },
        { name: 'Liquidaciones', path: '/payroll/settlements', icon: '📊' },
        { name: 'Reportes', path: '/payroll/reports', icon: '📈' }
      ]
    };

    return menus[user.rol_id] || [];
  };

  if (loading) {
    return <div style={styles.loading}>Cargando...</div>;
  }

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div style={styles.navbarContent}>
          <h1 style={styles.logo}>MiApp</h1>
          <div style={styles.userInfo}>
            <span style={styles.userName}>{user?.nombre}</span>
            <span style={styles.userRole}>
              {roleNames[user?.rol_id] || 'Usuario'}
            </span>
            <button onClick={logout} style={styles.logoutButton}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div style={styles.layout}>
        <aside style={styles.sidebar}>
          <ul style={styles.menu}>
            {getMenuByRole().map((item, index) => (
              <li key={index} style={styles.menuItem}>
                <a href={item.path} style={styles.menuLink}>
                  <span style={styles.menuIcon}>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main style={styles.mainContent}>
          <div style={styles.welcomeCard}>
            <h2>Bienvenido, {user?.nombre}!</h2>
            <p>Rol: {roleNames[user?.rol_id]}</p>
            <p>ID de Rol: {user?.rol_id}</p>
          </div>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3>Información de Acceso</h3>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>ID Usuario:</strong> {user?.id}</p>
            </div>
            
            {dashboardData && (
              <div style={styles.statCard}>
                <h3>Datos del Dashboard</h3>
                <pre style={styles.preData}>
                  {JSON.stringify(dashboardData, null, 2)}
                </pre>
              </div>
            )}
          </div>

          {/* Ejemplo de contenido según rol */}
          {hasRole([1]) && (
            <div style={styles.adminPanel}>
              <h3>Panel de Administrador</h3>
              <p>Aquí solo visible para administradores</p>
            </div>
          )}

          {hasRole([4]) && (
            <div style={styles.hrPanel}>
              <h3>Panel de Recursos Humanos</h3>
              <p>Información confidencial de RRHH</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '1.2rem'
  },
  navbar: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  navbarContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '1.5rem',
    margin: 0
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  userName: {
    fontWeight: 'bold'
  },
  userRole: {
    backgroundColor: '#34495e',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.875rem'
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem'
  },
  layout: {
    display: 'flex',
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 2rem',
    gap: '2rem'
  },
  sidebar: {
    width: '250px',
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    height: 'fit-content'
  },
  menu: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  menuItem: {
    marginBottom: '0.5rem'
  },
  menuLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    color: '#333',
    textDecoration: 'none',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  },
  menuIcon: {
    fontSize: '1.2rem'
  },
  mainContent: {
    flex: 1
  },
  welcomeCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  adminPanel: {
    backgroundColor: '#fff3cd',
    border: '1px solid #ffeeba',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  hrPanel: {
    backgroundColor: '#d1ecf1',
    border: '1px solid #bee5eb',
    padding: '1.5rem',
    borderRadius: '8px'
  },
  preData: {
    backgroundColor: '#f8f9fa',
    padding: '0.5rem',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '0.875rem'
  }
};

export default Home;