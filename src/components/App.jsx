import { useEffect, useMemo, useState } from 'react';
import AdminDashboard from './Admin/AdminDashboard';
import LoginAdmin from './LoginAdmin';
import RunningText from './RunningText';
import UserView from './User/UserView';

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') {
    return '/';
  }

  const normalized = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return normalized || '/';
}

export default function App() {
  const [pathname, setPathname] = useState(() => normalizePathname(window.location.pathname));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(
    () => window.sessionStorage.getItem('admin-authenticated') === 'true'
  );

  useEffect(() => {
    function handleNavigation() {
      setPathname(normalizePathname(window.location.pathname));
    }

    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);

  function navigateTo(nextPath) {
    const normalizedPath = normalizePathname(nextPath);

    if (normalizedPath !== normalizePathname(window.location.pathname)) {
      window.history.pushState({}, '', normalizedPath);
    }

    setPathname(normalizedPath);
  }

  function handleAdminLogin() {
    window.sessionStorage.setItem('admin-authenticated', 'true');
    setIsAdminAuthenticated(true);
  }

  function handleAdminLogout() {
    window.sessionStorage.removeItem('admin-authenticated');
    setIsAdminAuthenticated(false);
    navigateTo('/');
  }

  const isAdminRoute = useMemo(() => pathname === '/admin', [pathname]);

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1>AGILLIZZA HARDWARE INVENTORY</h1>
          <p>Gestao de ativos de tecnologia</p>
        </div>

        <nav className="header-nav">
          <button
            className={`nav-btn ${!isAdminRoute ? 'active' : ''}`}
            onClick={() => navigateTo('/')}
            type="button"
          >
            Usuario
          </button>
          <button
            className={`nav-btn ${isAdminRoute ? 'active' : ''}`}
            onClick={() => navigateTo('/admin')}
            type="button"
          >
            Admin
          </button>
          {isAdminAuthenticated && isAdminRoute && (
            <button className="nav-btn logout-btn" onClick={handleAdminLogout} type="button">
              Sair
            </button>
          )}
        </nav>
      </header>

      <RunningText />

      <main className="main-content">
        {isAdminRoute ? (
          isAdminAuthenticated ? (
            <AdminDashboard />
          ) : (
            <LoginAdmin onLogin={handleAdminLogin} />
          )
        ) : (
          <UserView />
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 Sistema de inventario de TI | Desafio Paulo</p>
      </footer>
    </div>
  );
}
