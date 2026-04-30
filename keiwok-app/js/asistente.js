// ════════════════════════════════════════════════
// ASISTENTE.JS — Asistente virtual de Keiwok
// ════════════════════════════════════════════════

window.asistente = (function() {
  const state = window.state;
  const calc = window.calculos;
  
  let historialChat = [];
  let estaAbierto = false;
  
  // Inicializar el chat
  function init() {
    crearBotonFlotante();
    crearVentanaChat();
    cargarHistorial();
  }
  
  // Crear botón flotante
  function crearBotonFlotante() {
    const btn = document.createElement('div');
    btn.id = 'asistente-btn';
    btn.className = 'asistente-btn';
    btn.innerHTML = '🤖';
    btn.title = 'Asistente Keiwok';
    btn.onclick = toggleChat;
    document.body.appendChild(btn);
  }
  
  // Crear ventana de chat
  function crearVentanaChat() {
    const chat = document.createElement('div');
    chat.id = 'asistente-chat';
    chat.className = 'asistente-chat';
    chat.innerHTML = `
      <div class="asistente-header">
        <div class="asistente-header-left">
          <span class="asistente-avatar">🤖</span>
          <div>
            <div class="asistente-name">Alya</div>
            <div class="asistente-status">Asistente virtual</div>
          </div>
        </div>
        <div class="asistente-header-right">
          <button class="asistente-mini-btn" onclick="window.asistente.limpiarChat()" title="Limpiar chat">🗑️</button>
          <button class="asistente-close-btn" onclick="window.asistente.toggleChat()">✕</button>
        </div>
      </div>
      
      <div class="asistente-body" id="asistente-body">
        <div class="asistente-mensaje asistente-bot">
          <div class="asistente-burbuja">
            ¡Hola! 👋 Soy <b>Alya</b>, tu asistente de costos.<br><br>
            Puedo ayudarte con:<br>
            • 📊 <b>Análisis de food cost</b><br>
            • 💰 <b>Sugerencias de precios</b><br>
            • ⚠️ <b>Alertas de platos críticos</b><br>
            • 📈 <b>Recomendaciones de optimización</b><br><br>
            Escribe <b>/ayuda</b> para ver todos los comandos.
          </div>
        </div>
      </div>
      
      <div class="asistente-footer">
        <div class="asistente-sugerencias" id="asistente-sugerencias">
          <button class="asistente-sugerencia" onclick="window.asistente.enviarMensaje('/analisis')">📊 Análisis</button>
          <button class="asistente-sugerencia" onclick="window.asistente.enviarMensaje('/criticos')">⚠️ Críticos</button>
          <button class="asistente-sugerencia" onclick="window.asistente.enviarMensaje('/sugerencias')">💡 Tips</button>
          <button class="asistente-sugerencia" onclick="window.asistente.enviarMensaje('/ayuda')">❓ Ayuda</button>
        </div>
        <div class="asistente-input-row">
          <input type="text" class="asistente-input" id="asistente-input" 
                 placeholder="Escribe tu consulta..." 
                 onkeydown="if(event.key==='Enter')window.asistente.enviarMensaje()">
          <button class="asistente-send-btn" onclick="window.asistente.enviarMensaje()">📨</button>
        </div>
      </div>
    `;
    document.body.appendChild(chat);
  }
  
  // Abrir/cerrar chat
  function toggleChat() {
    estaAbierto = !estaAbierto;
    const chat = document.getElementById('asistente-chat');
    const btn = document.getElementById('asistente-btn');
    
    if (estaAbierto) {
      chat.classList.add('open');
      btn.classList.add('hidden');
      document.getElementById('asistente-input').focus();
    } else {
      chat.classList.remove('open');
      btn.classList.remove('hidden');
    }
  }
  
  // Enviar mensaje
  function enviarMensaje(texto) {
    const input = document.getElementById('asistente-input');
    const mensaje = texto || input.value.trim();
    
    if (!mensaje) return;
    
    // Agregar mensaje del usuario
    agregarMensaje('usuario', mensaje);
    
    // Limpiar input
    if (!texto) input.value = '';
    
    // Procesar y responder
    setTimeout(() => {
      const respuesta = procesarMensaje(mensaje);
      agregarMensaje('bot', respuesta);
      reproducirSonido();
    }, 600);
  }
  
  // Procesar mensaje y generar respuesta
  function procesarMensaje(mensaje) {
    const msg = mensaje.toLowerCase().trim();
    const cs = calc.calcAll();
    
    // Comandos
    if (msg.startsWith('/')) {
      return procesarComando(msg);
    }
    
    // Saludos
    if (msg.match(/hola|hey|buenos días|buenas tardes|buenas noches/)) {
      const hora = new Date().getHours();
      let saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';
      return `${saludo}! 👋 ¿En qué puedo ayudarte? Escribe <b>/ayuda</b> para ver los comandos disponibles.`;
    }
    
    // Preguntas sobre food cost
    if (msg.match(/food cost|fc|porcentaje|costo/)) {
      const afc = calc.avgFC(cs);
      const criticos = calc.countCritical(cs);
      return `📊 <b>Resumen de Food Cost:</b><br><br>
              • Food Cost promedio: <b>${(afc * 100).toFixed(1)}%</b><br>
              • Objetivo: <b><32%</b><br>
              • Platos críticos (>45%): <b>${criticos}</b><br>
              • Total platos: <b>${cs.length}</b><br><br>
              ${afc > 0.35 ? '⚠️ El FC promedio está elevado. Escribe <b>/sugerencias</b> para recomendaciones.' : '✅ El FC promedio está en rango saludable.'}`;
    }
    
    // Preguntas sobre precios
    if (msg.match(/precio|cuánto cobrar|valor|caro|barato/)) {
      const bm = calc.bestMargin(cs);
      return `💰 <b>Información de precios:</b><br><br>
              • Mejor margen: <b>${bm.nombre}</b> (${fmt(bm.mg)})<br>
              • Precio promedio: <b>${fmt(cs.reduce((a,c) => a + c.pv, 0) / cs.length)}</b><br>
              • Costo promedio: <b>${fmt(cs.reduce((a,c) => a + c.tc, 0) / cs.length)}</b><br><br>
              Escribe <b>/simular</b> para calcular el precio ideal de un plato.`;
    }
    
    // Preguntas sobre platos
    if (msg.match(/plato|receta|cuál|mejor|peor/)) {
      const bm = calc.bestMargin(cs);
      const peor = cs.reduce((a, c) => c.mg < a.mg ? c : a, cs[0]);
      return `🍽️ <b>Ranking rápido:</b><br><br>
              🏆 Mejor margen: <b>${bm.nombre}</b> (${fmt(bm.mg)})<br>
              ⚠️ Menor margen: <b>${peor.nombre}</b> (${fmt(peor.mg)})<br><br>
              Escribe <b>/analisis</b> para un análisis completo.`;
    }
    
    // Preguntas sobre la app
    if (msg.match(/cómo|como|ayuda|help|funciona|tutorial/)) {
      return `📚 <b>Guía rápida de Keiwok:</b><br><br>
              • <b>Dashboard:</b> Resumen general<br>
              • <b>Recetas:</b> Fichas técnicas con costos<br>
              • <b>Ingredientes:</b> Actualizar precios<br>
              • <b>Simulador:</b> Calcular precio ideal<br>
              • <b>Rentabilidad:</b> Rankings y benchmarks<br>
              • <b>Reportes:</b> Exportar PDF<br>
              • <b>Costeo Real:</b> Costo con energía y mano de obra<br><br>
              Escribe <b>/ayuda</b> para ver comandos.`;
    }
    
    // Respuesta por defecto
    return `No estoy seguro de entender. Prueba con:<br><br>
            • <b>/analisis</b> - Análisis completo<br>
            • <b>/criticos</b> - Platos con FC alto<br>
            • <b>/sugerencias</b> - Recomendaciones<br>
            • <b>/ayuda</b> - Todos los comandos<br><br>
            O pregúntame sobre <b>food cost</b>, <b>precios</b> o <b>cómo usar la app</b>.`;
  }
  
  // Procesar comandos con /
  function procesarComando(cmd) {
    const cs = calc.calcAll();
    
    switch(cmd) {
      case '/ayuda':
        return `🤖 <b>Comandos disponibles:</b><br><br>
                📊 <b>/analisis</b> - Análisis completo de costos<br>
                ⚠️ <b>/criticos</b> - Platos con food cost alto<br>
                💡 <b>/sugerencias</b> - Recomendaciones<br>
                💰 <b>/simular</b> - Simulador de precios<br>
                📈 <b>/top</b> - Top 5 mejores márgenes<br>
                🔍 <b>/buscar [nombre]</b> - Buscar plato<br>
                🗑️ <b>/limpiar</b> - Limpiar chat<br><br>
                También podés preguntarme cosas como:<br>
                "¿Cuál es mi food cost?"<br>
                "¿Qué plato tiene mejor margen?"`;
      
      case '/analisis':
        const afc = calc.avgFC(cs);
        const criticos = calc.countCritical(cs);
        const bm = calc.bestMargin(cs);
        return `📊 <b>Análisis completo:</b><br><br>
                📋 Total platos: <b>${cs.length}</b><br>
                📊 Food Cost prom.: <b>${(afc * 100).toFixed(1)}%</b><br>
                🏆 Mejor margen: <b>${bm.nombre}</b> (${fmt(bm.mg)})<br>
                ⚠️ Platos críticos: <b>${criticos}</b><br>
                💰 Precio prom.: <b>${fmt(cs.reduce((a,c) => a + c.pv, 0) / cs.length)}</b><br><br>
                ${afc > 0.35 ? '⚠️ El FC está alto. Escribe <b>/sugerencias</b>' : '✅ Todo en orden.'}`;
      
      case '/criticos':
        const crits = cs.filter(c => c.fc > 0.40).sort((a, b) => b.fc - a.fc);
        if (crits.length === 0) return '✅ No hay platos críticos. Todos están por debajo del 40% de food cost.';
        return `⚠️ <b>Platos con food cost elevado:</b><br><br>` +
          crits.slice(0, 5).map(c => 
            `• <b>${c.nombre}</b>: ${(c.fc * 100).toFixed(1)}% (${fmt(c.pv)})`
          ).join('<br>') +
          `<br><br>Recomendación: subir precios o revisar costos de ingredientes.`;
      
      case '/sugerencias':
        const altoFC = cs.filter(c => c.fc > 0.35).length;
        let sugerencias = '💡 <b>Recomendaciones:</b><br><br>';
        
        if (altoFC > 5) {
          sugerencias += `⚠️ ${altoFC} platos superan el 35% de FC.<br>• Revisa los precios de ingredientes principales<br>• Considera aumentar precios de venta<br>• Optimiza las recetas base<br><br>`;
        }
        
        // Ingredientes más usados en platos críticos
        const criticosIngs = cs.filter(c => c.fc > 0.40);
        if (criticosIngs.length > 0) {
          sugerencias += `🔍 <b>Platos a revisar:</b><br>`;
          criticosIngs.slice(0, 3).forEach(c => {
            sugerencias += `• ${c.nombre}: subir de ${fmt(c.pv)} a ${fmt(c.tc / 0.32)} (FC 32%)<br>`;
          });
        }
        
        sugerencias += `<br>✅ <b>Tips generales:</b><br>• Negocia con proveedores cada 3 meses<br>• Revisa los precios de proteínas semanalmente<br>• Usa el simulador antes de crear un plato nuevo`;
        
        return sugerencias;
      
      case '/simular':
        return `💰 Abre la sección <b>Simulador</b> en el menú lateral para calcular el precio ideal de un plato nuevo.<br><br>
                Fórmula rápida:<br>
                <b>Precio = Costo total / 0.32</b><br><br>
                Ejemplo: Si tu plato cuesta $3,200:<br>
                Precio mínimo = $3,200 / 0.32 = <b>$10,000</b>`;
      
      case '/top':
        const top5 = cs.sort((a, b) => b.mg - a.mg).slice(0, 5);
        return `🏆 <b>Top 5 mejores márgenes:</b><br><br>` +
          top5.map((c, i) => 
            `${i + 1}. <b>${c.nombre}</b>: ${fmt(c.mg)} (FC: ${(c.fc * 100).toFixed(1)}%)`
          ).join('<br>');
      
      case '/limpiar':
        limpiarChat();
        return 'Chat limpiado ✅';
      
      default:
        if (cmd.startsWith('/buscar ')) {
          const query = cmd.replace('/buscar ', '');
          const resultados = cs.filter(c => c.nombre.toLowerCase().includes(query));
          if (resultados.length === 0) return `No encontré platos con "${query}".`;
          return `🔍 <b>Resultados para "${query}":</b><br><br>` +
            resultados.slice(0, 5).map(c => 
              `• <b>${c.nombre}</b> - ${fmt(c.pv)} (FC: ${(c.fc * 100).toFixed(1)}%)`
            ).join('<br>');
        }
        return `Comando no reconocido. Escribe <b>/ayuda</b> para ver la lista.`;
    }
  }
  
  // Agregar mensaje al chat
  function agregarMensaje(tipo, texto) {
    const body = document.getElementById('asistente-body');
    if (!body) return;
    
    const div = document.createElement('div');
    div.className = `asistente-mensaje asistente-${tipo}`;
    div.innerHTML = `<div class="asistente-burbuja">${texto}</div>`;
    
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    
    // Guardar en historial
    historialChat.push({ tipo, texto, hora: new Date().toISOString() });
    if (historialChat.length > 50) historialChat.shift();
  }
  
  // Limpiar chat
  function limpiarChat() {
    historialChat = [];
    const body = document.getElementById('asistente-body');
    if (body) {
      body.innerHTML = `
        <div class="asistente-mensaje asistente-bot">
          <div class="asistente-burbuja">Chat limpiado. ¿En qué puedo ayudarte?</div>
        </div>`;
    }
  }
  
  // Reproducir sonido sutil
  function reproducirSonido() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 800;
      gain.gain.value = 0.05;
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch(e) {}
  }
  
  // Cargar historial (solo de esta sesión)
  function cargarHistorial() {
    // El historial se mantiene en memoria durante la sesión
  }
  
  return {
    init,
    toggleChat,
    enviarMensaje,
    limpiarChat,
    procesarMensaje
  };
})();

// Auto-inicializar
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => window.asistente.init(), 1000);
});