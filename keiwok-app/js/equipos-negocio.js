// ════════════════════════════════════════════════
// EQUIPOS-NEGOCIO.JS — Gestión de equipos y negocio
// ════════════════════════════════════════════════

window.equiposNegocio = (function() {
  const state = window.state;

  // Datos por defecto de equipos
  const EQUIPOS_DEF = [
    { id: 'freidora_el', nombre: 'Freidora eléctrica', tipo: 'activo', potencia: 3000, unidad: 'W', minutos: 5, nota: '3000W típico freidora comercial' },
    { id: 'plancha_el', nombre: 'Plancha eléctrica', tipo: 'activo', potencia: 3500, unidad: 'W', minutos: 6, nota: '3500W plancha comercial' },
    { id: 'wok_ind', nombre: 'Wok / inducción', tipo: 'activo', potencia: 3500, unidad: 'W', minutos: 7, nota: 'Cocina inducción comercial' },
    { id: 'microondas', nombre: 'Microondas', tipo: 'activo', potencia: 1200, unidad: 'W', minutos: 2, nota: 'Uso calentamiento' },
    { id: 'horno_el', nombre: 'Horno eléctrico', tipo: 'activo', potencia: 4000, unidad: 'W', minutos: 20, nota: 'Horno convección comercial' },
    { id: 'refrig_1', nombre: 'Refrigerador comercial (150L)', tipo: 'pasivo', potencia: 200, unidad: 'W', horas_dia: 24, nota: '~200W promedio ciclo' },
    { id: 'refrig_2', nombre: 'Refrigerador comercial (400L)', tipo: 'pasivo', potencia: 320, unidad: 'W', horas_dia: 24, nota: '~320W promedio ciclo' },
    { id: 'camara_frio', nombre: 'Cámara de frío', tipo: 'pasivo', potencia: 600, unidad: 'W', horas_dia: 24, nota: 'Compresor industrial' },
    { id: 'congelador', nombre: 'Congelador horizontal', tipo: 'pasivo', potencia: 150, unidad: 'W', horas_dia: 24, nota: '~150W promedio ciclo' },
    { id: 'cocina_gas', nombre: 'Cocina a gas (quemador)', tipo: 'gas', consumo_hora: 0.12, unidad: 'm3/h', minutos: 8, nota: '0.12 m³/h por quemador' },
    { id: 'horno_gas', nombre: 'Horno a gas', tipo: 'gas', consumo_hora: 0.25, unidad: 'm3/h', minutos: 25, nota: '0.25 m³/h horno comercial' },
  ];

  // Parámetros por defecto del negocio
  const NEGOCIO_DEF = {
    arriendo: 350000,
    luz_agua: 120000,
    gas_calefon: 35000,
    internet_pos: 45000,
    seguros: 30000,
    contabilidad: 80000,
    marketing: 50000,
    otros_fijos: 40000,
    platos_mes: 800,
    precio_kwh: 220,
    precio_gas_m3: 850,
  };

  let equipos = loadEquipos();
  let negocio = loadNegocio();

  function loadEquipos() {
    const s = localStorage.getItem('kw3_equipos');
    return s ? JSON.parse(s) : EQUIPOS_DEF.map(e => ({ ...e }));
  }

  function loadNegocio() {
    const s = localStorage.getItem('kw3_negocio');
    return s ? { ...NEGOCIO_DEF, ...JSON.parse(s) } : { ...NEGOCIO_DEF };
  }

  function saveEquipos() {
    localStorage.setItem('kw3_equipos', JSON.stringify(equipos));
    state.saveAll('✓ Equipos guardados');
  }

  function saveNegocio() {
    localStorage.setItem('kw3_negocio', JSON.stringify(negocio));
    showSaveBanner('✓ Negocio guardado');
  }

  // Calcular costo de energía activa (equipos seleccionados en la calculadora)
  function calcEnergiaActiva() {
    let energia = 0;
    equipos.filter(e => e.tipo !== 'pasivo').forEach((eq) => {
      const idx = equipos.indexOf(eq);
      const chk = document.getElementById(`eq_chk_${idx}`);
      const minEl = document.getElementById(`eq_min_${idx}`);
      if (!chk || !chk.checked) return;
      const min = parseFloat(minEl?.value) || eq.minutos || 8;
      const horas = min / 60;
      if (eq.tipo === 'activo') {
        energia += (eq.potencia / 1000) * horas * negocio.precio_kwh;
      } else if (eq.tipo === 'gas') {
        energia += (eq.consumo_hora || 0.12) * horas * negocio.precio_gas_m3;
      }
    });
    return energia;
  }

  // Calcular costo de energía pasiva (refrigeración distribuida)
  function calcEnergiaPasiva() {
    let energia = 0;
    equipos.filter(e => e.tipo === 'pasivo').forEach(eq => {
      const costoMes = (eq.potencia / 1000) * (eq.horas_dia || 24) * 30 * negocio.precio_kwh;
      energia += costoMes / negocio.platos_mes;
    });
    return energia;
  }

  // Calcular overhead por plato
  function calcOverheadPorPlato() {
    const totalOH = ['arriendo', 'luz_agua', 'gas_calefon', 'internet_pos', 'seguros', 'contabilidad', 'marketing', 'otros_fijos']
      .reduce((a, k) => a + (negocio[k] || 0), 0);
    return totalOH / negocio.platos_mes;
  }

  function addEquipo() {
    const tipos = ['activo', 'pasivo', 'gas'];
    const tipo = prompt('Tipo de equipo:\n1 = Activo (freidora, plancha, horno)\n2 = Pasivo 24/7 (refrigerador, cámara)\n3 = Gas\n\nIngresa 1, 2 o 3:');
    const t = tipos[parseInt(tipo) - 1] || 'activo';
    const nombre = prompt('Nombre del equipo:') || 'Nuevo equipo';
    const potencia = t !== 'gas' ? (parseFloat(prompt('Potencia en Watts (ver etiqueta o manual):', '2000')) || 2000) : 0;
    const consumo = t === 'gas' ? (parseFloat(prompt('Consumo m³/hora:', '0.12')) || 0.12) : 0;
    const minutos = t !== 'pasivo' ? (parseFloat(prompt('Minutos de uso por plato (promedio):', '8')) || 8) : 0;
    const horas_dia = t === 'pasivo' ? 24 : 0;
    equipos.push({
      id: `eq_${Date.now()}`,
      nombre,
      tipo: t,
      potencia,
      consumo_hora: consumo,
      minutos,
      horas_dia,
      nota: 'Ingresado manualmente'
    });
    saveEquipos();
  }

  function deleteEquipo(i) {
    if (!confirm(`¿Eliminar "${equipos[i].nombre}"?`)) return;
    equipos.splice(i, 1);
    saveEquipos();
  }

  return {
    get equipos() { return equipos; },
    set equipos(v) { equipos = v; },
    get negocio() { return negocio; },
    set negocio(v) { negocio = v; },
    EQUIPOS_DEF,
    NEGOCIO_DEF,
    loadEquipos,
    loadNegocio,
    saveEquipos,
    saveNegocio,
    calcEnergiaActiva,
    calcEnergiaPasiva,
    calcOverheadPorPlato,
    addEquipo,
    deleteEquipo
  };
})();