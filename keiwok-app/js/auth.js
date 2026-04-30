// ════════════════════════════════════════════════
// AUTH.JS — Verificación de autenticación
// ════════════════════════════════════════════════

window.auth = (function() {
  
  // Verificar si el usuario está autenticado
  function checkAuth() {
    const session = localStorage.getItem('kw3_session');
    
    if (!session) {
      redirectToLogin();
      return null;
    }
    
    try {
      const data = JSON.parse(session);
      const expires = new Date(data.expires);
      
      // Verificar expiración
      if (expires <= new Date()) {
        logout();
        return null;
      }
      
      return data;
    } catch (e) {
      logout();
      return null;
    }
  }
  
  // Redirigir al login
  function redirectToLogin() {
    // Solo redirigir si no estamos ya en login.html
    if (!window.location.href.includes('login.html')) {
      window.location.href = 'login.html';
    }
  }
  
  // Cerrar sesión
  function logout() {
    localStorage.removeItem('kw3_session');
    window.location.href = 'login.html';
  }
  
  // Obtener datos del usuario actual
  function getCurrentUser() {
    const session = localStorage.getItem('kw3_session');
    if (session) {
      try {
        return JSON.parse(session);
      } catch (e) {
        return null;
      }
    }
    return null;
  }
  
  // Verificar si está autenticado (sin redirigir)
  function isAuthenticated() {
    const session = localStorage.getItem('kw3_session');
    if (!session) return false;
    
    try {
      const data = JSON.parse(session);
      const expires = new Date(data.expires);
      return expires > new Date();
    } catch (e) {
      return false;
    }
  }
  
  return {
    checkAuth: checkAuth,
    redirectToLogin: redirectToLogin,
    logout: logout,
    getCurrentUser: getCurrentUser,
    isAuthenticated: isAuthenticated
  };
  
})();