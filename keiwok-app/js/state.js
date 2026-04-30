// ════════════════════════════════════════════════
// STATE.JS — Manejo de estado global y persistencia
// ════════════════════════════════════════════════

window.state = (function() {
  // Estado privado
  let _ings = [];
  let _recipes = [];
  let _ingsMap = new Map();
  let _af = 'all'; // categoría activa en filtro
  let _expandedCats = {};
  let _expandedRows = {};

  // Cargar ingredientes desde localStorage o defaults
  function loadIngs() {
    const s = localStorage.getItem('kw3_ings');
    if (s) {
      const sv = JSON.parse(s);
      _ings = window.data.ING_DEF.map(d => {
        const f = sv.find(x => x.id === d.id);
        return f ? { ...d, price: f.price } : { ...d };
      });
    } else {
      _ings = window.data.ING_DEF.map(d => ({ ...d }));
    }
    rebuildIngsMap();
    return _ings;
  }

  // Cargar recetas desde localStorage o defaults
  function loadRecipes() {
    const ver = localStorage.getItem('kw3_ver');
    if (ver !== '5') {
      localStorage.removeItem('kw3_recs');
      localStorage.setItem('kw3_ver', '5');
    }
    const s = localStorage.getItem('kw3_recs');
    if (s) {
      _recipes = JSON.parse(s);
    } else {
      _recipes = window.data.REC_DEF.map(r => ({
        nombre: r[0],
        cat: r[1],
        por: r[2],
        ings: r[3].map(([id, qty, lbl]) => ({ id, qty, lbl })),
        otros: r[4],
        pv: r[5]
      }));
    }
    return _recipes;
  }

  // Reconstruir Map de ingredientes para búsqueda O(1)
  function rebuildIngsMap() {
    _ingsMap = new Map(_ings.map(i => [i.id, i]));
  }

  // Obtener precio por unidad de un ingrediente
  function icp(id) {
    const i = _ingsMap.get(id);
    return i ? i.price / i.factor : 0;
  }

  // Guardar todo en localStorage
  function saveAll(msg = '✓ Guardado') {
    localStorage.setItem('kw3_ings', JSON.stringify(_ings.map(i => ({ id: i.id, price: i.price }))));
    localStorage.setItem('kw3_recs', JSON.stringify(_recipes));
    showSaveBanner(msg);
    // Notificar a los módulos que los datos cambiaron
    if (window.app && window.app.renderAll) {
      window.app.renderAll();
    }
  }

  // Actualizar precio de un ingrediente
function updateIng(id, v) {
  const i = _ings.find(x => x.id === id);
  if (i) {
    const precioAnterior = i.price;
    const precioNuevo = parseFloat(v) || 0;
    
    // Solo registrar si el precio cambió
    if (precioAnterior !== precioNuevo) {
      i.price = precioNuevo;
      rebuildIngsMap();
      
      // Registrar en historial
      if (window.historialPrecios) {
        const session = window.auth ? window.auth.getCurrentUser() : null;
        const usuario = session ? session.name || session.username : 'Sistema';
        window.historialPrecios.registrarCambio(id, precioAnterior, precioNuevo, usuario);
      }
      
      saveAll('✓ Precio actualizado');
    }
  }
}

  // Inicializar
  loadIngs();
  loadRecipes();

  // API pública
  return {
    get ings() { return _ings; },
    get recipes() { return _recipes; },
    set recipes(v) { _recipes = v; },
    get ingsMap() { return _ingsMap; },
    get af() { return _af; },
    set af(v) { _af = v; },
    get expandedCats() { return _expandedCats; },
    get expandedRows() { return _expandedRows; },
    icp,
    rebuildIngsMap,
    saveAll,
    updateIng,
    loadIngs,
    loadRecipes
  };
})();