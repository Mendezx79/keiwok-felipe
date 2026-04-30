// ════════════════════════════════════════════════
// ONBOARDING.JS — Tutorial interactivo paso a paso
// ════════════════════════════════════════════════

window.onboarding = (function() {
  
  // Configuración de los pasos del tour
  const pasos = [
    {
      target: '.kpi-grid',
      title: '📊 Dashboard de Costos',
      descripcion: 'Aquí ves el resumen general de tu restaurante: total de platos, food cost promedio, mejor margen y platos que necesitan atención.',
      posicion: 'bottom',
      pagina: 'dashboard'
    },
    {
      target: '.ni[data-page="recetas"]',
      title: '📋 Fichas de Recetas',
      descripcion: 'Gestiona todas tus recetas con ingredientes, gramajes y costos. Puedes expandir cada plato para ver el detalle completo y editarlo.',
      posicion: 'right',
      pagina: 'dashboard'
    },
    {
      target: '.ni[data-page="ingredientes"]',
      title: '🥬 Ingredientes y Precios',
      descripcion: 'Actualiza los precios de tus ingredientes y todo se recalcula automáticamente. Los cambios quedan guardados en tu navegador.',
      posicion: 'right',
      pagina: 'dashboard'
    },
    {
      target: '.ni[data-page="simulador"]',
      title: '🧮 Simulador de Precios',
      descripcion: '¿Vas a crear un plato nuevo? Usa el simulador para calcular el precio ideal basado en tus costos y el food cost objetivo.',
      posicion: 'right',
      pagina: 'dashboard'
    },
    {
      target: '.tb',
      title: '🔍 Búsqueda y Filtros',
      descripcion: 'En la sección de Recetas puedes buscar por nombre, filtrar por categoría y crear nuevos platos con el botón "+ Nuevo plato".',
      posicion: 'bottom',
      pagina: 'recetas'
    },
    {
      target: '.asistente-btn',
      title: '🤖 Asistente Virtual',
      descripcion: '¿Tienes dudas? Haz clic en alya para recibir ayuda, análisis de costos y recomendaciones personalizadas. ¡Prueba escribir "/ayuda"!',
      posicion: 'top',
      pagina: 'dashboard'
    }
  ];
  
  let pasoActual = 0;
  let tourActivo = false;
  
  // Inicializar
  function init() {
    crearElementosTour();
    
    // Mostrar automáticamente si es primera visita
    if (!localStorage.getItem('kw3_onboarding_done')) {
      setTimeout(() => iniciarTour(), 1500);
    }
    
    // Botón de repetir tour (se agrega después)
    agregarBotonRepetir();
  }
  
  // Crear elementos del DOM para el tour
  function crearElementosTour() {
    // Overlay
    const overlay = document.createElement('div');
    overlay.id = 'tour-overlay';
    overlay.className = 'tour-overlay';
    overlay.onclick = saltarTour;
    document.body.appendChild(overlay);
    
    // Spotlight
    const spotlight = document.createElement('div');
    spotlight.id = 'tour-spotlight';
    spotlight.className = 'tour-spotlight';
    document.body.appendChild(spotlight);
    
    // Tooltip
    const tooltip = document.createElement('div');
    tooltip.id = 'tour-tooltip';
    tooltip.className = 'tour-tooltip';
    tooltip.innerHTML = `
      <div class="tour-step-indicator" id="tour-step-indicator"></div>
      <h3 class="tour-title" id="tour-title"></h3>
      <p class="tour-desc" id="tour-desc"></p>
      <div class="tour-actions">
        <button class="tour-btn tour-btn-skip" onclick="window.onboarding.saltarTour()">Saltar tour</button>
        <div class="tour-nav">
          <button class="tour-btn tour-btn-prev" id="tour-btn-prev" onclick="window.onboarding.pasoAnterior()">← Anterior</button>
          <button class="tour-btn tour-btn-next" id="tour-btn-next" onclick="window.onboarding.pasoSiguiente()">Siguiente →</button>
        </div>
      </div>
      <div class="tour-dots" id="tour-dots"></div>
    `;
    document.body.appendChild(tooltip);
    
    // Estilos del tooltip (dinámicos para mayor control)
    const style = document.createElement('style');
    style.textContent = `
      .tour-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        z-index: 9998;
        display: none;
        transition: opacity 0.3s ease;
      }
      
      .tour-overlay.active {
        display: block;
      }
      
      .tour-spotlight {
        position: fixed;
        z-index: 9999;
        border-radius: 8px;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.7), 0 0 20px rgba(201, 151, 58, 0.5);
        pointer-events: none;
        display: none;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .tour-spotlight.active {
        display: block;
      }
      
      .tour-tooltip {
        position: fixed;
        z-index: 10000;
        background: var(--card);
        border: 1px solid var(--gold);
        border-radius: 12px;
        padding: 24px;
        max-width: 380px;
        width: calc(100vw - 40px);
        display: none;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        animation: tourFadeIn 0.3s ease;
      }
      
      .tour-tooltip.active {
        display: block;
      }
      
      @keyframes tourFadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .tour-step-indicator {
        font-family: 'DM Mono', monospace;
        font-size: 10px;
        color: var(--gold);
        letter-spacing: 3px;
        text-transform: uppercase;
        margin-bottom: 12px;
      }
      
      .tour-title {
        font-family: 'Syne', sans-serif;
        font-size: 18px;
        font-weight: 700;
        color: var(--wht);
        margin-bottom: 10px;
      }
      
      .tour-desc {
        font-size: 13px;
        color: var(--mut2);
        line-height: 1.7;
        margin-bottom: 20px;
      }
      
      .tour-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      
      .tour-nav {
        display: flex;
        gap: 8px;
      }
      
      .tour-btn {
        padding: 8px 16px;
        border-radius: 20px;
        font-family: 'DM Sans', sans-serif;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        border: 1px solid transparent;
      }
      
      .tour-btn-skip {
        background: none;
        color: var(--mut);
        border-color: var(--bdr);
      }
      
      .tour-btn-skip:hover {
        color: var(--cream);
        border-color: var(--bdr2);
      }
      
      .tour-btn-prev {
        background: none;
        color: var(--mut2);
        border-color: var(--bdr);
      }
      
      .tour-btn-prev:hover {
        color: var(--cream);
        border-color: var(--bdr2);
      }
      
      .tour-btn-next {
        background: var(--gold);
        color: #000;
        font-weight: 600;
        border-color: var(--gold);
      }
      
      .tour-btn-next:hover {
        background: var(--gold2);
        transform: translateX(2px);
      }
      
      .tour-dots {
        display: flex;
        justify-content: center;
        gap: 6px;
        margin-top: 16px;
      }
      
      .tour-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--bdr2);
        transition: all 0.3s ease;
      }
      
      .tour-dot.active {
        background: var(--gold);
        width: 24px;
        border-radius: 4px;
      }
      
      @media (max-width: 768px) {
        .tour-tooltip {
          max-width: calc(100vw - 32px);
          bottom: 20px !important;
          top: auto !important;
          left: 16px !important;
          right: 16px !important;
          padding: 18px;
        }
        
        .tour-title {
          font-size: 16px;
        }
        
        .tour-desc {
          font-size: 12px;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Iniciar el tour
  function iniciarTour() {
    pasoActual = 0;
    tourActivo = true;
    document.getElementById('tour-overlay').classList.add('active');
    mostrarPaso(0);
  }
  
  // Mostrar un paso específico
  function mostrarPaso(index) {
    if (index < 0 || index >= pasos.length) {
      finalizarTour();
      return;
    }
    
    pasoActual = index;
    const paso = pasos[index];
    
    // Navegar a la página correcta si es necesario
    if (paso.pagina && window.app) {
      const paginaActual = document.querySelector('.page.active')?.id.replace('page-', '');
      if (paginaActual !== paso.pagina) {
        // Simular clic en el item de navegación
        const navItem = document.querySelector(`.ni[data-page="${paso.pagina}"]`) || 
                        document.querySelector(`.mobile-nav-item[data-page="${paso.pagina}"]`);
        if (navItem) navItem.click();
        
        // Esperar a que la página se cargue
        setTimeout(() => posicionarTooltip(paso), 400);
        return;
      }
    }
    
    posicionarTooltip(paso);
  }
  
  // Posicionar spotlight y tooltip
  function posicionarTooltip(paso) {
    const target = document.querySelector(paso.target);
    const spotlight = document.getElementById('tour-spotlight');
    const tooltip = document.getElementById('tour-tooltip');
    
    if (!target) {
      pasoSiguiente();
      return;
    }
    
    // Hacer scroll hasta el elemento
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      const rect = target.getBoundingClientRect();
      const padding = 8;
      
      // Posicionar spotlight
      spotlight.style.top = (rect.top - padding) + 'px';
      spotlight.style.left = (rect.left - padding) + 'px';
      spotlight.style.width = (rect.width + padding * 2) + 'px';
      spotlight.style.height = (rect.height + padding * 2) + 'px';
      spotlight.classList.add('active');
      
      // Posicionar tooltip
      let top, left;
      const tooltipWidth = Math.min(380, window.innerWidth - 40);
      
      switch(paso.posicion) {
        case 'right':
          top = rect.top + rect.height / 2 - 150;
          left = rect.right + 20;
          if (left + tooltipWidth > window.innerWidth) {
            left = rect.left - tooltipWidth - 20;
          }
          break;
        case 'left':
          top = rect.top + rect.height / 2 - 150;
          left = rect.left - tooltipWidth - 20;
          if (left < 10) {
            left = rect.right + 20;
          }
          break;
        case 'top':
          top = rect.top - 350;
          left = rect.left + rect.width / 2 - tooltipWidth / 2;
          if (top < 10) top = rect.bottom + 20;
          break;
        case 'bottom':
        default:
          top = rect.bottom + 20;
          left = rect.left + rect.width / 2 - tooltipWidth / 2;
          if (top + 300 > window.innerHeight) top = rect.top - 350;
          break;
      }
      
      // Ajustar límites
      left = Math.max(10, Math.min(left, window.innerWidth - tooltipWidth - 10));
      top = Math.max(10, Math.min(top, window.innerHeight - 400));
      
      tooltip.style.top = top + 'px';
      tooltip.style.left = left + 'px';
      tooltip.classList.add('active');
      
      // Actualizar contenido
      document.getElementById('tour-step-indicator').textContent = `Paso ${pasoActual + 1} de ${pasos.length}`;
      document.getElementById('tour-title').textContent = paso.title;
      document.getElementById('tour-desc').textContent = paso.descripcion;
      
      // Actualizar botones
      const btnPrev = document.getElementById('tour-btn-prev');
      const btnNext = document.getElementById('tour-btn-next');
      
      btnPrev.style.display = pasoActual === 0 ? 'none' : 'inline-block';
      btnNext.textContent = pasoActual === pasos.length - 1 ? '✓ Finalizar' : 'Siguiente →';
      
      // Actualizar dots
      const dotsContainer = document.getElementById('tour-dots');
      dotsContainer.innerHTML = pasos.map((_, i) => 
        `<div class="tour-dot ${i === pasoActual ? 'active' : ''}"></div>`
      ).join('');
      
    }, 300);
  }
  
  // Paso siguiente
  function pasoSiguiente() {
    if (pasoActual < pasos.length - 1) {
      mostrarPaso(pasoActual + 1);
    } else {
      finalizarTour();
    }
  }
  
  // Paso anterior
  function pasoAnterior() {
    if (pasoActual > 0) {
      mostrarPaso(pasoActual - 1);
    }
  }
  
  // Saltar tour
  function saltarTour() {
    finalizarTour();
  }
  
  // Finalizar tour
  function finalizarTour() {
    tourActivo = false;
    pasoActual = 0;
    
    document.getElementById('tour-overlay').classList.remove('active');
    document.getElementById('tour-spotlight').classList.remove('active');
    document.getElementById('tour-tooltip').classList.remove('active');
    
    // Marcar como completado
    localStorage.setItem('kw3_onboarding_done', 'true');
    
    // Mostrar mensaje de despedida
    if (window.app && window.app.mostrarNotificacion) {
      window.app.mostrarNotificacion('🎉 ¡Tour completado! Ya conocés las funciones principales de Keiwok.', 'success');
    }
    
    // Volver al dashboard
    const navItem = document.querySelector('.ni[data-page="dashboard"]') || 
                    document.querySelector('.mobile-nav-item[data-page="dashboard"]');
    if (navItem) navItem.click();
  }
  
  // Agregar botón de repetir tour en el sidebar
  function agregarBotonRepetir() {
    setTimeout(() => {
      const sidebarBottom = document.querySelector('.sb-bot');
      if (!sidebarBottom) return;
      
      const btnContainer = document.createElement('div');
      btnContainer.style.cssText = 'padding:8px 14px;text-align:center;';
      btnContainer.innerHTML = `
        <button onclick="window.onboarding.reiniciarTour()" 
                style="background:none;border:1px solid var(--bdr);border-radius:16px;padding:6px 12px;
                       color:var(--mut);cursor:pointer;font-family:'DM Mono',monospace;font-size:9px;
                       letter-spacing:2px;transition:all .2s;"
                onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold)'"
                onmouseout="this.style.borderColor='var(--bdr)';this.style.color='var(--mut)'"
                title="Repetir tour guiado">
          🧭 TOUR GUIADO
        </button>
      `;
      sidebarBottom.parentNode.insertBefore(btnContainer, sidebarBottom);
    }, 1000);
  }
  
  // Reiniciar tour
  function reiniciarTour() {
    localStorage.removeItem('kw3_onboarding_done');
    iniciarTour();
  }
  
  return {
    init,
    iniciarTour,
    pasoSiguiente,
    pasoAnterior,
    saltarTour,
    reiniciarTour
  };
  
})();

// Auto-inicializar
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => window.onboarding.init(), 800);
});