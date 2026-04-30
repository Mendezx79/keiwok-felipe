// ════════════════════════════════════════════════
// UTILS.JS — Funciones utilitarias compartidas
// ════════════════════════════════════════════════

// Formatear número a pesos chilenos
function fmt(n) {
  return '$' + Math.round(n).toLocaleString('es-CL');
}

// Generar badge según food cost
function bdg(fc) {
  if (fc <= 0.30) return '<span class="bdg b-ok">✅ Óptimo</span>';
  if (fc <= 0.40) return '<span class="bdg b-warn">⚠️ Revisar</span>';
  if (fc <= 0.50) return '<span class="bdg b-hi">🟠 Alto</span>';
  return '<span class="bdg b-crit">🔴 Crítico</span>';
}

// Generar barra de food cost
function fcBar(fc) {
  const p = Math.min(fc * 100, 100);
  const c = fc <= 0.3 ? 'var(--green2)' : fc <= 0.4 ? 'var(--gold)' : fc <= 0.5 ? 'var(--ember)' : 'var(--red2)';
  return `<div class="fcb"><div class="fcb-bg"><div class="fcb-f" style="width:${p}%;background:${c}"></div></div><div class="fcb-n" style="color:${c}">${(fc * 100).toFixed(1)}%</div></div>`;
}

// Obtener lista única de categorías
function cats() {
  return [...new Set(window.state.recipes.map(r => r.cat))];
}

// Mostrar banner de guardado
function showSaveBanner(msg = '✓ Guardado') {
  const b = document.getElementById('sv-b');
  b.textContent = msg;
  b.classList.add('show');
  setTimeout(() => b.classList.remove('show'), 1800);
}