// ════════════════════════════════════════════════
// REPORTES.JS — Generación de reportes PDF
// ════════════════════════════════════════════════

window.reportesModule = (function() {
  const state = window.state;
  const calc = window.calculos;

  let activeReport = 'fichas';

  function initReportes() {
    const sel = document.getElementById('rpt-cat');
    sel.innerHTML = '<option value="all">Todas las categorías</option>';
    cats().forEach(c => sel.innerHTML += `<option value="${c}">${c}</option>`);

    // Listeners específicos
    document.getElementById('rpt-cat').addEventListener('change', renderPreview);
    document.getElementById('rpt-sort').addEventListener('change', renderPreview);
    document.getElementById('rpt-show-costs').addEventListener('change', renderPreview);

    selectReport('fichas');
  }

  function selectReport(type) {
    activeReport = type;
    document.querySelectorAll('.rpt-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('rc-' + type).classList.add('selected');
    const titles = { fichas: 'Fichas Técnicas — Opciones', costos: 'Resumen de Costos — Opciones', menu: 'Carta para Cliente — Opciones' };
    document.getElementById('rpt-opt-title').textContent = titles[type];
    const costOpt = document.getElementById('rpt-extra-opt');
    if (type === 'fichas') costOpt.style.display = 'none';
    else costOpt.style.display = 'block';
    renderPreview();
  }

  function getFilteredRecipes() {
    const cat = document.getElementById('rpt-cat').value;
    const sort = document.getElementById('rpt-sort').value;
    let recs = calc.calcAll();
    if (cat !== 'all') recs = recs.filter(r => r.cat === cat);
    if (sort === 'nombre') recs.sort((a, b) => a.nombre.localeCompare(b.nombre));
    else if (sort === 'fc') recs.sort((a, b) => b.fc - a.fc);
    else if (sort === 'mg') recs.sort((a, b) => b.mg - a.mg);
    else recs.sort((a, b) => a.cat.localeCompare(b.cat) || a.nombre.localeCompare(b.nombre));
    return recs;
  }

  function renderPreview() {
    const recs = getFilteredRecipes();
    const prev = document.getElementById('rpt-preview');
    if (activeReport === 'fichas') prev.innerHTML = previewFichas(recs.slice(0, 3));
    else if (activeReport === 'costos') prev.innerHTML = previewCostos(recs.slice(0, 8));
    else prev.innerHTML = previewMenu(recs.slice(0, 8));
  }

  function previewFichas(recs) {
    // Vista previa simplificada de fichas
    return `<div style="color:var(--mut2);font-size:11px;">Vista previa de ${recs.length} ficha(s)</div>` +
      recs.map(c => `<div style="background:var(--card);padding:12px;margin:8px 0;border-radius:4px">
        <b style="color:var(--wht)">${c.nombre}</b> · ${c.cat} · Costo: ${fmt(c.tc)} · Venta: ${fmt(c.pv)}
      </div>`).join('');
  }

  function previewCostos(recs) {
    return `<div style="color:var(--mut2);font-size:11px;">Vista previa de ${recs.length} plato(s)</div>` +
      recs.map(c => `<div style="background:var(--card);padding:12px;margin:8px 0;border-radius:4px">
        <b style="color:var(--wht)">${c.nombre}</b> · FC: ${(c.fc*100).toFixed(1)}% · Margen: ${fmt(c.mg)}
      </div>`).join('');
  }

  function previewMenu(recs) {
    return `<div style="color:var(--mut2);font-size:11px;">Vista previa del menú (${recs.length} platos)</div>` +
      recs.map(c => `<div style="background:var(--card);padding:12px;margin:8px 0;border-radius:4px;display:flex;justify-content:space-between">
        <span style="color:var(--cream)">${c.nombre}</span>
        <span style="color:var(--gold2);font-weight:700">${fmt(c.pv)}</span>
      </div>`).join('');
  }

  function generateReport() {
    const recs = getFilteredRecipes();
    const showCosts = document.getElementById('rpt-show-costs').value === 'yes';
    let html = '';
    if (activeReport === 'fichas') html = buildPDFFichas(recs);
    else if (activeReport === 'costos') html = buildPDFCostos(recs);
    else html = buildPDFMenu(recs, showCosts);
    const win = window.open('', '_blank');
    win.document.write(html);
    win.document.close();
    setTimeout(() => win.print(), 600);
  }

  function pdfBase(title, body) {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
    <title>${title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
    <style>
      *{margin:0;padding:0;box-sizing:border-box;}
      body{font-family:'DM Sans',sans-serif;font-size:13px;color:#111;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
      @page{size:A4;margin:16mm 14mm;}
      @media print{.no-print{display:none!important;} .page-break{page-break-before:always;}}
      .page-break{page-break-before:always;}
    </style></head><body>${body}</body></html>`;
  }

  function buildPDFFichas(recs) {
    const now = new Date().toLocaleDateString('es-CL');
    let body = `<div style="text-align:center;padding:20px 0 24px;border-bottom:3px solid #111;margin-bottom:24px;">
      <div style="font-family:'Syne',sans-serif;font-size:28px;font-weight:800;letter-spacing:-1px;">KEIWOK</div>
      <div style="font-size:11px;color:#888;letter-spacing:3px;margin-top:4px;">FICHAS TÉCNICAS DE RECETAS</div>
      <div style="font-size:10px;color:#aaa;margin-top:6px;">Generado: ${now} · ${recs.length} platos</div>
    </div>`;

    recs.forEach(c => {
      const fcClr = c.fc <= 0.3 ? '#27ae60' : c.fc <= 0.4 ? '#c9973a' : c.fc <= 0.5 ? '#e67e22' : '#e74c3c';
      const ingRows = c.bd.map(i => `<tr>
        <td style="padding:4px 8px;font-size:11px;">${i.lbl}</td>
        <td style="padding:4px 8px;font-size:11px;text-align:center;">${i.qty} ${i.unit}</td>
        <td style="padding:4px 8px;font-size:11px;text-align:right;">${fmt(i.cost)}</td>
      </tr>`).join('');

      body += `<div style="border:1px solid #e0e0e0;border-radius:8px;padding:14px;margin-bottom:12px;break-inside:avoid;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div><b style="font-size:15px;">${c.nombre}</b><br><span style="font-size:10px;color:#888;">${c.cat} · ${c.por} porción</span></div>
          <div style="font-size:18px;font-weight:800;color:#c9973a;">${fmt(c.pv)}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;">${ingRows}</table>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:10px;background:#f5f5f5;padding:8px;border-radius:4px;">
          <div style="text-align:center;"><small>Costo</small><br><b>${fmt(c.tc)}</b></div>
          <div style="text-align:center;"><small>Food Cost</small><br><b style="color:${fcClr}">${(c.fc*100).toFixed(1)}%</b></div>
          <div style="text-align:center;"><small>Margen</small><br><b style="color:#27ae60">${fmt(c.mg)}</b></div>
        </div>
      </div>`;
    });
    return pdfBase('Fichas Técnicas · Keiwok', body);
  }

  function buildPDFCostos(recs) {
    const now = new Date().toLocaleDateString('es-CL');
    const rows = recs.map(c => {
      const fcClr = c.fc <= 0.3 ? '#27ae60' : c.fc <= 0.4 ? '#c9973a' : '#e74c3c';
      return `<tr>
        <td style="padding:6px 10px;">${c.nombre}</td>
        <td style="padding:6px 10px;">${c.cat}</td>
        <td style="padding:6px 10px;text-align:right;">${fmt(c.tc)}</td>
        <td style="padding:6px 10px;text-align:right;color:#c9973a;">${fmt(c.pv)}</td>
        <td style="padding:6px 10px;text-align:right;color:${fcClr};">${(c.fc*100).toFixed(1)}%</td>
        <td style="padding:6px 10px;text-align:right;color:#27ae60;">${fmt(c.mg)}</td>
      </tr>`;
    }).join('');

    return pdfBase('Resumen de Costos · Keiwok', `
      <h1 style="text-align:center;">KEIWOK · Resumen de Costos</h1>
      <p style="text-align:center;color:#888;">${now} · ${recs.length} platos</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        <thead><tr style="background:#1a1a1a;color:#e8c06a;">
          <th style="padding:8px;">Plato</th><th>Categoría</th><th>Costo</th><th>Venta</th><th>FC%</th><th>Margen</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`);
  }

  function buildPDFMenu(recs, showCosts) {
    const now = new Date().toLocaleDateString('es-CL');
    let body = `<div style="text-align:center;padding:20px 0;">
      <div style="font-family:'Syne',sans-serif;font-size:36px;font-weight:800;">KEIWOK</div>
      <div style="color:#c9973a;letter-spacing:4px;">CARTA</div>
    </div>`;

    const catsList = [...new Set(recs.map(r => r.cat))];
    catsList.forEach(cat => {
      const items = recs.filter(r => r.cat === cat);
      body += `<h3 style="background:#1a1a1a;color:#e8c06a;padding:6px 12px;margin:16px 0 8px;">${cat}</h3>`;
      items.forEach(c => {
        body += `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dotted #ddd;">
          <span>${c.nombre}</span>
          <span style="font-weight:700;color:#c9973a;">${fmt(c.pv)}</span>
        </div>`;
      });
    });
    body += `<p style="text-align:center;color:#bbb;margin-top:20px;font-size:10px;">CARTA ACTUALIZADA ${now}</p>`;
    return pdfBase('Carta · Keiwok', body);
  }

  return { initReportes, selectReport, generateReport, renderPreview };
})();