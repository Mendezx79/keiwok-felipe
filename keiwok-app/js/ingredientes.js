// ════════════════════════════════════════════════
// INGREDIENTES.JS — Vista de gestión de ingredientes
// ════════════════════════════════════════════════

window.ingredientesModule = (function() {
  const state = window.state;

  function renderIngredientes() {
    const g = document.getElementById('ing-grid');
    g.innerHTML = '';
    state.ings.forEach(i => {
      const cpu = (i.price / i.factor).toFixed(2);
      g.innerHTML += `<div class="ing-card">
        <div style="flex:1;min-width:0"><div class="ing-nm">${i.name}</div><div class="ing-ut">por ${i.unit} · <b>$${cpu}/${i.unitR}</b></div></div>
        <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
          <span style="color:var(--mut);font-size:12px">$</span>
          <input class="ing-inp" type="number" value="${i.price}" onchange="window.ingredientesModule.updateIng('${i.id}',this.value)" title="Precio por ${i.unit}">
        </div>
      </div>`;
    });
  }

  function updateIng(id, v) {
    state.updateIng(id, v);
  }

  return { renderIngredientes, updateIng };
})();