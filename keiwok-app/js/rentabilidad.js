// ════════════════════════════════════════════════
// RENTABILIDAD.JS — Vista de análisis de rentabilidad
// ════════════════════════════════════════════════

window.rentabilidadModule = (function() {
  const state = window.state;
  const calc = window.calculos;

  function renderRentabilidad() {
    const cs = calc.calcAll();
    const byMg = [...cs].sort((a, b) => b.mg - a.mg).slice(0, 10);
    const byFC = [...cs].sort((a, b) => b.fc - a.fc).slice(0, 10);

    const rk = (arr, vFn, cFn) => arr.map((c, i) => `<div class="rk-i">
      <div class="rk-n2${i === 0 ? ' g1' : i === 1 ? ' g2' : ''}">${i + 1}</div>
      <div class="rk-info"><div class="rk-nm">${c.nombre}</div><div class="rk-cat">${c.cat}</div></div>
      <div class="rk-val" style="color:${cFn(c)}">${vFn(c)}</div>
    </div>`).join('');

    document.getElementById('top-mg').innerHTML = rk(byMg, c => fmt(c.mg), () => 'var(--green2)');
    document.getElementById('top-fc').innerHTML = rk(byFC, c => (c.fc * 100).toFixed(1) + '%', c => c.fc > 0.45 ? 'var(--red2)' : c.fc > 0.35 ? 'var(--ember)' : 'var(--gold2)');
  }

  return { renderRentabilidad };
})();