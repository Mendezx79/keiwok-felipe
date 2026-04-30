// ════════════════════════════════════════════════
// CALCULOS.JS — Funciones de cálculo de costos
// ════════════════════════════════════════════════

window.calculos = (function() {
  const state = window.state;

  // Calcular receta completa
  function calcR(r) {
    let ic = 0;
    const bd = (r.ings || []).map(({ id, qty, lbl }) => {
      const cpu = state.icp(id);
      const cost = cpu * qty;
      ic += cost;
      const ing = state.ingsMap.get(id);
      return { id, qty, lbl, cpu, cost, unit: ing ? ing.unitR : 'gr' };
    });
    const tc = (ic + (r.otros || 0)) / (r.por || 1);
    const fc = r.pv > 0 ? tc / r.pv : 0;
    return {
      ...r,
      bd,
      ic: ic / (r.por || 1),
      op: (r.otros || 0) / (r.por || 1),
      tc,
      fc,
      mg: r.pv - tc
    };
  }

  // Calcular todas las recetas con índice
  function calcAll() {
    return state.recipes.map((r, i) => ({ ...calcR(r), _idx: i }));
  }

  // Calcular food cost promedio
  function avgFC(recs) {
    if (!recs || recs.length === 0) return 0;
    return recs.reduce((a, c) => a + c.fc, 0) / recs.length;
  }

  // Calcular margen promedio
  function avgMg(recs) {
    if (!recs || recs.length === 0) return 0;
    return recs.reduce((a, c) => a + c.mg, 0) / recs.length;
  }

  // Encontrar mejor margen
  function bestMargin(recs) {
    if (!recs || recs.length === 0) return { mg: 0, nombre: '—' };
    return recs.reduce((a, c) => c.mg > a.mg ? c : a, recs[0]);
  }

  // Contar platos críticos (FC > 45%)
  function countCritical(recs) {
    return recs.filter(c => c.fc > 0.45).length;
  }

  return {
    calcR,
    calcAll,
    avgFC,
    avgMg,
    bestMargin,
    countCritical
  };
})();