// ════════════════════════════════════════════════
// DASHBOARD.JS — Vista principal del Dashboard
// ════════════════════════════════════════════════

window.dashboardModule = (function() {
  const state = window.state;
  const calc = window.calculos;

  function renderDashboard() {
    const cs = calc.calcAll();
    const afc = calc.avgFC(cs);
    const bm = calc.bestMargin(cs);
    const cr = calc.countCritical(cs);

    document.getElementById('kpi-t').textContent = cs.length;
    document.getElementById('kpi-fc').textContent = (afc * 100).toFixed(1) + '%';
    document.getElementById('kpi-bm').textContent = fmt(bm.mg);
    document.getElementById('kpi-bn').textContent = bm.nombre;
    document.getElementById('kpi-cr').textContent = cr;
    document.getElementById('fc-sb').textContent = (afc * 100).toFixed(1) + '%';

    // Tabla de resumen por categoría
    const th = document.getElementById('dash-th');
    th.innerHTML = ['Categoría', 'Platos', 'Costo prom.', 'Precio prom.', 'Margen prom.', 'Food Cost %', 'Estado']
      .map(h => `<th style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2px;color:var(--mut);text-transform:uppercase;padding:9px 14px;text-align:left;background:var(--sur);border-bottom:1px solid var(--bdr)">${h}</th>`)
      .join('');

    const tb = document.getElementById('dash-tb');
    tb.innerHTML = '';
    cats().forEach((cat, i) => {
      const rws = cs.filter(c => c.cat === cat);
      if (!rws.length) return;
      const aFC = calc.avgFC(rws);
      const aMg = calc.avgMg(rws);
      const aC = rws.reduce((a, c) => a + c.tc, 0) / rws.length;
      const aP = rws.reduce((a, c) => a + c.pv, 0) / rws.length;
      tb.innerHTML += `<tr style="${i % 2 ? 'background:rgba(255,255,255,.018)' : ''}">
        <td style="padding:9px 14px;font-weight:500;color:var(--wht);font-size:13px">${cat}</td>
        <td style="padding:9px 14px;text-align:center;font-family:'DM Mono',monospace;font-size:12px">${rws.length}</td>
        <td style="padding:9px 14px;font-family:'DM Mono',monospace;font-size:12px">${fmt(aC)}</td>
        <td style="padding:9px 14px;font-family:'DM Mono',monospace;font-size:12px;color:var(--gold2)">${fmt(aP)}</td>
        <td style="padding:9px 14px;font-family:'DM Mono',monospace;font-size:12px;color:var(--green2)">${fmt(aMg)}</td>
        <td style="padding:9px 14px">${fcBar(aFC)}</td>
        <td style="padding:9px 14px;text-align:center">${bdg(aFC)}</td>
      </tr>`;
    });
  }

  return { renderDashboard };
})();