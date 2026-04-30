// ════════════════════════════════════════════════
// APP.JS — Inicialización y navegación principal
// ════════════════════════════════════════════════

window.app = (function() {
  const state = window.state;

  // ══════════════════════════════════════════════
  // NAVEGACIÓN (sidebar escritorio + navbar móvil)
  // ══════════════════════════════════════════════
  function initNav() {
    // Sidebar escritorio
    document.querySelectorAll('.sb .ni').forEach(function(el) {
      el.addEventListener('click', function() {
        navigateTo(this.dataset.page, this);
      });
    });
    // Menú "Más" en móvil
var moreBtn = document.getElementById('mobile-more-btn');
var moreMenu = document.getElementById('mobile-more-menu');
var moreOverlay = document.getElementById('mobile-more-overlay');

if (moreBtn && moreMenu) {
  // Crear overlay si no existe
  if (!moreOverlay) {
    moreOverlay = document.createElement('div');
    moreOverlay.className = 'mobile-more-overlay';
    moreOverlay.id = 'mobile-more-overlay';
    document.body.appendChild(moreOverlay);
  }

  moreBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    var isOpen = moreMenu.classList.contains('show');
    moreMenu.classList.toggle('show');
    if (moreOverlay) moreOverlay.classList.toggle('show');
  });

  moreOverlay.addEventListener('click', function() {
    moreMenu.classList.remove('show');
    moreOverlay.classList.remove('show');
  });

  // Navegación desde el menú "Más"
  moreMenu.querySelectorAll('.mobile-nav-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var page = this.dataset.page;
      navigateTo(page, this);
      moreMenu.classList.remove('show');
      if (moreOverlay) moreOverlay.classList.remove('show');
    });
  });
}

    // Barra de navegación móvil
    document.querySelectorAll('.mobile-nav-item').forEach(function(el) {
      el.addEventListener('click', function() {
        navigateTo(this.dataset.page, this);
      });
    });

    function navigateTo(page, clickedEl) {
      // Cambiar página activa
      document.querySelectorAll('.page').forEach(function(p) {
        p.classList.remove('active');
      });
      
      var pageEl = document.getElementById('page-' + page);
      if (pageEl) pageEl.classList.add('active');

      // Actualizar sidebar
      document.querySelectorAll('.sb .ni').forEach(function(n) {
        n.classList.remove('on');
      });
      var sidebarItem = document.querySelector('.sb .ni[data-page="' + page + '"]');
      if (sidebarItem) sidebarItem.classList.add('on');

      // Actualizar navbar móvil
      document.querySelectorAll('.mobile-nav-item').forEach(function(n) {
        n.classList.remove('active');
      });
      var mobileItem = document.querySelector('.mobile-nav-item[data-page="' + page + '"]');
      if (mobileItem) mobileItem.classList.add('active');

      // Scroll al inicio
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Inicializar módulo
      initModule(page);
    }

    function initModule(page) {
      if (page === 'recetas') {
        window.recetasModule.renderCatFilters();
        window.recetasModule.renderRecetas();
      }
      if (page === 'ingredientes') window.ingredientesModule.renderIngredientes();
      if (page === 'historial') {
  window.historialPrecios.renderPaginaHistorial();
}
      if (page === 'simulador') {
        window.simuladorModule.calcSim();
        window.simuladorModule.populateCmp();
      }
      if (page === 'rentabilidad') window.rentabilidadModule.renderRentabilidad();
      if (page === 'reportes') window.reportesModule.initReportes();
      if (page === 'costeo') window.costeoRealModule.initCosteo();
    }
  }

  // ══════════════════════════════════════════════
  // RESPONSIVE: ocultar/mostrar según tamaño
  // ══════════════════════════════════════════════
  function initResponsive() {
    function updateLayout() {
      var isMobile = window.innerWidth <= 768;
      var sidebar = document.getElementById('sidebar');
      var mobileNav = document.getElementById('mobile-nav');
      var main = document.getElementById('main-content');

      if (isMobile) {
        if (sidebar) sidebar.style.display = 'none';
        if (mobileNav) mobileNav.style.display = 'flex';
        if (main) main.style.marginLeft = '0';
      } else {
        if (sidebar) sidebar.style.display = 'flex';
        if (mobileNav) mobileNav.style.display = 'none';
        if (main) main.style.marginLeft = '224px';
      }
    }

    // Ejecutar al cargar y al redimensionar
    updateLayout();
    window.addEventListener('resize', updateLayout);
  }

  // ══════════════════════════════════════════════
  // NAVEGAR A COSTEO REAL CON PLATO ESPECÍFICO
  // ══════════════════════════════════════════════
  function goToCosteoConPlato(idx) {
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.remove('active');
    });
    
    var costeoPage = document.getElementById('page-costeo');
    if (costeoPage) costeoPage.classList.add('active');

    document.querySelectorAll('.sb .ni').forEach(function(n) {
      n.classList.remove('on');
    });
    var sidebarItem = document.querySelector('.sb .ni[data-page="costeo"]');
    if (sidebarItem) sidebarItem.classList.add('on');

    document.querySelectorAll('.mobile-nav-item').forEach(function(n) {
      n.classList.remove('active');
    });
    var mobileItem = document.querySelector('.mobile-nav-item[data-page="costeo"]');
    if (mobileItem) mobileItem.classList.add('active');

    window.costeoRealModule.initCosteo();

    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        var sel = document.getElementById('cr-plato-sel');
        if (sel && idx >= 0 && idx < state.recipes.length) {
          sel.value = idx;
          window.costeoRealModule.loadPlatoParaCosteo();
        }
      });
    });
  }

  // ══════════════════════════════════════════════
  // RENDERIZAR VISTAS ACTIVAS
  // ══════════════════════════════════════════════
  function renderAll()
   {
    window.dashboardModule.renderDashboard();
    var ap = document.querySelector('.page.active');
    if (!ap) return;
    var id = ap.id.replace('page-', '');
    if (id === 'recetas') {
      window.recetasModule.renderCatFilters();
      window.recetasModule.renderRecetas();
    }
    if (id === 'historial') window.historialPrecios.renderPaginaHistorial();
    if (id === 'ingredientes') window.ingredientesModule.renderIngredientes();
    if (id === 'simulador') window.simuladorModule.calcSim();
    if (id === 'rentabilidad') window.rentabilidadModule.renderRentabilidad();
    if (id === 'reportes') window.reportesModule.initReportes();
    if (id === 'costeo') window.costeoRealModule.initCosteo();
  }

  // ══════════════════════════════════════════════
  // INICIALIZACIÓN
  // ══════════════════════════════════════════════

    // ══════════════════════════════════════════════
  // NOTIFICACIONES TOAST MEJORADAS
  // ══════════════════════════════════════════════
  function mostrarNotificacion(mensaje, tipo) {
    var tipos = {
      success: { icono: '✅', color: 'var(--green2)', fondo: 'rgba(39,174,96,.15)', borde: 'rgba(39,174,96,.3)' },
      warning: { icono: '⚠️', color: 'var(--orange)', fondo: 'rgba(230,126,34,.15)', borde: 'rgba(230,126,34,.3)' },
      error:   { icono: '❌', color: 'var(--red2)', fondo: 'rgba(231,76,60,.15)', borde: 'rgba(231,76,60,.3)' },
      info:    { icono: 'ℹ️', color: 'var(--blue)', fondo: 'rgba(41,128,185,.15)', borde: 'rgba(41,128,185,.3)' }
    };
    
    var config = tipos[tipo] || tipos.info;
    
    var toast = document.createElement('div');
    toast.style.cssText = 
      'position:fixed;top:20px;right:20px;background:var(--card);border:1px solid ' + config.borde +
      ';border-left:4px solid ' + config.color +
      ';border-radius:8px;padding:14px 18px;color:var(--cream);font-size:13px;z-index:10001;max-width:380px;' +
      'box-shadow:0 8px 24px rgba(0,0,0,0.4);display:flex;align-items:flex-start;gap:10px;' +
      'animation:slideInRight 0.3s ease;';
    
    toast.innerHTML = 
      '<span style="font-size:18px;flex-shrink:0;">' + config.icono + '</span>' +
      '<span style="line-height:1.5;">' + mensaje + '</span>' +
      '<button onclick="this.parentElement.remove()" style="background:none;border:none;color:var(--mut);cursor:pointer;font-size:14px;flex-shrink:0;padding:0;">✕</button>';
    
    document.body.appendChild(toast);
    
    setTimeout(function() {
      if (toast.parentElement) {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(function() { toast.remove(); }, 300);
      }
    }, 5000);
    
    if (!document.getElementById('toast-animations')) {
      var style = document.createElement('style');
      style.id = 'toast-animations';
      style.textContent = 
        '@keyframes slideInRight{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}' +
        '@keyframes slideOutRight{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(100px)}}';
      document.head.appendChild(style);
    }
  }
  
  function init() {
    initResponsive();
    initNav();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    renderAll: renderAll,
    goToCosteoConPlato: goToCosteoConPlato
  };
})();