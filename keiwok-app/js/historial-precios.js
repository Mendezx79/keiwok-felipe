// ════════════════════════════════════════════════
// HISTORIAL-PRECIOS.JS — Sistema de historial de precios
// ════════════════════════════════════════════════

window.historialPrecios = (function() {
  const state = window.state;
  
  // Cargar historial desde localStorage
  function loadHistorial() {
    const data = localStorage.getItem('kw3_historial_precios');
    return data ? JSON.parse(data) : [];
  }
  
  // Guardar historial en localStorage
  function saveHistorial(historial) {
    // Limitar a 500 registros para no sobrecargar
    if (historial.length > 500) {
      historial = historial.slice(-500);
    }
    localStorage.setItem('kw3_historial_precios', JSON.stringify(historial));
  }
  
  // Registrar un cambio de precio
  function registrarCambio(ingId, precioAnterior, precioNuevo, usuario) {
    const historial = loadHistorial();
    const ing = state.ingsMap.get(ingId);
    
    const cambio = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      ingId: ingId,
      ingNombre: ing ? ing.name : ingId,
      precioAnterior: precioAnterior,
      precioNuevo: precioNuevo,
      diferencia: precioNuevo - precioAnterior,
      porcentajeCambio: precioAnterior > 0 ? ((precioNuevo - precioAnterior) / precioAnterior * 100) : 0,
      usuario: usuario || 'Sistema',
      unit: ing ? ing.unit : ''
    };
    
    historial.push(cambio);
    saveHistorial(historial);
    
    return cambio;
  }
  
  // Obtener historial filtrado
  function getHistorial(filtros = {}) {
    let historial = loadHistorial();
    
    // Filtrar por ingrediente
    if (filtros.ingId) {
      historial = historial.filter(h => h.ingId === filtros.ingId);
    }
    
    // Filtrar por fecha desde
    if (filtros.fechaDesde) {
      historial = historial.filter(h => new Date(h.fecha) >= new Date(filtros.fechaDesde));
    }
    
    // Filtrar por fecha hasta
    if (filtros.fechaHasta) {
      historial = historial.filter(h => new Date(h.fecha) <= new Date(filtros.fechaHasta));
    }
    
    // Ordenar por fecha (más reciente primero)
    historial.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    
    return historial;
  }
  
  // Obtener estadísticas de un ingrediente
  function getEstadisticas(ingId) {
    const historial = getHistorial({ ingId });
    
    if (historial.length === 0) return null;
    
    const precios = historial.map(h => h.precioNuevo);
    precios.push(historial[0].precioAnterior); // Incluir precio original
    
    return {
      totalCambios: historial.length,
      precioMaximo: Math.max(...precios),
      precioMinimo: Math.min(...precios),
      precioPromedio: (precios.reduce((a, b) => a + b, 0) / precios.length),
      ultimoCambio: historial[0],
      primerCambio: historial[historial.length - 1],
      tendencia: precios[0] - precios[precios.length - 1]
    };
  }
  
  // Exportar a CSV
  function exportarCSV(filtros = {}) {
    const historial = getHistorial(filtros);
    
    let csv = 'Fecha,Ingrediente,Precio Anterior,Precio Nuevo,Diferencia,% Cambio,Usuario\n';
    
    historial.forEach(h => {
      csv += `"${new Date(h.fecha).toLocaleString('es-CL')}","${h.ingNombre}","${fmt(h.precioAnterior)}","${fmt(h.precioNuevo)}","${fmt(h.diferencia)}","${h.porcentajeCambio.toFixed(2)}%","${h.usuario}"\n`;
    });
    
    // Descargar archivo
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `historial-precios-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }
  
  // Renderizar vista de historial
  function renderHistorialView(containerId, filtros = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const historial = getHistorial(filtros);
    
    if (historial.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:40px;color:var(--mut);">
          <div style="font-size:48px;margin-bottom:16px;">📭</div>
          <div style="font-family:'DM Mono',monospace;font-size:12px;">Sin cambios registrados</div>
        </div>`;
      return;
    }
    
    let html = `
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:11px;">
          <thead>
            <tr style="background:var(--sur);">
              <th style="padding:8px 10px;text-align:left;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">FECHA</th>
              <th style="padding:8px 10px;text-align:left;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">INGREDIENTE</th>
              <th style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">ANTERIOR</th>
              <th style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">NUEVO</th>
              <th style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">CAMBIO</th>
              <th style="padding:8px 10px;text-align:center;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;">%</th>
            </tr>
          </thead>
          <tbody>`;
    
    historial.forEach((h, i) => {
      const isUp = h.diferencia > 0;
      const isDown = h.diferencia < 0;
      const cambioColor = isUp ? 'var(--red2)' : isDown ? 'var(--green2)' : 'var(--mut2)';
      const cambioIcono = isUp ? '↑' : isDown ? '↓' : '→';
      const fecha = new Date(h.fecha);
      const fechaStr = fecha.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
                       fecha.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
      
      html += `
        <tr style="${i % 2 ? 'background:rgba(255,255,255,.015)' : ''};border-bottom:1px solid var(--bdr);">
          <td style="padding:8px 10px;color:var(--mut2);white-space:nowrap;">${fechaStr}</td>
          <td style="padding:8px 10px;color:var(--cream);">${h.ingNombre}</td>
          <td style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;color:var(--mut2);">${fmt(h.precioAnterior)}</td>
          <td style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;color:var(--wht);font-weight:600;">${fmt(h.precioNuevo)}</td>
          <td style="padding:8px 10px;text-align:right;font-family:'DM Mono',monospace;color:${cambioColor};">
            ${cambioIcono} ${fmt(Math.abs(h.diferencia))}
          </td>
          <td style="padding:8px 10px;text-align:center;font-family:'DM Mono',monospace;color:${cambioColor};">
            ${isUp ? '+' : ''}${h.porcentajeCambio.toFixed(1)}%
          </td>
        </tr>`;
    });
    
    html += `</tbody></table></div>`;
    
    container.innerHTML = html;
  }
  
  // Renderizar página completa de historial
  function renderPaginaHistorial() {
    const container = document.getElementById('historial-content');
    if (!container) return;
    
    // Selector de ingrediente
    const ingredientesOptions = state.ings.map(i => 
      `<option value="${i.id}">${i.name}</option>`
    ).join('');
    
    container.innerHTML = `
      <div class="historial-page">
        <!-- Filtros -->
        <div class="historial-filters">
          <div class="historial-filter-group">
            <label class="ef-label">Ingrediente</label>
            <select class="fi" id="hist-filter-ing" onchange="window.historialPrecios.aplicarFiltros()">
              <option value="">Todos los ingredientes</option>
              ${ingredientesOptions}
            </select>
          </div>
          <div class="historial-filter-group">
            <label class="ef-label">Desde</label>
            <input type="date" class="fi" id="hist-filter-desde" onchange="window.historialPrecios.aplicarFiltros()">
          </div>
          <div class="historial-filter-group">
            <label class="ef-label">Hasta</label>
            <input type="date" class="fi" id="hist-filter-hasta" onchange="window.historialPrecios.aplicarFiltros()">
          </div>
          <div class="historial-filter-group" style="display:flex;align-items:flex-end;">
            <button class="btn" onclick="window.historialPrecios.exportarCSV()" style="padding:9px 16px;">
              📥 Exportar CSV
            </button>
          </div>
        </div>
        
        <!-- Estadísticas -->
        <div class="historial-stats" id="historial-stats"></div>
        
        <!-- Tabla de historial -->
        <div class="tw" style="margin-top:16px;">
          <div class="tw-hd">
            <div class="tw-title">Registro de Cambios</div>
            <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--mut);" id="hist-count"></div>
          </div>
          <div style="padding:12px;" id="historial-table"></div>
        </div>
      </div>`;
    
    aplicarFiltros();
  }
  
  // Aplicar filtros y actualizar vista
  function aplicarFiltros() {
    const ingId = document.getElementById('hist-filter-ing')?.value || '';
    const desde = document.getElementById('hist-filter-desde')?.value || '';
    const hasta = document.getElementById('hist-filter-hasta')?.value || '';
    
    const filtros = {};
    if (ingId) filtros.ingId = ingId;
    if (desde) filtros.fechaDesde = desde;
    if (hasta) filtros.fechaHasta = hasta + 'T23:59:59';
    
    // Renderizar tabla
    renderHistorialView('historial-table', filtros);
    
    // Actualizar contador
    const historial = getHistorial(filtros);
    const countEl = document.getElementById('hist-count');
    if (countEl) countEl.textContent = `${historial.length} cambios`;
    
    // Renderizar estadísticas si hay filtro por ingrediente
    if (ingId) {
      renderEstadisticas(ingId);
    } else {
      const statsEl = document.getElementById('historial-stats');
      if (statsEl) statsEl.innerHTML = '';
    }
  }
  
  // Renderizar estadísticas de un ingrediente
  function renderEstadisticas(ingId) {
    const statsEl = document.getElementById('historial-stats');
    if (!statsEl) return;
    
    const stats = getEstadisticas(ingId);
    if (!stats) {
      statsEl.innerHTML = '';
      return;
    }
    
    const tendenciaIcono = stats.tendencia > 0 ? '📈' : stats.tendencia < 0 ? '📉' : '➡️';
    const tendenciaColor = stats.tendencia > 0 ? 'var(--red2)' : stats.tendencia < 0 ? 'var(--green2)' : 'var(--mut2)';
    
    statsEl.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;">
        <div class="compact-kpi">
          <div class="compact-kpi-value" style="font-size:20px;">${fmt(stats.precioMaximo)}</div>
          <div class="compact-kpi-label">Precio máximo</div>
        </div>
        <div class="compact-kpi">
          <div class="compact-kpi-value" style="font-size:20px;">${fmt(stats.precioMinimo)}</div>
          <div class="compact-kpi-label">Precio mínimo</div>
        </div>
        <div class="compact-kpi">
          <div class="compact-kpi-value" style="font-size:20px;">${fmt(stats.precioPromedio)}</div>
          <div class="compact-kpi-label">Promedio</div>
        </div>
        <div class="compact-kpi">
          <div class="compact-kpi-value" style="font-size:20px;color:${tendenciaColor};">${tendenciaIcono} ${fmt(Math.abs(stats.tendencia))}</div>
          <div class="compact-kpi-label">Tendencia</div>
        </div>
        <div class="compact-kpi">
          <div class="compact-kpi-value" style="font-size:14px;">${stats.totalCambios}</div>
          <div class="compact-kpi-label">Total cambios</div>
        </div>
      </div>`;
  }
  
  return {
    loadHistorial,
    saveHistorial,
    registrarCambio,
    getHistorial,
    getEstadisticas,
    exportarCSV,
    renderHistorialView,
    renderPaginaHistorial,
    aplicarFiltros
  };
})();