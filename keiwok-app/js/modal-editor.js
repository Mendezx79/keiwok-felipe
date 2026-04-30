// ════════════════════════════════════════════════
// MODAL-EDITOR.JS — Modal para crear/editar recetas
// ════════════════════════════════════════════════

window.modalEditor = (function() {
  const state = window.state;
  const calc = window.calculos;

  let editingIdx = null; // null = nuevo, number = índice para editar
  let pendingDeleteIdx = null;
  let _editIngs = [];

  function openNewRecipe() {
    editingIdx = null;
    _editIngs = [];
    document.getElementById('modal-title').textContent = 'Nuevo Plato';
    document.getElementById('ef-nombre').value = '';
    document.getElementById('ef-cat').value = '';
    document.getElementById('ef-por').value = '1';
    document.getElementById('ef-pv').value = '';
    document.getElementById('ef-otros').value = '500';
    document.getElementById('modal-del-btn').innerHTML = '';
    populateCatList();
    renderIngEditListLive();
    updateLivePreview();
    document.getElementById('modal-overlay').classList.add('open');
  }

  function openEditRecipe(idx) {
    editingIdx = idx;
    const r = state.recipes[idx];
    _editIngs = (r.ings || []).map(x => ({ ...x }));
    document.getElementById('modal-title').textContent = 'Editar Plato';
    document.getElementById('ef-nombre').value = r.nombre;
    document.getElementById('ef-cat').value = r.cat;
    document.getElementById('ef-por').value = r.por;
    document.getElementById('ef-pv').value = r.pv;
    document.getElementById('ef-otros').value = r.otros;
    document.getElementById('modal-del-btn').innerHTML = `<button class="btn-danger" onclick="window.modalEditor.openDeleteRecipe(${idx},'${r.nombre.replace(/'/g, "\\'")}');window.modalEditor.closeModal()">🗑 Eliminar</button>`;
    populateCatList();
    renderIngEditListLive();
    updateLivePreview();
    document.getElementById('modal-overlay').classList.add('open');
  }

  function populateCatList() {
    const dl = document.getElementById('cat-list');
    dl.innerHTML = cats().map(c => `<option value="${c}">`).join('');
  }

  function renderIngEditListLive() {
    if (!_editIngs) _editIngs = [];
    const el = document.getElementById('ing-edit-list');
    el.innerHTML = '';
    _editIngs.forEach((ing, i) => { el.innerHTML += buildIngRow(ing, i); });
  }

  function buildIngRow(ing, i) {
    const opts = state.ings.map(x => `<option value="${x.id}" ${x.id === ing.id ? 'selected' : ''}>${x.name}</option>`).join('');
    return `<div class="ing-edit-row" id="ingrow_${i}">
      <select class="ing-edit-sel" onchange="window.modalEditor.updateIngRow(${i},'id',this.value);window.modalEditor.updateLivePreview()">
        <option value="">Selecciona ingrediente...</option>${opts}
      </select>
      <input class="ef-inp" type="number" value="${ing.qty || ''}" placeholder="gr/ml/und" min="0"
        onchange="window.modalEditor.updateIngRow(${i},'qty',this.value);window.modalEditor.updateLivePreview()" style="padding:7px 10px;font-size:13px">
      <input class="ef-inp" type="text" value="${ing.lbl || ''}" placeholder="Descripción"
        onchange="window.modalEditor.updateIngRow(${i},'lbl',this.value)" style="padding:7px 10px;font-size:12px">
      <button class="btn-icon" onclick="window.modalEditor.removeIngRow(${i})" title="Eliminar">✕</button>
    </div>`;
  }

  function updateIngRow(i, field, val) {
    if (!_editIngs) _editIngs = [];
    if (!_editIngs[i]) return;
    _editIngs[i][field] = field === 'qty' ? (parseFloat(val) || 0) : val;
  }

  function addIngRow() {
    if (!_editIngs) _editIngs = [];
    _editIngs.push({ id: '', qty: 0, lbl: '' });
    renderIngEditListLive();
    updateLivePreview();
  }

  function removeIngRow(i) {
    if (!confirm('¿Eliminar este ingrediente de la receta?')) return;
    if (!_editIngs) _editIngs = [];
    _editIngs.splice(i, 1);
    renderIngEditListLive();
    updateLivePreview();
  }

  function updateLivePreview() {
    if (!_editIngs) _editIngs = [];
    const por = Math.max(1, parseFloat(document.getElementById('ef-por').value) || 1);
    const pv = parseFloat(document.getElementById('ef-pv').value) || 0;
    const otros = parseFloat(document.getElementById('ef-otros').value) || 0;
    let ic = 0;
    _editIngs.forEach(({ id, qty }) => { if (id && qty) ic += state.icp(id) * qty; });
    const tc = (ic + otros) / por;
    const fc = pv > 0 ? tc / pv : 0;
    const mg = pv - tc;
    const clr = fc <= 0.3 ? 'var(--green2)' : fc <= 0.4 ? 'var(--gold2)' : fc <= 0.5 ? 'var(--ember)' : 'var(--red2)';
    document.getElementById('lp-cost').textContent = fmt(tc);
    document.getElementById('lp-pv').textContent = fmt(pv);
    document.getElementById('lp-fc').style.color = clr;
    document.getElementById('lp-fc').textContent = (fc * 100).toFixed(1) + '%';
    document.getElementById('lp-mg').textContent = fmt(mg);
  }

  function saveRecipe() {
    const nombre = document.getElementById('ef-nombre').value.trim();
    const cat = document.getElementById('ef-cat').value.trim();
    const por = Math.max(1, parseInt(document.getElementById('ef-por').value) || 1);
    const pv = parseFloat(document.getElementById('ef-pv').value) || 0;
    const otros = parseFloat(document.getElementById('ef-otros').value) || 0;
    if (!nombre || !cat || !pv) {
      alert('Completá al menos: nombre, categoría y precio de venta.');
      return;
    }
    if (!_editIngs) _editIngs = [];
    const recipeObj = {
      nombre,
      cat,
      por,
      ings: _editIngs.filter(x => x.id && x.qty > 0).map(({ id, qty, lbl }) => ({
        id,
        qty,
        lbl: lbl || (state.ingsMap.get(id)?.name || id)
      })),
      otros,
      pv
    };
    if (editingIdx === null) {
      state.recipes.push(recipeObj);
    } else {
      state.recipes[editingIdx] = recipeObj;
    }
    closeModal();
    state.saveAll(editingIdx === null ? '✓ Plato creado' : '✓ Plato actualizado');
    if (document.getElementById('page-recetas').classList.contains('active')) {
      window.recetasModule.renderCatFilters();
      window.recetasModule.renderRecetas();
    }
  }

  function openDeleteRecipe(idx, nombre) {
    pendingDeleteIdx = idx;
    document.getElementById('del-name').textContent = nombre;
    document.getElementById('del-overlay').classList.add('open');
  }

  function closeDelModal() {
    document.getElementById('del-overlay').classList.remove('open');
    pendingDeleteIdx = null;
  }

  function confirmDelete() {
    if (pendingDeleteIdx === null) return;
    state.recipes.splice(pendingDeleteIdx, 1);
    closeDelModal();
    state.saveAll('✓ Plato eliminado');
    window.recetasModule.renderCatFilters();
    window.recetasModule.renderRecetas();
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
  }

  function overlayClick(e) {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  }

  return {
    openNewRecipe,
    openEditRecipe,
    closeModal,
    overlayClick,
    saveRecipe,
    updateLivePreview,
    updateIngRow,
    addIngRow,
    removeIngRow,
    openDeleteRecipe,
    closeDelModal,
    confirmDelete
  };
})();