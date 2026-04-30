// ════════════════════════════════════════════════
// RECETAS.JS — Vista de recetas con detalle expandible
// ════════════════════════════════════════════════

window.recetasModule = (function() {
  const state = window.state;
  const calc = window.calculos;
  const en = window.equiposNegocio;

  function renderCatFilters() {
    const w = document.getElementById('cat-fs');
    w.innerHTML = `<button class="btn ${state.af === 'all' ? 'on' : ''}" onclick="window.recetasModule.setF('all')">Todos</button>`;
    cats().forEach(c => {
      w.innerHTML += `<button class="btn ${state.af === c ? 'on' : ''}" onclick="window.recetasModule.setF('${c}')">${c}</button>`;
    });
  }

  function setF(f) {
    state.af = f;
    renderCatFilters();
    renderRecetas();
  }

  function renderRecetas() {
    const q = document.getElementById('srch').value.toLowerCase();
    const list = document.getElementById('rec-list');
    list.innerHTML = '';
    const cs = calc.calcAll();

    cats().filter(cat => {
      if (state.af !== 'all' && cat !== state.af) return false;
      return cs.some(c => c.cat === cat && (!q || c.nombre.toLowerCase().includes(q)));
    }).forEach(cat => {
      const rows = cs.filter(c => c.cat === cat && (!q || c.nombre.toLowerCase().includes(q)));
      if (!rows.length) return;
      const isOpen = state.expandedCats[cat] !== false;
      const afc = calc.avgFC(rows);
      const amg = calc.avgMg(rows);
      const bid = `cb_${cat.replace(/\W/g, '_')}`;

      let rHTML = '';
      rows.forEach(c => {
        const rid = `rw_${c._idx}`;
        const did = `dt_${c._idx}`;
        const isEx = state.expandedRows[rid];
        rHTML += `
          <tr class="rec-row row-expand${isEx ? ' xopen' : ''}" id="${rid}" onclick="window.recetasModule.toggleRow('${rid}','${did}',this)">
            <td style="width:28px;padding:9px 4px 9px 12px"><span class="rc-tog">${isEx ? '▲' : '▼'}</span></td>
            <td style="font-weight:500;color:var(--wht)">${c.nombre}</td>
            <td style="text-align:center;font-family:'DM Mono',monospace;font-size:11px">${c.por}</td>
            <td style="font-family:'DM Mono',monospace;font-size:11px">${fmt(c.tc)}</td>
            <td style="font-family:'DM Mono',monospace;font-size:11px;color:var(--gold2)">${fmt(c.pv)}</td>
            <td style="min-width:110px">${fcBar(c.fc)}</td>
            <td style="font-family:'DM Mono',monospace;font-size:11px;color:var(--green2)">${fmt(c.mg)}</td>
            <td>${bdg(c.fc)}</td>
            <td onclick="event.stopPropagation()">
              <div class="row-actions">
                <button class="btn-icon" title="Editar" onclick="window.modalEditor.openEditRecipe(${c._idx})">✏️</button>
                <button class="btn-icon" title="Eliminar" onclick="window.modalEditor.openDeleteRecipe(${c._idx},'${c.nombre.replace(/'/g, "\\'")}')">🗑</button>
              </div>
            </td>
          </tr>
          <tr id="${did}" style="display:${isEx ? 'table-row' : 'none'}">
            <td colspan="9" style="padding:0">${buildDet(c)}</td>
          </tr>`;
      });

      list.innerHTML += `<div class="cat-block${isOpen ? ' open' : ''}" id="${bid}">
        <div class="cat-hdr" onclick="window.recetasModule.toggleCat('${bid}')">
          <div class="cat-chev">▶</div>
          <div class="cat-meta">
            <div class="cat-nm">${cat}</div>
            <div class="cat-stats">
              <div><span class="cs-l">Platos</span><span class="cs-v">${rows.length}</span></div>
              <div><span class="cs-l">FC prom.</span><span class="cs-v" style="color:${afc <= .35 ? 'var(--green2)' : 'var(--ember)'}">${(afc * 100).toFixed(1)}%</span></div>
              <div><span class="cs-l">Margen prom.</span><span class="cs-v" style="color:var(--gold2)">${fmt(amg)}</span></div>
            </div>
          </div>
          <div class="cat-bw">${bdg(afc)}</div>
        </div>
        <div class="cat-body">
          <table class="rec-t">
            <thead class="rec-th"><tr>
              <th style="width:28px"></th>
              <th>Plato</th><th style="text-align:center">Porciones</th>
              <th>Costo/porc.</th><th>Precio venta</th>
              <th>Food Cost</th><th>Margen $</th><th>Estado</th><th></th>
            </tr></thead>
            <tbody>${rHTML}</tbody>
          </table>
        </div>
      </div>`;
    });
  }

  function buildDet(c) {
    const iRows = c.bd.map(i => `<div class="ft-r">
      <div class="ft-dot"></div><div class="ft-n">${i.lbl}</div>
      <div class="ft-q">${i.qty}${i.unit}</div><div class="ft-c">${fmt(i.cost)}</div>
    </div>`).join('');

    // FC gauge SVG
    const fc = c.fc, pct = Math.min(fc, 1), angle = pct * 180;
    const r = 48, cx = 58, cy = 56;
    const toR = a => a * Math.PI / 180;
    const x2 = cx + r * Math.cos(toR(180 - angle));
    const y2 = cy - r * Math.sin(toR(180 - angle));
    const clr = fc <= 0.3 ? '#2ecc71' : fc <= 0.4 ? '#c9973a' : fc <= 0.5 ? '#d94f28' : '#e74c3c';
    const gauge = `<svg width="116" height="60" viewBox="0 0 116 60">
      <path d="M10,56 A48,48 0 0,1 106,56" fill="none" stroke="var(--bdr2)" stroke-width="8" stroke-linecap="round"/>
      <path d="M10,56 A48,48 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${clr}" stroke-width="8" stroke-linecap="round"/>
    </svg>`;
    const minP = c.tc / 0.32;

    // Costeo real inline
    function calcInlineReal() {
      const mermaL = 0.10, mermaCoc = 0.15;
      const factorM = 1 / (1 - mermaL) / (1 - mermaCoc);
      const cmpReal = c.ic * factorM + c.op;

      const activeEq = en.equipos.find(e => e.tipo === 'activo' && (e.id === 'wok_ind' || e.id === 'plancha_el'))
        || en.equipos.find(e => e.tipo === 'activo');
      const energiaActiva = activeEq ? (activeEq.potencia / 1000) * (8 / 60) * en.negocio.precio_kwh : 0;
      const energiaPasiva = en.equipos
        .filter(e => e.tipo === 'pasivo')
        .reduce((a, e) => a + (e.potencia / 1000) * (e.horas_dia || 24) * 30 * en.negocio.precio_kwh / en.negocio.platos_mes, 0);
      const energia = energiaActiva + energiaPasiva;

      // Usar valores del formulario de costeo real
      const sueldo = parseFloat(document.getElementById('cr-sueldo')?.value) || 600000;
      const cargas = (parseFloat(document.getElementById('cr-cargas')?.value) || 18) / 100;
      const horasMes = parseFloat(document.getElementById('cr-horas')?.value) || 176;
      const costoHora = sueldo * (1 + cargas) / horasMes;
      const mod = costoHora * 8 / 60;

      const oh = ['arriendo', 'luz_agua', 'gas_calefon', 'internet_pos', 'seguros', 'contabilidad', 'marketing', 'otros_fijos']
        .reduce((a, k) => a + (en.negocio[k] || 0), 0) / en.negocio.platos_mes;

      return { cmpReal, energia, mod, oh, total: cmpReal + energia + mod + oh };
    }

    const cr = calcInlineReal();
    const fcReal = c.pv > 0 ? cr.total / c.pv : 0;
    const fcRealClr = fcReal <= 0.35 ? '#2ecc71' : fcReal <= 0.5 ? '#e67e22' : '#e74c3c';
    const mgReal = c.pv - cr.total;
    const pReal30 = cr.total / 0.30, pReal35 = cr.total / 0.35;
    const diffVsReal = c.pv - pReal30;

    const wfLayers = [
      { l: 'Ingredientes (c/merma)', v: cr.cmpReal, col: 'var(--blue)' },
      { l: 'Energía equipos', v: cr.energia, col: 'var(--orange)' },
      { l: 'Mano de obra directa', v: cr.mod, col: 'var(--ember)' },
      { l: 'Overhead / gastos fijos', v: cr.oh, col: 'var(--mut2)' },
    ];
    const wfHTML = wfLayers.map(l => {
      const p = cr.total > 0 ? Math.min(l.v / cr.total * 100, 100) : 0;
      return `<div style="display:flex;align-items:center;gap:6px;padding:3px 0;font-size:11px;">
        <span style="color:var(--mut2);min-width:130px;font-size:10px;">${l.l}</span>
        <div style="flex:1;height:4px;background:var(--bdr);border-radius:10px;overflow:hidden;">
          <div style="width:${p.toFixed(1)}%;height:100%;background:${l.col};border-radius:10px;"></div>
        </div>
        <span style="font-family:'DM Mono',monospace;font-size:11px;min-width:50px;text-align:right;color:${l.col}">${fmt(l.v)}</span>
      </div>`;
    }).join('');

    // Ficha técnica
    const f = window.data.FICHAS[c.nombre];
    let fichaHTML = '';
    if (f) {
      const prepHTML = f.prep.map((p, i) => `
        <div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--bdr);font-size:12px;line-height:1.5;">
          <div style="background:var(--gold);color:#000;font-family:'Syne',sans-serif;font-weight:800;font-size:11px;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">${i + 1}</div>
          <div style="color:var(--cream);">${p}</div>
        </div>`).join('');
      const tipsHTML = f.tips.map(t => `
        <div style="display:flex;gap:8px;padding:5px 0;font-size:11px;color:var(--mut2);line-height:1.5;">
          <span style="color:var(--gold);flex-shrink:0;">›</span><span>${t}</span>
        </div>`).join('');
      fichaHTML = `<div style="border-top:2px solid var(--bdr2);background:var(--sur);padding:16px 18px 20px;">
        <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:20px;">
          <div>
            <div style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:3px;color:var(--gold);text-transform:uppercase;margin-bottom:12px;display:flex;align-items:center;gap:8px;">
              Preparación <span style="flex:1;height:1px;background:var(--bdr);display:inline-block;"></span>
            </div>
            ${prepHTML}
          </div>
          <div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
              ${f.plato ? `<div style="background:var(--card);border:1px solid var(--bdr);border-radius:4px;padding:9px;text-align:center;"><div style="font-size:9px;color:var(--mut);font-family:'DM Mono',monospace;letter-spacing:1px;margin-bottom:3px;">PLATO</div><div style="font-size:11px;color:var(--cream);font-weight:500;">${f.plato}</div></div>` : ''}
              ${f.temp ? `<div style="background:var(--card);border:1px solid var(--bdr);border-radius:4px;padding:9px;text-align:center;"><div style="font-size:9px;color:var(--mut);font-family:'DM Mono',monospace;letter-spacing:1px;margin-bottom:3px;">TEMP.</div><div style="font-size:11px;color:var(--cream);font-weight:500;">${f.temp}</div></div>` : ''}
              ${f.porciones ? `<div style="background:var(--card);border:1px solid var(--bdr);border-radius:4px;padding:9px;text-align:center;"><div style="font-size:9px;color:var(--mut);font-family:'DM Mono',monospace;letter-spacing:1px;margin-bottom:3px;">RINDE</div><div style="font-size:11px;color:var(--cream);font-weight:500;">${f.porciones}</div></div>` : ''}
            </div>
            ${f.decoracion && f.decoracion !== '—' ? `<div style="background:var(--card);border:1px solid var(--bdr);border-radius:4px;padding:9px;margin-bottom:12px;"><div style="font-size:9px;color:var(--mut);font-family:'DM Mono',monospace;letter-spacing:1px;margin-bottom:4px;">DECORACIÓN / MONTAJE</div><div style="font-size:11px;color:var(--gold2);">${f.decoracion}</div></div>` : ''}
            <div>
              <div style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:3px;color:var(--ember);text-transform:uppercase;margin-bottom:8px;">Puntos Críticos</div>
              ${tipsHTML}
            </div>
          </div>
        </div>
      </div>`;
    }

    return `<div class="det-wrap">
      <div style="padding:16px 16px 20px;display:grid;grid-template-columns:1fr 1fr 1fr 1.1fr;gap:12px;background:var(--bg);border-top:1px solid var(--bdr);">
        <div class="ds"><div class="ds-t">Ficha Técnica</div>
          <div style="display:flex;justify-content:space-between;font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;padding-bottom:5px;border-bottom:1px solid var(--bdr);margin-bottom:3px">
            <span>INGREDIENTE</span><span>CANT.</span><span>COSTO</span>
          </div>
          ${iRows}
          <div class="cr" style="margin-top:6px;border-top:1px solid var(--bdr2);padding-top:6px">
            <span class="cr-l">Subtotal ingredientes</span><span class="cr-v">${fmt(c.ic)}</span>
          </div>
          <div class="cr"><span class="cr-l">Otros insumos/porc.</span><span class="cr-v">${fmt(c.op)}</span></div>
          <div class="cr tot"><span>COSTO INGREDIENTES</span><span class="cr-v" style="color:var(--gold2)">${fmt(c.tc)}</span></div>
          <div style="margin-top:10px;text-align:center">
            <button class="btn-ghost" style="font-size:11px;padding:5px 12px" onclick="window.modalEditor.openEditRecipe(${c._idx})">✏️ Editar receta</button>
          </div>
        </div>
        <div class="ds"><div class="ds-t">Food Cost Simple</div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:5px;margin-bottom:12px">
            ${gauge}
            <div style="font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:${clr};text-align:center">${(fc * 100).toFixed(1)}%</div>
            <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px">SOLO INGREDIENTES</div>
          </div>
          <div class="cr"><span class="cr-l">Precio venta</span><span class="cr-v" style="color:var(--gold2)">${fmt(c.pv)}</span></div>
          <div class="cr"><span class="cr-l">Costo ingredientes</span><span class="cr-v">${fmt(c.tc)}</span></div>
          <div class="cr tot"><span>MARGEN BRUTO</span><span class="cr-v" style="color:var(--green2)">${fmt(c.mg)}</span></div>
          <div style="margin-top:8px">
            <div class="mv-bg"><div class="mv-fill" style="width:${Math.min((c.tc / c.pv) * 100, 100).toFixed(1)}%;background:${clr}"></div></div>
            <div class="mv-lbl"><span>Costo ${fmt(c.tc)}</span><span style="color:var(--gold2)">Venta ${fmt(c.pv)}</span></div>
          </div>
          <div style="margin-top:8px;background:rgba(201,151,58,.07);border:1px solid rgba(201,151,58,.15);border-radius:4px;padding:8px 10px;">
            <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;margin-bottom:3px">PRECIO SUGERIDO FC 32%</div>
            <div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--gold2)">${fmt(minP)}</div>
            <div style="font-size:10px;color:${c.pv >= minP ? 'var(--green2)' : 'var(--red2)'};margin-top:2px">${c.pv >= minP ? '✅ Precio cubre ingredientes' : '⚠️ Subir a mínimo ' + fmt(minP)}</div>
          </div>
        </div>
        <div class="ds" style="border-color:rgba(217,79,40,.4);">
          <div class="ds-t" style="color:var(--ember)">🔬 Costeo Real</div>
          <div style="font-size:10px;color:var(--mut2);margin-bottom:8px;font-family:'DM Mono',monospace">merma + energía + MOD + overhead</div>
          ${wfHTML}
          <div style="margin-top:8px;padding-top:7px;border-top:2px solid var(--bdr2)">
            <div class="cr tot" style="padding-top:0;border-top:none">
              <span>COSTO REAL TOTAL</span>
              <span class="cr-v" style="color:var(--ember);font-size:14px">${fmt(cr.total)}</span>
            </div>
            <div class="cr"><span class="cr-l">Diferencia vs FC simple</span>
              <span class="cr-v" style="color:var(--red2)">+${fmt(cr.total - c.tc)}</span>
            </div>
          </div>
          <div style="margin-top:8px;background:rgba(217,79,40,.07);border:1px solid rgba(217,79,40,.2);border-radius:4px;padding:9px 11px">
            <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px;margin-bottom:5px">FOOD COST REAL</div>
            <div style="display:flex;align-items:baseline;gap:8px">
              <div style="font-family:'Syne',sans-serif;font-size:19px;font-weight:800;color:${fcRealClr}">${c.pv > 0 ? (fcReal * 100).toFixed(1) + '%' : '—'}</div>
              <div style="font-size:10px;color:var(--mut2)">vs ${(fc * 100).toFixed(1)}% simple</div>
            </div>
          </div>
          <div style="margin-top:8px;text-align:center">
            <a href="#" onclick="event.preventDefault();window.app.goToCosteoConPlato(${c._idx})" style="font-size:11px;color:var(--gold);text-decoration:none;font-family:'DM Mono',monospace;letter-spacing:1px">⚙️ Ajustar parámetros →</a>
          </div>
        </div>
        <div class="ds" style="border-color:rgba(217,79,40,.4);">
          <div class="ds-t" style="color:var(--ember)">Precio Real Sugerido</div>
          <div style="font-size:10px;color:var(--mut2);margin-bottom:10px">Basado en costo real total</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px">
            <div style="background:var(--card2);border-radius:4px;padding:9px;text-align:center">
              <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:1px;margin-bottom:3px">FC=35% MÍNIMO</div>
              <div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--cream)">${fmt(pReal35)}</div>
            </div>
            <div style="background:rgba(217,79,40,.1);border:1px solid rgba(217,79,40,.3);border-radius:4px;padding:9px;text-align:center">
              <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--ember);letter-spacing:1px;margin-bottom:3px">FC=30% RECOMENDADO</div>
              <div style="font-family:'Syne',sans-serif;font-size:15px;font-weight:800;color:var(--ember)">${fmt(pReal30)}</div>
            </div>
          </div>
          <div class="pb" style="margin-bottom:8px">
            <div class="pb-r"><span class="pb-l">Precio actual en carta</span>
              <span class="pb-v" style="color:${c.pv >= pReal35 ? 'var(--green2)' : 'var(--red2)'}">${fmt(c.pv)}</span>
            </div>
            <div class="pb-r" style="margin-top:4px;padding-top:6px;border-top:1px solid var(--bdr)">
              <span class="pb-l">Diferencia vs recomendado real</span>
              <span class="pb-v" style="color:${diffVsReal >= 0 ? 'var(--green2)' : 'var(--red2)'}">
                ${diffVsReal >= 0 ? '+' : ''}${fmt(diffVsReal)}
              </span>
            </div>
          </div>
          ${c.pv < pReal35
            ? `<div style="background:rgba(192,57,43,.1);border:1px solid rgba(192,57,43,.3);border-radius:4px;padding:8px 10px;font-size:11px;color:#e74c3c;line-height:1.5;margin-bottom:8px">
              ⚠️ <b>Precio insuficiente.</b> Subir a <b>${fmt(pReal35)}</b> como mínimo.
            </div>`
            : `<div style="background:rgba(39,174,96,.08);border:1px solid rgba(39,174,96,.2);border-radius:4px;padding:8px 10px;font-size:11px;color:#2ecc71;line-height:1.5;margin-bottom:8px">
              ✅ <b>Precio saludable.</b> Margen real: <b>${fmt(mgReal)}</b>
            </div>`}
          <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--mut);letter-spacing:2px;margin-bottom:5px">PROYECCIÓN MENSUAL · 50 UNIDADES</div>
          <div class="cr"><span class="cr-l">Ingreso bruto</span><span class="cr-v">${fmt(c.pv * 50)}</span></div>
          <div class="cr"><span class="cr-l">Costo real total</span><span class="cr-v">${fmt(cr.total * 50)}</span></div>
          <div class="cr tot">
            <span>MARGEN REAL MENSUAL</span>
            <span class="cr-v" style="color:${mgReal >= 0 ? 'var(--green2)' : 'var(--red2)'}">${fmt(mgReal * 50)}</span>
          </div>
        </div>
      </div>
      ${fichaHTML}
    </div>`;
  }

  function toggleCat(id) {
    const b = document.getElementById(id);
    const isO = b.classList.contains('open');
    const cat = id.replace('cb_', '').replace(/_/g, ' ');
    b.classList.toggle('open', !isO);
    state.expandedCats[cat] = !isO;
  }

  function toggleRow(rid, did, tr) {
    const det = document.getElementById(did);
    const isO = state.expandedRows[rid];
    state.expandedRows[rid] = !isO;
    tr.classList.toggle('xopen', !isO);
    det.style.display = isO ? 'none' : 'table-row';
    const tog = tr.querySelector('.rc-tog');
    if (tog) tog.textContent = isO ? '▼' : '▲';
  }

  return { renderRecetas, renderCatFilters, setF, toggleCat, toggleRow, buildDet };
})();