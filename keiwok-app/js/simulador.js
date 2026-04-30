// ════════════════════════════════════════════════
// SIMULADOR.JS — Vista del simulador de precios
// ════════════════════════════════════════════════

window.simuladorModule = (function() {
  const state = window.state;
  const calc = window.calculos;

  function calcSim() {
    const ing = parseFloat(document.getElementById('s-ing').value) || 0;
    const otros = parseFloat(document.getElementById('s-otros').value) || 0;
    const mo = parseFloat(document.getElementById('s-mo').value) || 0;
    const porc = Math.max(1, parseFloat(document.getElementById('s-porc').value) || 1);
    const fco = (parseFloat(document.getElementById('s-fc').value) || 32) / 100;
    const v = parseFloat(document.getElementById('sr-v').value) || 50;
    const c = (ing + otros + mo) / porc;
    const min = fco > 0 ? c / fco : 0;
    const rec = min * 1.1;
    const prm = min * 1.25;
    const mg = rec - c;
    const fcr = rec > 0 ? c / rec : 0;

    document.getElementById('sr-c').textContent = fmt(c);
    document.getElementById('sr-min').textContent = fmt(min);
    document.getElementById('sr-rec').textContent = fmt(rec);
    document.getElementById('sr-prm').textContent = fmt(prm);
    document.getElementById('sr-mg').textContent = fmt(mg);
    document.getElementById('sr-fcr').textContent = (fcr * 100).toFixed(1) + '%';
    document.getElementById('sr-renta').textContent = fmt(mg * v);
  }

  function populateCmp() {
    const s = document.getElementById('s-cmp');
    s.innerHTML = '<option value="">Selecciona...</option>';
    state.recipes.forEach((r, i) => {
      s.innerHTML += `<option value="${i}">${r.nombre}</option>`;
    });
  }

  function cmpR() {
    const v = document.getElementById('s-cmp').value;
    const res = document.getElementById('s-cmp-r');
    if (v === '') { res.innerHTML = ''; return; }
    const c = calc.calcR(state.recipes[parseInt(v)]);
    res.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:10px">
      <div style="background:var(--card2);border-radius:4px;padding:9px;text-align:center">
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px;margin-bottom:3px">PRECIO</div>
        <div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--gold2)">${fmt(c.pv)}</div>
      </div>
      <div style="background:var(--card2);border-radius:4px;padding:9px;text-align:center">
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px;margin-bottom:3px">FOOD COST</div>
        <div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:${c.fc <= .35 ? 'var(--green2)' : 'var(--ember)'}">${(c.fc * 100).toFixed(1)}%</div>
      </div>
      <div style="background:var(--card2);border-radius:4px;padding:9px;text-align:center">
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px;margin-bottom:3px">MARGEN</div>
        <div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--green2)">${fmt(c.mg)}</div>
      </div>
    </div>`;
  }

  return { calcSim, populateCmp, cmpR };
})();