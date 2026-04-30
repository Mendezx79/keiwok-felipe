// ════════════════════════════════════════════════
// COSTEO-REAL.JS — Vista de costeo real completo
// ════════════════════════════════════════════════

window.costeoRealModule = (function() {
  const state = window.state;
  const calc = window.calculos;
  const en = window.equiposNegocio;

  function initCosteo() {
    const sel = document.getElementById('cr-plato-sel');
    sel.innerHTML = '<option value="">— Nuevo plato / ingresar manual —</option>';
    state.recipes.forEach((r, i) => sel.innerHTML += `<option value="${i}">${r.nombre} (${r.cat})</option>`);
    renderEquiposGrid();
    renderNegocioForm();
    renderEquiposSel();
    calcCosteoReal();
  }

  function switchCTab(tab) {
    ['calc', 'equipos', 'negocio'].forEach(t => {
      document.getElementById(`ctab-${t}`).classList.toggle('on', t === tab);
      document.getElementById(`ctab-${t}-content`).style.display = t === tab ? 'block' : 'none';
    });
  }

  function renderEquiposGrid() {
    const g = document.getElementById('equipos-grid');
    g.innerHTML = '';
    en.equipos.forEach((eq, i) => {
      const typeLabel = eq.tipo === 'activo' ? 'ACTIVO' : eq.tipo === 'pasivo' ? 'PASIVO 24/7' : 'GAS';
      const typeCls = eq.tipo === 'activo' ? 'eq-activo' : eq.tipo === 'pasivo' ? 'eq-pasivo' : 'eq-gas';
      const costo_hora = eq.tipo === 'activo' || eq.tipo === 'pasivo'
        ? fmt((eq.potencia / 1000) * en.negocio.precio_kwh)
        : fmt((eq.consumo_hora || 0) * en.negocio.precio_gas_m3);

      g.innerHTML += `<div class="eq-card">
        <div class="eq-hd">
          <div><div class="eq-nm">${eq.nombre}</div><div style="font-size:10px;color:var(--mut);">${eq.nota || ''}</div></div>
          <span class="eq-type-badge ${typeCls}">${typeLabel}</span>
        </div>
        <div class="eq-row"><span>Costo/hora</span><span class="eq-val" style="color:var(--gold2)">${costo_hora}</span></div>
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--bdr);text-align:right;">
          <button class="btn-icon" onclick="window.equiposNegocio.deleteEquipo(${i});window.costeoRealModule.renderEquiposGrid();window.costeoRealModule.renderEquiposSel();window.costeoRealModule.calcCosteoReal()">🗑</button>
        </div>
      </div>`;
    });
  }

  function renderNegocioForm() {
    const fijosDiv = document.getElementById('negocio-fijos');
    const opDiv = document.getElementById('negocio-operacion');
    if (!fijosDiv) return;

    const fijos = [
      ['arriendo', 'Arriendo / alquiler mensual $'],
      ['luz_agua', 'Luz + agua mensual $'],
      ['gas_calefon', 'Gas calefón / caldera mensual $'],
      ['internet_pos', 'Internet + sistema POS mensual $'],
      ['seguros', 'Seguros (incendio, robo, etc.) $'],
      ['contabilidad', 'Contador / contabilidad $'],
      ['marketing', 'Marketing / redes sociales $'],
      ['otros_fijos', 'Otros gastos fijos $'],
    ];
    fijosDiv.innerHTML = fijos.map(([k, l]) => `
      <div class="neg-row">
        <span class="neg-label">${l}</span>
        <input class="neg-inp" type="number" value="${en.negocio[k]}" onchange="window.equiposNegocio.negocio['${k}']=+this.value;window.equiposNegocio.saveNegocio();window.costeoRealModule.calcCosteoReal()">
      </div>`).join('');

    const ops = [
      ['platos_mes', 'Platos producidos por mes', ''],
      ['precio_kwh', 'Precio kWh electricidad $', '(CLP — ver boleta)'],
      ['precio_gas_m3', 'Precio m³ gas natural $', '(CLP — ver boleta)'],
    ];
    opDiv.innerHTML = ops.map(([k, l, note]) => `
      <div class="neg-row">
        <div><span class="neg-label">${l}</span>${note ? `<div style="font-size:10px;color:var(--mut);">${note}</div>` : ''}</div>
        <input class="neg-inp" type="number" value="${en.negocio[k]}" onchange="window.equiposNegocio.negocio['${k}']=+this.value;window.equiposNegocio.saveNegocio();window.costeoRealModule.calcCosteoReal()">
      </div>`).join('');

    renderNegocioSummary();
  }

  function renderNegocioSummary() {
    const totalOH = ['arriendo', 'luz_agua', 'gas_calefon', 'internet_pos', 'seguros', 'contabilidad', 'marketing', 'otros_fijos']
      .reduce((a, k) => a + (en.negocio[k] || 0), 0);
    const el1 = document.getElementById('neg-oh-total');
    const el2 = document.getElementById('neg-platos');
    const el3 = document.getElementById('neg-oh-plato');
    if (el1) el1.textContent = fmt(totalOH);
    if (el2) el2.textContent = en.negocio.platos_mes;
    if (el3) el3.textContent = fmt(totalOH / en.negocio.platos_mes);
  }

  function renderEquiposSel() {
    const wrap = document.getElementById('cr-equipos-sel');
    if (!wrap) return;
    wrap.innerHTML = '';
    en.equipos.filter(e => e.tipo !== 'pasivo').forEach((eq) => {
      const idx = en.equipos.indexOf(eq);
      const isGas = eq.tipo === 'gas';
      const inputLabel = isGas ? 'min · gas' : 'min · elec';
      wrap.innerHTML += `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--bdr);font-size:12px;">
        <input type="checkbox" id="eq_chk_${idx}" style="accent-color:var(--gold);" onchange="window.costeoRealModule.calcCosteoReal()">
        <label for="eq_chk_${idx}" style="flex:1;color:var(--cream);cursor:pointer;">${eq.nombre}</label>
        <span style="color:var(--mut2);font-size:10px;">${isGas ? eq.consumo_hora + 'm³/h' : eq.potencia + 'W'}</span>
        <input type="number" id="eq_min_${idx}" value="${eq.minutos || 8}" min="1" max="120"
          style="width:44px;background:var(--bdr);border:1px solid var(--bdr2);color:var(--cream);font-size:11px;border-radius:3px;padding:2px 5px;outline:none;text-align:center;"
          oninput="window.costeoRealModule.calcCosteoReal()">
        <span style="color:var(--mut);font-size:10px;">${inputLabel}</span>
      </div>`;
    });
  }

  function loadPlatoParaCosteo() {
    const idx = document.getElementById('cr-plato-sel').value;
    if (idx === '') return;
    const r = calc.calcR(state.recipes[parseInt(idx)]);
    document.getElementById('cr-nombre').value = r.nombre;
    document.getElementById('cr-cmp-base').value = Math.round(r.ic * r.por);
    document.getElementById('cr-otros').value = Math.round(r.op * r.por);
    document.getElementById('cr-precio-carta').value = r.pv;
    calcCosteoReal();
  }

  function calcCosteoReal() {
    const cmpBase = parseFloat(document.getElementById('cr-cmp-base')?.value) || 0;
    const mermaL = (parseFloat(document.getElementById('cr-merma-limp')?.value) || 0) / 100;
    const mermaCoc = (parseFloat(document.getElementById('cr-merma-coc')?.value) || 0) / 100;
    const otros = parseFloat(document.getElementById('cr-otros')?.value) || 0;
    const sueldo = parseFloat(document.getElementById('cr-sueldo')?.value) || 0;
    const cargas = (parseFloat(document.getElementById('cr-cargas')?.value) || 18) / 100;
    const horasMes = parseFloat(document.getElementById('cr-horas')?.value) || 176;
    const minutos = parseFloat(document.getElementById('cr-minutos')?.value) || 8;
    const tanda = Math.max(1, parseFloat(document.getElementById('cr-tanda')?.value) || 1);
    const precioV = parseFloat(document.getElementById('cr-precio-carta')?.value) || 0;
    const ventasMes = parseFloat(document.getElementById('cr-ventas-mes')?.value) || 60;

    const factorMerma = 1 / (1 - mermaL) / (1 - mermaCoc);
    const cmpReal = cmpBase * factorMerma + otros;

    const mDiv = document.getElementById('cr-merma-result');
    if (mDiv) mDiv.innerHTML = `Factor merma: ×${factorMerma.toFixed(3)} · Costo adicional: <b style="color:var(--ember)">${fmt(cmpReal - cmpBase - otros)}</b>`;

    const energiaTotal = en.calcEnergiaActiva() + en.calcEnergiaPasiva();
    const etEl = document.getElementById('cr-energia-total');
    if (etEl) etEl.textContent = fmt(energiaTotal);

    const costoHora = sueldo * (1 + cargas) / horasMes;
    const mod = (costoHora * minutos / 60) / tanda;
    const modDiv = document.getElementById('cr-mod-result');
    if (modDiv) modDiv.innerHTML = `$${fmt(costoHora).replace('$', '')}/hr · ${fmt(mod)}/plato`;

    const ohPorPlato = en.calcOverheadPorPlato();
    const ohEl = document.getElementById('cr-oh-total');
    const ohPpEl = document.getElementById('cr-oh-por-plato');
    if (ohEl) ohEl.textContent = fmt(ohPorPlato * en.negocio.platos_mes);
    if (ohPpEl) ohPpEl.textContent = fmt(ohPorPlato);

    const total = cmpReal + energiaTotal + mod + ohPorPlato;

    const totEl = document.getElementById('cr-total');
    if (totEl) totEl.textContent = fmt(total);

    const fcReal = precioV > 0 ? total / precioV : 0;
    const fcClr = fcReal <= 0.35 ? 'var(--green2)' : fcReal <= 0.5 ? 'var(--ember)' : 'var(--red2)';
    const fcEl = document.getElementById('cr-fc-real');
    if (fcEl) { fcEl.textContent = precioV > 0 ? (fcReal * 100).toFixed(1) + '%' : '—'; fcEl.style.color = fcClr; }

    const vsEl = document.getElementById('cr-vs-precio');
    if (vsEl) {
      if (precioV > 0) {
        const diff = precioV - total;
        vsEl.textContent = `${diff >= 0 ? '+' : ''}${fmt(diff)}`;
        vsEl.style.color = diff >= 0 ? 'var(--green2)' : 'var(--red2)';
      } else vsEl.textContent = '—';
    }

    const p35El = document.getElementById('cr-p35');
    const p30El = document.getElementById('cr-p30');
    const p25El = document.getElementById('cr-p25');
    if (p35El) p35El.textContent = fmt(total / 0.35);
    if (p30El) p30El.textContent = fmt(total / 0.30);
    if (p25El) p25El.textContent = fmt(total / 0.25);

    const refPrecio = precioV > 0 ? precioV : total / 0.30;
    const margenMes = (refPrecio - total) * ventasMes;
    const ingMes = refPrecio * ventasMes;
    const imEl = document.getElementById('cr-ing-mes');
    const mmEl = document.getElementById('cr-mg-mes');
    if (imEl) imEl.textContent = fmt(ingMes);
    if (mmEl) { mmEl.textContent = fmt(margenMes); mmEl.style.color = margenMes >= 0 ? 'var(--green2)' : 'var(--red2)'; }
  }

  function addEquipo() {
    en.addEquipo();
    renderEquiposGrid();
    renderEquiposSel();
    calcCosteoReal();
  }

  return {
    initCosteo,
    switchCTab,
    renderEquiposGrid,
    renderEquiposSel,
    loadPlatoParaCosteo,
    calcCosteoReal,
    addEquipo
  };
})();