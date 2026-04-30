// ════════════════════════════════════════════════
// DATA.JS — Datos maestros de la aplicación
// ════════════════════════════════════════════════

window.data = (function() {

  // ══════════════════════════════════════════════
  // INGREDIENTES (51 ítems con precios reales)
  // ══════════════════════════════════════════════
  const ING_DEF = [
    // PROTEÍNAS MAR
    { id: "salmon", name: "Salmón fresco", unit: "kg", unitR: "gr", factor: 1000, price: 12078 },
    { id: "camecuad", name: "Camarón 36/40 (ecuatoriano)", unit: "kg", unitR: "gr", factor: 1000, price: 8000 },
    { id: "camfuray", name: "Camarón furay (21/25)", unit: "kg", unitR: "gr", factor: 1000, price: 16000 },
    { id: "atun", name: "Atún fresco", unit: "kg", unitR: "gr", factor: 1000, price: 14000 },
    { id: "pulpo", name: "Pulpo cocido", unit: "kg", unitR: "gr", factor: 1000, price: 12000 },
    { id: "kanikama", name: "Kanikama (surimi)", unit: "kg", unitR: "gr", factor: 1000, price: 3800 },
    { id: "ostiones", name: "Ostiones", unit: "kg", unitR: "gr", factor: 1000, price: 14000 },
    { id: "choritos", name: "Choritos/Macha", unit: "kg", unitR: "gr", factor: 1000, price: 3800 },
    { id: "calamar", name: "Calamar", unit: "kg", unitR: "gr", factor: 1000, price: 1884 },
    { id: "langostino", name: "Langostino", unit: "kg", unitR: "gr", factor: 1000, price: 36000 },

    // PROTEÍNAS TIERRA
    { id: "pollo", name: "Pechuga de pollo", unit: "kg", unitR: "gr", factor: 1000, price: 5200 },
    { id: "lomo", name: "Lomo liso (res)", unit: "kg", unitR: "gr", factor: 1000, price: 17048 },
    { id: "cerdo", name: "Carne de cerdo molida", unit: "kg", unitR: "gr", factor: 1000, price: 9990 },
    { id: "resmolida", name: "Carne de res molida", unit: "kg", unitR: "gr", factor: 1000, price: 11990 },

    // ARROCES Y PASTAS
    { id: "arrozsushi", name: "Arroz calrose (sushi)", unit: "kg", unitR: "gr", factor: 1000, price: 1730 },
    { id: "arrozb", name: "Arroz blanco cocido", unit: "kg", unitR: "gr", factor: 1000, price: 900 },
    { id: "fideos", name: "Fideos ramen (precocidos)", unit: "kg", unitR: "gr", factor: 1000, price: 2500 },
    { id: "fettuccini", name: "Pasta fettuccini seca", unit: "kg", unitR: "gr", factor: 1000, price: 5380 },
    { id: "tapagyoza", name: "Tapas de gyoza", unit: "paq50", unitR: "und", factor: 50, price: 5000 },

    // SALSAS Y BASES (preparadas en cocina)
    { id: "misura", name: "Misura (aderezo shari)", unit: "lt", unitR: "ml", factor: 1000, price: 1200 },
    { id: "lechtigre", name: "Leche de tigre", unit: "lt", unitR: "ml", factor: 1000, price: 2500 },
    { id: "salsaace", name: "Salsa acevichada", unit: "lt", unitR: "ml", factor: 1000, price: 3500 },
    { id: "salsahua", name: "Salsa huancaína", unit: "kg", unitR: "gr", factor: 1000, price: 3000 },
    { id: "mantbata", name: "Mantequilla batayaki", unit: "kg", unitR: "gr", factor: 1000, price: 7000 },
    { id: "fondococ", name: "Fondo de cocina/verduras", unit: "lt", unitR: "ml", factor: 1000, price: 800 },

    // SALSAS COMERCIALES
    { id: "soya", name: "Salsa soya", unit: "lt", unitR: "ml", factor: 1000, price: 3132 },
    { id: "mayo", name: "Mayonesa japonesa Kraft", unit: "kg", unitR: "gr", factor: 1000, price: 5635 },
    { id: "sriracha", name: "Sriracha", unit: "lt", unitR: "ml", factor: 1000, price: 12733 },
    { id: "sweetchili", name: "Salsa sweet chili", unit: "lt", unitR: "ml", factor: 1000, price: 3200 },
    { id: "mirin", name: "Mirin", unit: "lt", unitR: "ml", factor: 1000, price: 6000 },
    { id: "sake", name: "Sake de cocina", unit: "lt", unitR: "ml", factor: 1000, price: 5000 },
    { id: "teriyaki", name: "Salsa teriyaki", unit: "lt", unitR: "ml", factor: 1000, price: 3511 },
    { id: "salsaost", name: "Salsa de ostras", unit: "lt", unitR: "ml", factor: 1000, price: 34522 },
    { id: "chimichurri", name: "Chimichurri", unit: "lt", unitR: "ml", factor: 1000, price: 2500 },
    { id: "aceitunas", name: "Aceitunas negras", unit: "kg", unitR: "gr", factor: 1000, price: 5000 },

    // LÁCTEOS Y GRASAS
    { id: "qcrema", name: "Queso crema", unit: "kg", unitR: "gr", factor: 1000, price: 7352 },
    { id: "mantequilla", name: "Mantequilla sin sal", unit: "kg", unitR: "gr", factor: 1000, price: 11000 },
    { id: "crema", name: "Crema de leche", unit: "lt", unitR: "ml", factor: 1000, price: 4900 },
    { id: "lecheenv", name: "Leche evaporada", unit: "lt", unitR: "ml", factor: 1000, price: 5117 },
    { id: "lecheent", name: "Leche entera", unit: "lt", unitR: "ml", factor: 1000, price: 1487 },
    { id: "qfresco", name: "Queso fresco", unit: "kg", unitR: "gr", factor: 1000, price: 4500 },
    { id: "parmesano", name: "Queso parmesano", unit: "kg", unitR: "gr", factor: 1000, price: 20000 },

    // VERDURAS Y FRESCOS
    { id: "palta", name: "Palta", unit: "kg", unitR: "gr", factor: 1000, price: 5500 },
    { id: "cebollin", name: "Cebollín / ciboulette", unit: "atado", unitR: "gr", factor: 100, price: 800 },
    { id: "cebmorada", name: "Cebolla morada", unit: "kg", unitR: "gr", factor: 1000, price: 800 },
    { id: "pepino", name: "Pepino", unit: "kg", unitR: "gr", factor: 1000, price: 840 },
    { id: "pimenton", name: "Pimentón", unit: "kg", unitR: "gr", factor: 1000, price: 3300 },
    { id: "tomatechr", name: "Tomate cherry", unit: "kg", unitR: "gr", factor: 1000, price: 7200 },
    { id: "apio", name: "Apio", unit: "kg", unitR: "gr", factor: 1000, price: 1500 },
    { id: "limon", name: "Limón sutil (jugo)", unit: "lt", unitR: "ml", factor: 1000, price: 2500 },
    { id: "jengibre", name: "Jengibre fresco", unit: "kg", unitR: "gr", factor: 1000, price: 3500 },
    { id: "ajiamar", name: "Pasta ají amarillo", unit: "kg", unitR: "gr", factor: 1000, price: 2500 },
    { id: "cilantro", name: "Cilantro", unit: "atado", unitR: "gr", factor: 80, price: 8000 },
    { id: "ajoprep", name: "Ajo picado/en polvo", unit: "kg", unitR: "gr", factor: 1000, price: 4000 },
    { id: "papafrita", name: "Papas fritas", unit: "kg", unitR: "gr", factor: 1000, price: 1892 },
    { id: "papacam", name: "Papa camote hilo", unit: "kg", unitR: "gr", factor: 1000, price: 2500 },
    { id: "choclo", name: "Choclo peruano cocido", unit: "kg", unitR: "gr", factor: 1000, price: 3500 },
    { id: "canchita", name: "Maíz canchita", unit: "kg", unitR: "gr", factor: 1000, price: 6900 },
    { id: "shiitake", name: "Hongo shiitake", unit: "kg", unitR: "gr", factor: 1000, price: 5200 },
    { id: "col", name: "Col/repollo", unit: "kg", unitR: "gr", factor: 1000, price: 5400 },
    { id: "zanahoria", name: "Zanahoria", unit: "kg", unitR: "gr", factor: 1000, price: 2000 },

    // ALGAS Y JAPONES
    { id: "nori", name: "Alga nori", unit: "paq50", unitR: "und", factor: 50, price: 6500 },
    { id: "masago", name: "Masago", unit: "kg", unitR: "gr", factor: 1000, price: 41650 },
    { id: "sesamo", name: "Sésamo mixto", unit: "kg", unitR: "gr", factor: 1000, price: 8000 },
    { id: "kombu", name: "Alga kombu", unit: "kg", unitR: "gr", factor: 1000, price: 42840 },
    { id: "katsuob", name: "Katsuobushi", unit: "kg", unitR: "gr", factor: 1000, price: 65000 },
    { id: "furikake", name: "Furikake de bonito", unit: "kg", unitR: "gr", factor: 1000, price: 20000 },
    { id: "quinuapop", name: "Quinua pop", unit: "kg", unitR: "gr", factor: 1000, price: 12000 },
    { id: "togadashi", name: "Togadashi (7 especias)", unit: "kg", unitR: "gr", factor: 1000, price: 20111 },
    { id: "wasabi", name: "Wasabi", unit: "kg", unitR: "gr", factor: 1000, price: 8925 },

    // ACEITES, APANADOS Y SECOS
    { id: "panko", name: "Panko", unit: "kg", unitR: "gr", factor: 1000, price: 2350 },
    { id: "tempurah", name: "Batido/harina tempura", unit: "kg", unitR: "gr", factor: 1000, price: 2915 },
    { id: "harina", name: "Harina común", unit: "kg", unitR: "gr", factor: 1000, price: 900 },
    { id: "aceitesesamo", name: "Aceite de sésamo", unit: "lt", unitR: "ml", factor: 1000, price: 14615 },
    { id: "aceiteveg", name: "Aceite vegetal", unit: "lt", unitR: "ml", factor: 1000, price: 2499 },
    { id: "aceitrufa", name: "Aceite de trufa", unit: "lt", unitR: "ml", factor: 1000, price: 35000 },
    { id: "vinobl", name: "Vino blanco de cocina", unit: "lt", unitR: "ml", factor: 1000, price: 1995 },
    { id: "aceto", name: "Aceto balsámico", unit: "lt", unitR: "ml", factor: 1000, price: 6000 },
    { id: "azucar", name: "Azúcar", unit: "kg", unitR: "gr", factor: 1000, price: 900 },
    { id: "sal", name: "Sal fina", unit: "kg", unitR: "gr", factor: 1000, price: 400 },
    { id: "ajinomoto", name: "Ajinomoto", unit: "kg", unitR: "gr", factor: 1000, price: 3500 },
    { id: "galletasod", name: "Galletas de soda", unit: "kg", unitR: "gr", factor: 1000, price: 990 },
    { id: "vinagre", name: "Vinagre de manzana", unit: "lt", unitR: "ml", factor: 1000, price: 2500 },
    { id: "huevo", name: "Huevo", unit: "docena", unitR: "und", factor: 12, price: 300 },
    { id: "insumos", name: "Insumos / packaging", unit: "global", unitR: "uso", factor: 1, price: 500 },
  ];

  // ══════════════════════════════════════════════
  // RECETAS (estructura base para cargar)
  // Formato: [nombre, categoría, porciones, [ [idIng, cantidad, label], ... ], otrosInsumos, precioVenta]
  // ══════════════════════════════════════════════
  const REC_DEF = [
    // ══ BASES Y SALSAS ══
    ["Misura (aderezo shari)", "Bases", 10, [
      ["azucar", 5000, "Azúcar"], ["vinagre", 5000, "Vinagre de manzana"], ["sal", 50, "Sal fina"],
      ["kombu", 25, "Alga kombu"], ["limon", 270, "Jugo lima sutil"], ["limon", 350, "Jugo naranja"],
      ["ajinomoto", 80, "Ajinomoto"], ["jengibre", 30, "Jengibre rallado"]
    ], 500, 0],
    ["Shari (arroz de sushi)", "Bases", 4, [
      ["arrozsushi", 3000, "Arroz calrose"], ["misura", 750, "Misura"]
    ], 200, 0],
    ["Salsa Acevichada", "Bases", 1, [
      ["lechtigre", 500, "Leche de tigre base"], ["ajiamar", 100, "Pasta ají amarillo"],
      ["lecheenv", 80, "Leche evaporada"], ["limon", 30, "Jugo limón sutil"]
    ], 150, 0],
    ["Salsa Huancaína", "Bases", 1, [
      ["qfresco", 200, "Queso fresco"], ["ajiamar", 100, "Pasta ají amarillo"],
      ["aceiteveg", 100, "Aceite vegetal"], ["lecheent", 80, "Leche entera"],
      ["galletasod", 20, "Galletas de soda"]
    ], 100, 0],
    ["Mantequilla Batayaki", "Bases", 1, [
      ["mantequilla", 250, "Mantequilla sin sal pomada"], ["soya", 30, "Salsa soya"],
      ["mirin", 20, "Mirin"], ["sake", 10, "Sake de cocina"],
      ["jengibre", 5, "Jengibre rallado"], ["ajoprep", 5, "Ajo en polvo"],
      ["cebollin", 10, "Ciboulette picado"]
    ], 200, 0],
    ["Leche de Tigre", "Bases", 1, [
      ["limon", 500, "Jugo limón sutil fresco"], ["apio", 100, "Apio picado"],
      ["cebmorada", 80, "Cebolla morada"], ["jengibre", 30, "Jengibre fresco"],
      ["ajiamar", 20, "Ají amarillo sin pepas"], ["cilantro", 10, "Cilantro"]
    ], 400, 0],

    // ══ PASTAS Y WOK ══
    ["Fettuccini Huancaína y Lomo", "Pastas", 1, [
      ["fettuccini", 80, "Pasta fettuccini seca"], ["lomo", 200, "Lomo de res en tiras"],
      ["salsahua", 30, "Salsa huancaína"], ["ajiamar", 10, "Pasta ají amarillo"],
      ["cebmorada", 60, "Cebolla morada"], ["pimenton", 40, "Pimentón"],
      ["tomatechr", 40, "Tomate cherry"], ["soya", 10, "Salsa soya"],
      ["fondococ", 50, "Fondo de cocina"]
    ], 900, 11900],
    ["Fettuccini Nikkei", "Pastas", 1, [
      ["fettuccini", 100, "Pasta fettuccini seca"], ["camecuad", 115, "Camarón 36/40 precocido"],
      ["choritos", 50, "Choritos"], ["choritos", 130, "Almejas/Macha"],
      ["ostiones", 8, "Ostiones (unid)"], ["crema", 80, "Crema de leche"],
      ["mantequilla", 15, "Mantequilla"], ["vinobl", 50, "Vino blanco cocina"],
      ["cebollin", 15, "Cebollín"], ["aceto", 10, "Aceto balsámico"]
    ], 1200, 13900],

    // ══ ARROCES ══
    ["Ki-Ebi Kei Wok", "Arroces", 1, [
      ["arrozb", 200, "Arroz blanco cocido"], ["camecuad", 270, "Camarón 36/40"],
      ["pulpo", 35, "Pulpo cocido"], ["salsahua", 30, "Salsa huancaína"],
      ["ajiamar", 10, "Pasta ají amarillo"], ["mantequilla", 25, "Mantequilla"],
      ["lecheent", 80, "Leche entera"], ["vinobl", 30, "Vino blanco"],
      ["cebollin", 15, "Cebollín"], ["fondococ", 50, "Fondo de cocina"]
    ], 1100, 12900],
    ["Cremoso de Mariscos", "Arroces", 1, [
      ["arrozb", 200, "Arroz blanco cocido"], ["camecuad", 135, "Camarón 36/40"],
      ["ostiones", 200, "Ostiones"], ["pulpo", 30, "Pulpo cocido"],
      ["crema", 80, "Crema de leche"], ["mantequilla", 25, "Mantequilla"],
      ["vinobl", 30, "Vino blanco"], ["choritos", 60, "Choritos en concha"],
      ["cebollin", 15, "Cebollín"], ["mantbata", 15, "Mantequilla batayaki"],
      ["katsuob", 3, "Katsuobushi"], ["fondococ", 50, "Fondo verduras"]
    ], 1400, 14900],
    ["Arroz Frito Keiwok", "Arroces", 1, [
      ["arrozb", 250, "Arroz blanco cocido"], ["cebollin", 30, "Cebollín"],
      ["pimenton", 50, "Pimentón"], ["soya", 10, "Salsa soya"],
      ["aceitesesamo", 5, "Aceite de sésamo"], ["sesamo", 5, "Sésamo mixto"],
      ["insumos", 1, "Proteína a elección"]
    ], 700, 6500],

    // ══ FONDOS / PLATOS DE FONDO ══
    ["Lomo Saltado", "Fondos", 1, [
      ["lomo", 200, "Lomo liso en tiras"], ["arrozb", 100, "Arroz blanco cocido"],
      ["papafrita", 200, "Papas fritas"], ["cebmorada", 120, "Cebolla morada"],
      ["pimenton", 50, "Pimentón"], ["cebollin", 30, "Cebollín"],
      ["tomatechr", 60, "Tomate cherry"], ["soya", 15, "Salsa soya"],
      ["salsaost", 10, "Salsa de ostras"], ["sesamo", 5, "Sésamo mixto"]
    ], 900, 11900],
    ["Ramen Tonkatsu", "Fondos", 1, [
      ["fondococ", 250, "Fondo ramen (congelado)"], ["fideos", 100, "Fideos ramen"],
      ["cerdo", 80, "Cerdo para ramen"], ["huevo", 1, "Ajitamago (huevo marinado)"],
      ["shiitake", 20, "Shiitake"], ["tomatechr", 30, "Tomate cherry"],
      ["cebollin", 15, "Cebollín"], ["nori", 1, "Alga nori (hoja)"],
      ["soya", 15, "Salsa soya"], ["insumos", 1, "Salsa tonkatsu"]
    ], 900, 10900],
    ["Salmón Batayaki con Arroz", "Fondos", 1, [
      ["salmon", 200, "Salmón con piel"], ["arrozb", 200, "Arroz blanco cocido"],
      ["cebmorada", 120, "Cebolla morada"], ["pimenton", 50, "Pimentón"],
      ["cebollin", 30, "Cebollín"], ["mantequilla", 20, "Mantequilla"],
      ["crema", 60, "Crema de leche"], ["vinobl", 40, "Vino blanco"],
      ["mantbata", 20, "Mantequilla batayaki"], ["fondococ", 50, "Fondo verduras"]
    ], 1100, 13900],
    ["Pollo Spicy Keiwok", "Fondos", 1, [
      ["pollo", 250, "Pechuga de pollo en trozos"], ["tempurah", 40, "Batido tempura"],
      ["insumos", 1, "Salsa chicken spicy"], ["sesamo", 5, "Sésamo mixto"],
      ["cebollin", 10, "Ciboulette"], ["togadashi", 2, "Togadashi (opcional)"]
    ], 700, 7500],
    ["Fideos Keiwok", "Fondos", 1, [
      ["fideos", 100, "Fideos ramen precocidos"], ["pimenton", 50, "Pimentón"],
      ["cebollin", 30, "Cebollín"], ["soya", 10, "Salsa soya"],
      ["aceitesesamo", 5, "Aceite de sésamo"], ["sesamo", 5, "Sésamo mixto"],
      ["insumos", 1, "Proteína a elección"]
    ], 700, 6500],

    // ══ CEVICHES ══
    ["Ceviche Keiwok", "Ceviches", 1, [
      ["salmon", 150, "Salmón en cubos"], ["atun", 100, "Atún en cubos"],
      ["pulpo", 50, "Pulpo cocido"], ["camecuad", 115, "Camarón 36/40"],
      ["cebmorada", 100, "Cebolla morada"], ["pimenton", 30, "Pimentón"],
      ["pepino", 60, "Pepino"], ["limon", 360, "Jugo limón sutil"],
      ["lechtigre", 80, "Leche de tigre"], ["ajiamar", 15, "Pasta ají amarillo"],
      ["lecheenv", 30, "Leche evaporada"], ["palta", 60, "Palta (decoración)"],
      ["camfuray", 60, "Camarón furai (decoración)"], ["furikake", 3, "Furikake de bonito"]
    ], 1800, 14900],
    ["Ceviche de Salmón", "Ceviches", 1, [
      ["salmon", 200, "Salmón en cubos"], ["limon", 360, "Jugo limón sutil"],
      ["cebmorada", 100, "Cebolla morada"], ["pimenton", 30, "Pimentón"],
      ["pepino", 30, "Pepino"], ["lechtigre", 60, "Leche de tigre"],
      ["ajiamar", 15, "Pasta ají amarillo"], ["lecheenv", 20, "Leche evaporada"],
      ["palta", 60, "Palta (decoración)"], ["togadashi", 2, "Togadashi"]
    ], 1000, 9500],
    ["Ceviche Peruano", "Ceviches", 1, [
      ["salmon", 200, "Salmón en cubos"], ["limon", 360, "Jugo limón sutil"],
      ["cebmorada", 100, "Cebolla morada"], ["pimenton", 30, "Pimentón"],
      ["pepino", 30, "Pepino"], ["canchita", 40, "Canchita"],
      ["choclo", 40, "Choclo peruano cocido"], ["papacam", 25, "Papa camote hilo"],
      ["lechtigre", 60, "Leche de tigre"], ["ajiamar", 15, "Pasta ají amarillo"],
      ["lecheenv", 20, "Leche evaporada"], ["togadashi", 2, "Togadashi"]
    ], 1200, 11500],

    // ══ TIRADITOS ══
    ["Tiradito de Salmón", "Tiraditos", 1, [
      ["salmon", 200, "Filete de salmón laminado fino"], ["lechtigre", 60, "Leche de tigre"],
      ["salsaace", 40, "Salsa acevichada"], ["palta", 60, "Palta en láminas"],
      ["cebmorada", 30, "Cebolla morada juliana"], ["ajiamar", 10, "Ají amarillo en tiras"],
      ["parmesano", 10, "Queso parmesano rallado"]
    ], 800, 10900],
    ["Tiradito de Pulpo al Olivo", "Tiraditos", 1, [
      ["pulpo", 150, "Pulpo cocido laminado"], ["aceitunas", 80, "Mayonesa al olivo negro"],
      ["lechtigre", 40, "Leche de tigre"], ["aceitunas", 20, "Aceitunas negras decoración"],
      ["ajiamar", 10, "Ají amarillo en tiras"], ["cebollin", 10, "Ciboulette picado"]
    ], 900, 10900],

    // ══ ENTRADAS ══
    ["Camarón Furai", "Entradas", 1, [
      ["camfuray", 100, "Colas camarón 21/25 (5 ud)"], ["tempurah", 30, "Batido tempura"],
      ["panko", 30, "Panko"], ["salsaace", 40, "Salsa acevichada"],
      ["sriracha", 5, "Sriracha"]
    ], 800, 6000],
    ["Aros de Calamar Apanados", "Entradas", 1, [
      ["calamar", 100, "Aros de calamar limpios (5 ud)"], ["tempurah", 25, "Batido tempura"],
      ["panko", 25, "Panko"], ["salsaace", 40, "Salsa acevichada"],
      ["sriracha", 5, "Sriracha"]
    ], 700, 4000],
    ["Gyoza Vegetariana", "Entradas", 1, [
      ["tapagyoza", 12, "Tapas de gyoza (12 ud)"], ["col", 100, "Col/repollo picado fino"],
      ["zanahoria", 50, "Zanahoria rallada"], ["cebollin", 30, "Cebollín picado"],
      ["shiitake", 20, "Shiitake picado"], ["soya", 10, "Salsa soya"],
      ["aceitesesamo", 5, "Aceite de sésamo"], ["jengibre", 5, "Jengibre rallado"],
      ["insumos", 1, "Salsa ponzu/dipping"]
    ], 1200, 7100],
    ["Gyoza de Cerdo", "Entradas", 1, [
      ["tapagyoza", 12, "Tapas de gyoza (12 ud)"], ["cerdo", 150, "Carne cerdo molida"],
      ["col", 50, "Col picada"], ["cebollin", 20, "Cebollín"],
      ["soya", 10, "Salsa soya"], ["aceitesesamo", 5, "Aceite de sésamo"],
      ["jengibre", 5, "Jengibre rallado"], ["ajoprep", 3, "Ajo picado"],
      ["insumos", 1, "Salsa ponzu/dipping"]
    ], 1300, 7100],
    ["Gyoza de Res", "Entradas", 1, [
      ["tapagyoza", 12, "Tapas de gyoza (12 ud)"], ["resmolida", 150, "Carne res molida"],
      ["col", 50, "Col picada"], ["cebollin", 20, "Cebollín"],
      ["soya", 10, "Salsa soya"], ["aceitesesamo", 5, "Aceite de sésamo"],
      ["jengibre", 5, "Jengibre rallado"], ["ajoprep", 3, "Ajo picado"],
      ["ajiamar", 5, "Pasta ají amarillo"], ["insumos", 1, "Salsa ponzu"]
    ], 1400, 7100],
    ["Gyoza Mar y Tierra", "Entradas", 1, [
      ["tapagyoza", 12, "Tapas de gyoza (12 ud)"], ["cerdo", 80, "Cerdo molido"],
      ["camecuad", 70, "Camarón picado fino"], ["col", 40, "Col picada"],
      ["cebollin", 20, "Cebollín"], ["soya", 10, "Salsa soya"],
      ["aceitesesamo", 5, "Aceite de sésamo"], ["jengibre", 5, "Jengibre rallado"],
      ["insumos", 1, "Salsa ponzu"]
    ], 1500, 7100],

    // ══ GOHAN BOWLS ══
    ["Gohan Bowl Camarón", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["camfuray", 150, "Camarón furai (6 ud)"],
      ["shiitake", 20, "Hongo shiitake"], ["palta", 80, "Palta en láminas"],
      ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["sesamo", 5, "Sésamo mixto"], ["panko", 20, "Panko apanado"],
      ["tempurah", 20, "Batido tempura"]
    ], 900, 7500],
    ["Gohan Bowl Pollo", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["pollo", 150, "Pechuga pollo tempura"],
      ["shiitake", 20, "Hongo shiitake"], ["palta", 80, "Palta"],
      ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["sesamo", 5, "Sésamo mixto"], ["tempurah", 30, "Batido tempura"]
    ], 700, 6500],
    ["Gohan Bowl Pollo-Camarón", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["pollo", 80, "Pollo en tempura"],
      ["camfuray", 60, "Camarón furai (4 ud)"], ["shiitake", 20, "Shiitake"],
      ["palta", 80, "Palta"], ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["sesamo", 5, "Sésamo mixto"], ["tempurah", 30, "Tempura"], ["panko", 20, "Panko"]
    ], 1100, 8100],
    ["Gohan Bowl Salmón", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["salmon", 100, "Salmón crudo o tempura"],
      ["shiitake", 20, "Shiitake"], ["palta", 80, "Palta"],
      ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["sesamo", 5, "Sésamo mixto"], ["insumos", 1, "Aliño ceviche si crudo"]
    ], 900, 7500],
    ["Gohan Bowl Shiitake", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["shiitake", 150, "Shiitake salteado"],
      ["palta", 80, "Palta"], ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["soya", 10, "Salsa soya"], ["sesamo", 5, "Sésamo mixto"]
    ], 700, 6000],
    ["Gohan Bowl Kanikama", "Gohan Bowls", 1, [
      ["arrozsushi", 160, "Shari (arroz de sushi)"], ["kanikama", 100, "Kanikama condimentado"],
      ["shiitake", 20, "Shiitake"], ["palta", 80, "Palta"],
      ["cebollin", 30, "Cebollín"], ["qcrema", 50, "Queso crema"],
      ["mayo", 20, "Mayonesa"], ["sriracha", 10, "Sriracha"], ["sesamo", 5, "Sésamo"]
    ], 600, 6000],

    // ══ SUSHI - GUNKAN ══
    ["Gunkan Acevichado", "Sushi Gunkan", 1, [
      ["arrozsushi", 120, "Shari (20g x 6 piezas)"], ["nori", 2, "Alga nori en tiras"],
      ["camecuad", 80, "Tartar de camarón"], ["salsaace", 30, "Salsa acevichada"],
      ["quinuapop", 5, "Quinua pop"], ["papacam", 10, "Papa camote hilo"],
      ["mayo", 10, "Mayonesa Kraft"], ["sriracha", 5, "Sriracha"]
    ], 900, 7500],
    ["Gunkan Furai", "Sushi Gunkan", 1, [
      ["arrozsushi", 120, "Shari (20g x 6 piezas)"], ["nori", 2, "Alga nori en tiras"],
      ["camfuray", 70, "Camarón furai (7 ud)"], ["ajiamar", 10, "Pasta ají amarillo"],
      ["teriyaki", 10, "Salsa teriyaki"], ["cebollin", 10, "Aros cebollín"]
    ], 800, 7500],

    // ══ SUSHI - NIGIRI ══
    ["Nigiri Salmón Batayaki Parmesano", "Sushi Nigiri", 1, [
      ["arrozsushi", 60, "Shari (30g x 2 piezas)"], ["salmon", 60, "Salmón laminado"],
      ["mantbata", 15, "Mantequilla batayaki"], ["tomatechr", 20, "Tomate cherry asado"],
      ["lechtigre", 10, "Leche de tigre"], ["parmesano", 10, "Parmesano rallado"]
    ], 600, 5500],

    // ══ ROLLS CLÁSICOS ══
    ["Avocado Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camecuad", 80, "Camarón (relleno)"], ["cebollin", 40, "Cebollín"],
      ["palta", 60, "Palta (cobertura laminada)"], ["quinuapop", 1, "Quinua pop"]
    ], 700, 6200],
    ["Ebi California Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camecuad", 85, "Camarón (relleno)"], ["palta", 40, "Palta"],
      ["sesamo", 40, "Sésamo negro (exterior)"], ["masago", 10, "Masago"]
    ], 800, 7100],
    ["California Sake", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 45, "Salmón (relleno)"], ["palta", 40, "Palta"],
      ["sesamo", 40, "Sésamo mixto (exterior)"]
    ], 650, 5700],
    ["California Tuna", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["atun", 80, "Atún (relleno)"], ["palta", 40, "Palta"],
      ["sesamo", 40, "Sésamo mixto (exterior)"]
    ], 600, 5500],
    ["Cheese Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["pollo", 100, "Pollo (relleno)"], ["palta", 40, "Palta"],
      ["qcrema", 80, "Queso crema (cobertura)"]
    ], 600, 5200],
    ["Sake Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 80, "Salmón (relleno)"], ["qcrema", 40, "Queso crema"],
      ["pepino", 30, "Pepino"], ["sesamo", 40, "Sésamo mixto"]
    ], 650, 5900],
    ["Midori Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["pepino", 50, "Pepino (relleno)"], ["palta", 40, "Palta"],
      ["cebollin", 30, "Ciboulette (cobertura)"], ["insumos", 1, "Salsa verde"]
    ], 500, 5500],
    ["Massago Spicy Roll", "Rolls", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camecuad", 80, "Camarón o salmón"], ["palta", 40, "Palta"],
      ["sesamo", 40, "Sésamo mixto"], ["masago", 20, "Masago"],
      ["mayo", 15, "Mayo spicy (mayo+sriracha)"]
    ], 900, 8000],
    ["Maki Tako (Hosomaki)", "Rolls", 1, [
      ["arrozsushi", 80, "Shari (¼ hoja)"], ["nori", 1, "Alga nori (¼ hoja)"],
      ["pulpo", 60, "Pulpo cocido en tiras"], ["pepino", 20, "Pepino (opcional)"],
      ["insumos", 1, "Soya y wasabi aparte"]
    ], 400, 4500],

    // ══ ROLLS FRITOS ══
    ["Panko Sake", "Rolls Fritos", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 45, "Salmón (relleno)"], ["qcrema", 40, "Queso crema"],
      ["palta", 40, "Palta"], ["harina", 20, "Harina"],
      ["tempurah", 40, "Batido tempura"], ["panko", 40, "Panko"]
    ], 1000, 5900],
    ["Tempura Roll", "Rolls Fritos", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 45, "Salmón (relleno)"], ["qcrema", 40, "Queso crema"],
      ["palta", 40, "Palta"], ["harina", 20, "Harina"],
      ["tempurah", 20, "Batido tempura"]
    ], 900, 6500],
    ["TempuraKei Roll (sin arroz)", "Rolls Fritos", 1, [
      ["nori", 1, "Alga nori (½ hoja)"], ["salmon", 60, "Salmón"],
      ["qcrema", 40, "Queso crema"], ["palta", 30, "Palta"],
      ["harina", 20, "Harina"], ["tempurah", 20, "Batido tempura"],
      ["salsaace", 40, "Salsa acevichada"]
    ], 800, 8700],
    ["EbiKeiSake (sin arroz)", "Rolls Fritos", 1, [
      ["nori", 1, "Alga nori (½ hoja)"], ["camfuray", 60, "Camarón furai (4 ud)"],
      ["salmon", 45, "Salmón"], ["qcrema", 40, "Queso crema"],
      ["palta", 30, "Palta"], ["salsaace", 40, "Salsa acevichada"]
    ], 800, 8700],
    ["Futo Trufado Roll", "Rolls Fritos", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["palta", 40, "Palta (relleno)"], ["pepino", 40, "Pepino (relleno)"],
      ["salmon", 80, "Tartar salmón trufado"], ["aceitrufa", 10, "Aceite de trufa"],
      ["harina", 10, "Harina"], ["tempurah", 20, "Batido tempura"],
      ["insumos", 1, "Aliño ceviche"], ["cebollin", 10, "Cebollín en aros"]
    ], 1400, 10900],

    // ══ ROLLS SOPLETE ══
    ["Batayaki Roll", "Rolls Soplete", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["palta", 40, "Palta (relleno)"], ["pepino", 40, "Pepino (relleno)"],
      ["salmon", 50, "Salmón laminado (cobertura)"],
      ["mantbata", 20, "Mantequilla batayaki"],
      ["lechtigre", 5, "Leche de tigre"], ["tomatechr", 30, "Tomate cherry asado"]
    ], 1300, 9800],
    ["Chimi Nikkei Roll", "Rolls Soplete", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 30, "Salmón (relleno)"], ["palta", 40, "Palta"],
      ["qcrema", 40, "Queso crema (relleno)"],
      ["qcrema", 40, "Queso crema (cobertura)"],
      ["chimichurri", 10, "Chimichurri"]
    ], 1200, 9800],

    // ══ ROLLS FUSIÓN NIKKEI ══
    ["Acevichado Roll", "Rolls Nikkei", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camfuray", 60, "Camarón apanado (3 ud relleno)"],
      ["palta", 30, "Palta (relleno)"], ["cebollin", 10, "Cebollín"],
      ["salmon", 80, "Salmón para ceviche (topping)"],
      ["lechtigre", 40, "Leche de tigre"], ["ajiamar", 10, "Pasta ají amarillo"],
      ["salsaace", 30, "Salsa acevichada"], ["papacam", 15, "Papa camote hilo"]
    ], 1200, 11900],
    ["Ebi Sour Roll", "Rolls Nikkei", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camecuad", 60, "Camarón (3 ud relleno)"], ["cebollin", 40, "Cebollín"],
      ["palta", 40, "Palta (cobertura)"],
      ["camecuad", 70, "Camarón picado tartar (7 ud)"],
      ["cilantro", 3, "Cilantro"], ["salsaace", 30, "Salsa acevichada"]
    ], 1100, 10900],
    ["Tuna KeiRoll", "Rolls Nikkei", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["camfuray", 60, "Camarón furai (3 ud relleno)"], ["palta", 40, "Palta"],
      ["qcrema", 30, "Queso crema"], ["atun", 100, "Atún picado (tartar)"],
      ["insumos", 1, "Aceite picante + salsa acevichada"], ["cebollin", 10, "Cebollín"]
    ], 900, 8000],
    ["Sake Furai Roll", "Rolls Nikkei", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["salmon", 45, "Salmón (relleno)"], ["qcrema", 40, "Queso crema"],
      ["palta", 60, "Palta (cobertura)"],
      ["camfuray", 90, "Camarón furai (6 ud topping)"],
      ["salsaace", 30, "Salsa acevichada"]
    ], 1100, 7200],
    ["Lomo Saltado Roll", "Rolls Nikkei", 1, [
      ["arrozsushi", 140, "Shari"], ["nori", 1, "Alga nori (½ hoja)"],
      ["lomo", 100, "Lomo saltado (topping)"], ["pollo", 100, "Pollo panko (relleno)"],
      ["qcrema", 40, "Queso crema"], ["palta", 40, "Palta (cobertura mitad)"],
      ["pimenton", 25, "Pimentón"], ["cebollin", 15, "Cebollín"],
      ["tomatechr", 60, "Tomate cherry"], ["soya", 10, "Salsa soya"],
      ["salsaost", 5, "Salsa ostras"], ["papacam", 15, "Papa camote hilo"],
      ["harina", 10, "Harina"], ["panko", 20, "Panko blanco"]
    ], 1500, 11900],
  ];

  // ══════════════════════════════════════════════
  // FICHAS TÉCNICAS (preparación y tips)
  // ══════════════════════════════════════════════
  const FICHAS = {
    "Acevichado Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Papa camote hilo, salsa acevichada", porciones: "8 piezas",
      prep: [
        "Preparar el ceviche de salmón en bowl aparte con leche de tigre, ají amarillo y aliño. Reservar frío.",
        "Armar el roll con camarones apanados, palta y cebollín. Cortar en 8 piezas.",
        "Montar en plato bajo. Agregar el ceviche sobre las piezas con cuchara.",
        "Terminar con salsa acevichada y papa camote hilo."
      ],
      tips: ["El ceviche no debe tener exceso de caldo: puede humedecer y romper el roll.", "Shari siempre del mismo día."]
    },
    "Ebi Sour Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Tartar de camarón, salsa acevichada, cilantro", porciones: "8 piezas",
      prep: [
        "Picar los 7 camarones del tartar. Agregar salsa acevichada y cilantro. Mezclar y reservar frío.",
        "Armar el roll con los 3 camarones y cebollín. Cubrir con palta laminada. Cortar en 8 piezas.",
        "Montar en plato bajo. Agregar el tartar sobre las piezas y terminar con más salsa acevichada."
      ],
      tips: ["El tartar debe estar frío y bien condimentado antes de montar.", "Shari del mismo día."]
    },
    "Batayaki Roll": {
      plato: "Bajo o teja", temp: "Tibio", decoracion: "Tomate cherry asado, leche de tigre", porciones: "8 piezas",
      prep: [
        "Armar el roll con palta y pepino. Cubrir con láminas finas de salmón. Cortar en 8 piezas.",
        "Agregar mantequilla batayaki sobre cada pieza y flamear con soplete hasta derretir y dorar.",
        "Terminar con toques de leche de tigre y tomate cherry asado. Montar en plato bajo o teja."
      ],
      tips: ["No flamear en exceso: el salmón no debe secarse.", "Shari del mismo día."]
    },
    "Chimi Nikkei Roll": {
      plato: "Bajo o teja", temp: "Tibio", decoracion: "Chimichurri, queso gratinado", porciones: "8 piezas",
      prep: [
        "Armar el roll con salmón, palta y queso crema. Cubrir con queso crema. Cortar en 8 piezas.",
        "Agregar chimichurri sobre las piezas y flamear levemente con soplete para gratinar el queso.",
        "Terminar con otra cucharada de chimichurri y sopletear a alta temperatura 3 segundos."
      ],
      tips: ["Cuidar temperatura del soplete para no quemar el queso.", "Shari del mismo día."]
    },
    "Panko Sake": {
      plato: "Plato o teja", temp: "Caliente", decoracion: "Sésamo opcional, salsa aparte", porciones: "8 piezas",
      prep: [
        "Armar el roll con salmón, queso crema y palta. Refrigerar 5 minutos.",
        "Pasar el roll por harina, batido tempura y luego panko uniformemente.",
        "Freír en aceite a 170°C hasta dorado uniforme.",
        "Cortar en 8 piezas con cuchillo muy afilado. Montar en plato o teja."
      ],
      tips: ["Freír a temperatura constante para panko dorado y uniforme.", "Cortar con cuchillo muy afilado para no desarmar el roll."]
    },
    "Tempura Roll": {
      plato: "Plato o teja", temp: "Caliente", decoracion: "Textura crujiente visible", porciones: "8 piezas",
      prep: [
        "Armar el roll con salmón, queso crema y palta. Refrigerar 5 minutos.",
        "Pasar el roll por harina y batido tempura.",
        "Freír en aceite a 170°C hasta dorado y crujiente.",
        "Cortar en 8 piezas. Montar en plato o teja."
      ],
      tips: ["El tempura debe quedar ligero y crujiente, no muy grueso.", "Cortar con cuchillo muy afilado."]
    },
    "Futo Trufado Roll": {
      plato: "Bajo o teja", temp: "Mixto (frito+frío)", decoracion: "Tartar de salmón trufado, cebollín", porciones: "8 piezas",
      prep: [
        "Armar el roll con palta y pepino. Pasar por harina y batido tempura. Freír hasta dorado.",
        "Picar el salmón en cubos pequeños. Agregar aceite de trufa y aliño de ceviche. Mezclar suavemente.",
        "Cortar el roll frito en 8 piezas. Montar en plato bajo acostando las piezas.",
        "Con cuchara, colocar el tartar trufado sobre cada pieza. Terminar con cebollín en aros."
      ],
      tips: ["El aceite de trufa es potente: una cucharadita es suficiente.", "Preparar el tartar al momento de servir."]
    },
    "Tuna KeiRoll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Tartar de atún spicy, cebollín en aros", porciones: "8 piezas",
      prep: [
        "Armar el roll con camarón furai, palta y queso crema. Cortar en 8 piezas.",
        "Mezclar el atún picado con aceite picante, salsa acevichada, un chorrito de soya y aliño.",
        "Montar las piezas boca abajo en plato bajo. Colocar el tartar de atún en cada pieza con cuchara.",
        "Terminar con cebollín en aros."
      ],
      tips: ["El aceite picante escala en intensidad con el tiempo; preparar al momento.", "Shari del mismo día."]
    },
    "Sake Furai Roll": {
      plato: "Bajo o teja", temp: "Mixto", decoracion: "Camarón furai picado, salsa acevichada", porciones: "8 piezas",
      prep: [
        "Armar el roll con salmón y queso crema. Cubrir con palta. Cortar en 8 piezas.",
        "Freír los 6 camarones furai. Una vez fritos, picar en trozos.",
        "Montar el roll en plato bajo. Cubrir con los camarones picados y bañar con salsa acevichada."
      ],
      tips: ["La salsa acevichada debe cubrir uniformemente sin empapar el roll.", "Shari del mismo día."]
    },
    "Lomo Saltado Roll": {
      plato: "Bajo o teja", temp: "Caliente", decoracion: "Papa camote hilo, lomo saltado", porciones: "8 piezas",
      prep: [
        "Armar un roll con queso crema y pollo. Cortar a la mitad por el centro.",
        "Freír una mitad en panko; a la otra, ponerle cobertura de palta laminada.",
        "En wok caliente, sellar las tiras de lomo. Agregar pimentón, cebollín y tomate cherry. Saltear 4 min.",
        "Agregar soya y salsa de ostras. Un chorrito de agua para no resecar. Reducir.",
        "Cortar cada mitad del roll en 4 piezas. Agregar el lomo saltado sobre las piezas. Terminar con papa camote hilo."
      ],
      tips: ["No sobrecocinar la carne ni las verduras del lomo saltado.", "El contraste panko vs palta debe quedar visible en el montaje."]
    },
    "TempuraKei Roll (sin arroz)": {
      plato: "Bajo o teja", temp: "Caliente", decoracion: "Salsa en bowl aparte", porciones: "8 piezas",
      prep: [
        "Extender el alga nori. Distribuir salmón, queso crema y palta sin agregar arroz.",
        "Enrollar con firmeza y sellar el borde con agua.",
        "Pasar por harina y batido tempura. Freír en aceite a 170°C hasta dorado.",
        "Cortar en 8 piezas. Montar con salsa aparte."
      ],
      tips: ["Al no llevar arroz, el relleno debe ser firme para que el roll no se desarme al freír.", "Servir inmediatamente."]
    },
    "EbiKeiSake (sin arroz)": {
      plato: "Bajo o teja", temp: "Mixto", decoracion: "Salsa en bowl aparte", porciones: "8 piezas",
      prep: [
        "Extender el alga nori. Distribuir camarón furai, salmón, queso crema y palta sin arroz.",
        "Enrollar con firmeza y sellar con agua.",
        "Cortar en 8 piezas con cuchillo muy afilado y húmedo.",
        "Montar en plato bajo o teja. Servir con salsa aparte."
      ],
      tips: ["El camarón furai va cocinado; el roll es frío con relleno tibio.", "Cortar con cuidado para no aplanar."]
    },
    "Massago Spicy Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Masago spicy, sésamo mixto", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con proteína y palta. Enrollar.",
        "Cubrir el exterior con sésamo mixto. Cortar en 8 piezas.",
        "Mezclar masago con mayonesa spicy. Colocar sobre cada pieza.",
        "Montar en plato bajo o teja."
      ],
      tips: ["Preparar la mayo spicy ajustando la sriracha al nivel de picante requerido.", "Shari del mismo día."]
    },
    "Avocado Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Quinua pop", porciones: "8 piezas",
      prep: [
        "Extender el shari sobre el alga nori. Rellenar con camarón y cebollín.",
        "Enrollar y cubrir con láminas finas de palta.",
        "Cortar en 8 piezas. Montar en plato bajo o teja.",
        "Decorar con quinua pop sobre las piezas."
      ],
      tips: ["Laminar la palta con mandolina o cuchillo muy afilado para láminas uniformes.", "Shari del mismo día."]
    },
    "Ebi California Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Masago, sésamo negro", porciones: "8 piezas",
      prep: [
        "Extender el shari sobre el alga nori. Rellenar con camarón y palta. Enrollar.",
        "Cubrir el exterior con sésamo negro. Cortar en 8 piezas.",
        "Montar en plato bajo. Agregar masago uniformemente sobre cada pieza."
      ],
      tips: ["Distribuir el masago de manera uniforme para presentación pareja.", "Shari del mismo día."]
    },
    "California Sake": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Sésamo mixto", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con salmón y palta. Enrollar.",
        "Cubrir con sésamo mixto. Cortar en 8 piezas.",
        "Montar en plato bajo o teja."
      ],
      tips: ["Asegurar cobertura uniforme de sésamo antes de cortar.", "Shari del mismo día."]
    },
    "California Tuna": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Sésamo mixto", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con atún y palta. Enrollar.",
        "Cubrir con sésamo mixto. Cortar en 8 piezas.",
        "Montar en plato bajo o teja."
      ],
      tips: ["Asegurar cobertura uniforme de sésamo.", "Shari del mismo día."]
    },
    "Cheese Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Cobertura queso crema", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con pollo y palta. Enrollar.",
        "Cubrir con queso crema. Cortar en 8 piezas.",
        "Montar en plato bajo o teja."
      ],
      tips: ["Extender el queso crema de manera uniforme para cobertura pareja.", "Shari del mismo día."]
    },
    "Sake Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Sésamo mixto", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con salmón, queso crema y pepino. Enrollar.",
        "Cubrir con sésamo mixto. Cortar en 8 piezas.",
        "Montar en plato bajo o teja."
      ],
      tips: ["Retirar las semillas del pepino para evitar humedad excesiva en el relleno.", "Shari del mismo día."]
    },
    "Midori Roll": {
      plato: "Bajo o teja", temp: "Frío", decoracion: "Salsa verde, papa camote hilo", porciones: "8 piezas",
      prep: [
        "Extender el shari. Rellenar con pepino y palta. Enrollar.",
        "Cubrir con ciboulette picado. Cortar en 8 piezas.",
        "Montar en plato bajo. Agregar salsa verde y papa camote hilo."
      ],
      tips: ["La salsa verde complementa el color verde del roll; no exagerar la cantidad.", "Shari del mismo día."]
    },
    "Maki Tako (Hosomaki)": {
      plato: "Plato bajo", temp: "Frío", decoracion: "Soya y wasabi aparte", porciones: "6 piezas",
      prep: [
        "Extender una capa delgada de shari sobre el cuarto de alga nori.",
        "Colocar el pulpo en tiras al centro. Añadir pepino si corresponde.",
        "Enrollar con firmeza con ayuda del makisu. Sellar y cortar en 6 piezas.",
        "Montar en plato bajo. Servir con salsa de soya y wasabi aparte."
      ],
      tips: ["El hosomaki lleva menos arroz que el california: capa delgada y uniforme.", "El pulpo debe estar bien cocido y frío."]
    },
    "Gunkan Acevichado": {
      plato: "Plato bajo", temp: "Frío", decoracion: "Papa camote hilo, quinua pop", porciones: "6 piezas",
      prep: [
        "Tomar 6 porciones de shari de 20g cada una y envolver con tiras de alga nori formando gunkan.",
        "Mezclar los camarones picados con verduras, mayonesa Kraft y sriracha para el tartar.",
        "Rellenar cada gunkan con el tartar. Agregar salsa acevichada y terminar con papa camote hilo y quinua pop."
      ],
      tips: ["El alga nori se humedece rápido: manipular con manos secas y armar justo antes de servir.", "Servir de inmediato para mantener textura crujiente."]
    },
    "Gunkan Furai": {
      plato: "Plato bajo", temp: "Frío/Tibio", decoracion: "Aros de cebollín", porciones: "6 piezas",
      prep: [
        "Tomar 6 porciones de shari de 20g y envolver con tiras de alga nori.",
        "Freír los 7 camarones furai. Picar y repartir el relleno entre los gunkan.",
        "Agregar pasta de ají amarillo y toques de salsa teriyaki. Decorar con aros de cebollín."
      ],
      tips: ["Armar y servir de inmediato: el calor del camarón ablanda el nori rápido."]
    },
    "Nigiri Salmón Batayaki Parmesano": {
      plato: "Plato bajo", temp: "Tibio", decoracion: "Tomate cherry asado, parmesano, leche de tigre", porciones: "2 piezas",
      prep: [
        "Preparar 2 porciones de shari de aprox. 30g cada una y moldear en forma de nigiri.",
        "Cortar el salmón en láminas y colocar sobre cada porción de arroz.",
        "Agregar mantequilla batayaki sobre el salmón y flamear con soplete hasta derretir y dorar levemente.",
        "Terminar con toques de leche de tigre, parmesano rallado y trocitos de tomate cherry asado."
      ],
      tips: ["No apretar demasiado el nigiri: los granos no deben aplastarse.", "Cuidar la temperatura del soplete para no quemar."]
    },
    "Camarón Furai": {
      plato: "Hondo/Bowl", temp: "Caliente", decoracion: "Salsa en bowl aparte", porciones: "1 porción (5 ud)",
      prep: [
        "Limpiar y secar bien las colas de camarón.",
        "Pasar por batido tempura y luego empanizar en panko presionando para adherir.",
        "Freír en aceite a 170–180°C hasta obtener un dorado uniforme y crujiente.",
        "Para la salsa: mezclar salsa acevichada con un toque de sriracha al gusto.",
        "Montar los 5 camarones recién fritos con la salsa en bowl aparte."
      ],
      tips: ["Servir de inmediato para conservar el crujiente del panko.", "No sobrecargar la freidora: baja la temperatura del aceite y da panko blando."]
    },
    "Aros de Calamar Apanados": {
      plato: "Hondo/Bowl", temp: "Caliente", decoracion: "Salsa en bowl aparte", porciones: "1 porción (5 aros)",
      prep: [
        "Secar bien los aros de calamar.",
        "Pasar por batido tempura y luego por panko presionando suavemente.",
        "Freír en aceite a 170–180°C hasta dorado uniforme.",
        "Para la salsa: mezclar salsa acevichada con un toque de sriracha.",
        "Montar los aros recién fritos con la salsa en bowl aparte."
      ],
      tips: ["No sobrecocinar el calamar: más de 2–3 minutos lo pone gomoso.", "Servir inmediatamente para conservar el crujiente."]
    },
    "Gyoza Vegetariana": {
      plato: "Plato bajo o teja", temp: "Caliente", decoracion: "Salsa dipping, ciboulette, sésamo", porciones: "12 piezas",
      prep: [
        "Mezclar col, zanahoria, cebollín, shiitake, soya, aceite de sésamo, sal, pimienta y jengibre. Reposar 5 min y escurrir.",
        "Colocar una cucharadita de relleno en el centro de cada tapa. Humedecer el borde con agua y sellar haciendo pliegues.",
        "En sartén caliente con aceite, dorar la base 2 minutos. Agregar 50ml de agua y tapar de inmediato. Cocinar al vapor 3–4 min.",
        "Destapar y dorar la base 1 minuto más. Servir con salsa ponzu o dipping sauce."
      ],
      tips: ["Escurrir bien el relleno para evitar que el agua ablande la tapa.", "El pliegue sellado es clave para que no se abran al cocinar.", "La técnica 'dorar y vaporizar' da la base crujiente y tapa suave característica."]
    },
    "Gyoza de Cerdo": {
      plato: "Plato bajo o teja", temp: "Caliente", decoracion: "Salsa dipping, sésamo", porciones: "12 piezas",
      prep: [
        "Mezclar cerdo molido con col, cebollín, soya, aceite de sésamo, jengibre, ajo, sal y pimienta. Integrar bien.",
        "Colocar una cucharadita de relleno en cada tapa. Humedecer el borde y sellar haciendo pliegues.",
        "En sartén caliente con aceite, dorar la base 2 minutos. Agregar 50ml de agua, tapar y vaporizar 4–5 min.",
        "Destapar, dorar la base 1 minuto más. Servir con salsa."
      ],
      tips: ["El cerdo debe estar bien cocido: verificar temperatura interna.", "No colocar demasiado relleno para que el pliegue cierre bien."]
    },
    "Gyoza de Res": {
      plato: "Plato bajo o teja", temp: "Caliente", decoracion: "Salsa dipping, ciboulette", porciones: "12 piezas",
      prep: [
        "Mezclar res molida con col, cebollín, soya, aceite de sésamo, jengibre, ajo y un toque de ají amarillo. Integrar bien.",
        "Colocar una cucharadita de relleno en cada tapa. Humedecer el borde y sellar con pliegues.",
        "En sartén caliente con aceite, dorar la base 2 minutos. Agregar 50ml de agua, tapar y vaporizar 4–5 min.",
        "Destapar y dorar 1 minuto más. Servir con salsa."
      ],
      tips: ["El toque de ají amarillo añade identidad nikkei; ajustar al gusto del servicio.", "Verificar cocción completa de la res antes de servir."]
    },
    "Gyoza Mar y Tierra": {
      plato: "Plato bajo o teja", temp: "Caliente", decoracion: "Salsa dipping, sésamo mixto", porciones: "12 piezas",
      prep: [
        "Mezclar cerdo molido con camarón picado, col, cebollín, soya, aceite de sésamo, jengibre, sal y pimienta.",
        "Colocar una cucharadita de relleno en cada tapa. Humedecer el borde y sellar con pliegues.",
        "En sartén caliente con aceite, dorar la base 2 minutos. Agregar 50ml de agua, tapar y vaporizar 4–5 min.",
        "Destapar y dorar 1 minuto más. Servir con salsa."
      ],
      tips: ["El camarón aporta humedad al relleno; no sobrecargar la tapa.", "Verificar cocción completa antes de servir."]
    },
    "Gohan Bowl Camarón": {
      plato: "Bowl hondo", temp: "Mixto", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "Freír 6 camarones apanados a 170–180°C hasta dorado.",
        "En bowl hondo, disponer el shari. Sobre él, colocar cebollín, shiitake y queso crema con sésamo en un sector.",
        "Agregar los camarones furai en el sector opuesto. Terminar con palta en láminas y sésamo mixto."
      ],
      tips: ["No sobrefreír el camarón: la textura crujiente es clave.", "Shari siempre del mismo día."]
    },
    "Gohan Bowl Pollo": {
      plato: "Bowl hondo", temp: "Caliente", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "Pasar los trozos de pollo por batido tempura y freír hasta dorado uniforme.",
        "En bowl hondo, disponer el shari. Agregar cebollín, shiitake y queso crema en un sector.",
        "Colocar el pollo frito en el bowl. Terminar con palta y sésamo mixto."
      ],
      tips: ["El punto de cocción del pollo es el único punto crítico de este plato: verificar siempre."]
    },
    "Gohan Bowl Pollo-Camarón": {
      plato: "Bowl hondo", temp: "Mixto", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "Freír el pollo en tempura y los camarones en panko por separado.",
        "En bowl hondo, disponer el shari. Agregar cebollín, shiitake y queso crema en un sector.",
        "Colocar el pollo y los camarones furai. Terminar con palta y sésamo mixto."
      ],
      tips: ["Verificar el punto del pollo; los camarones se cocinan antes.", "Shari del mismo día."]
    },
    "Gohan Bowl Salmón": {
      plato: "Bowl hondo", temp: "Frío/Mixto", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "En bowl, disponer el shari. Agregar cebollín, shiitake y queso crema en un sector.",
        "Si el cliente prefiere crudo: aliñar el salmón y agregar directamente. Si prefiere frito: preparar en tempura.",
        "Terminar con palta y sésamo mixto."
      ],
      tips: ["Preguntar siempre al cliente si prefiere el salmón crudo o en tempura.", "Shari del mismo día."]
    },
    "Gohan Bowl Shiitake": {
      plato: "Bowl hondo", temp: "Mixto", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "En sartén caliente con un poco de aceite, saltear el shiitake con un toque de salsa de soya hasta dorado.",
        "En bowl hondo, disponer el shari. Agregar cebollín y queso crema con sésamo.",
        "Colocar el shiitake salteado. Terminar con palta y sésamo mixto."
      ],
      tips: ["No quemar la soya: a altas temperaturas amarga.", "Shari del mismo día."]
    },
    "Gohan Bowl Kanikama": {
      plato: "Bowl hondo", temp: "Frío", decoracion: "Sésamo mixto, palta", porciones: "1 porción",
      prep: [
        "Mezclar el kanikama con un toque de mayonesa y sriracha. Reservar.",
        "En bowl hondo, disponer el shari. Agregar cebollín, shiitake y queso crema en un sector.",
        "Agregar el kanikama condimentado. Terminar con palta y sésamo mixto."
      ],
      tips: ["El kanikama ya está listo; no requiere cocción adicional.", "Shari del mismo día."]
    },
    "Ceviche Keiwok": {
      plato: "Hondo grande", temp: "Frío", decoracion: "Palta, camarón furai, furikake de bonito", porciones: "1 porción",
      prep: [
        "En bowl, mezclar las proteínas con las verduras. Agregar aliño de ceviche y sal. Reposar 2 minutos.",
        "Freír 4 camarones furai en paralelo.",
        "Agregar leche de tigre, pasta de ají amarillo, agua fría o hielos y leche evaporada. Revolver suavemente y rectificar sabores.",
        "Montar en plato hondo grande con palta, los 4 camarones furai apanados y furikake de bonito."
      ],
      tips: ["El ceviche debe tener caldito: evitar que quede seco o demasiado cremoso.", "Usar la punta del tentáculo de pulpo para decorar si es posible."]
    },
    "Ceviche de Salmón": {
      plato: "Hondo grande", temp: "Frío", decoracion: "Palta, togadashi", porciones: "1 porción",
      prep: [
        "En bowl, mezclar el salmón con las verduras. Agregar aliño de ceviche y sal. Reposar 2 minutos.",
        "Agregar leche de tigre, pasta de ají amarillo, agua fría o hielos y leche evaporada. Revolver y rectificar sabores.",
        "Montar en plato hondo grande con topping de palta y toques de togadashi."
      ],
      tips: ["Verificar que el ceviche tenga suficiente caldito; no debe quedar seco."]
    },
    "Ceviche Peruano": {
      plato: "Hondo grande", temp: "Frío", decoracion: "Palta, canchita, choclo, papa camote hilo", porciones: "1 porción",
      prep: [
        "En bowl, mezclar el salmón con las verduras. Agregar aliño de ceviche y sal. Reposar 2 minutos.",
        "Agregar leche de tigre, pasta de ají amarillo, hielos o agua fría y leche evaporada. Revolver y rectificar sabores.",
        "Montar en plato hondo grande con palta, canchita, choclo peruano, papa camote hilo y togadashi."
      ],
      tips: ["La canchita y el choclo agregan textura; incorporar solo al momento del montaje para que no se ablanden."]
    },
    "Tiradito de Salmón": {
      plato: "Bajo extendido", temp: "Frío", decoracion: "Palta, cebolla morada, ají amarillo, parmesano", porciones: "1 porción",
      prep: [
        "Laminar finamente el salmón en cortes de aprox. 5mm de espesor con cuchillo muy afilado.",
        "Disponer las láminas sobre el plato bajo extendido en forma de abanico o línea.",
        "Preparar la leche de tigre. Verter sobre el salmón justo al momento de servir.",
        "Decorar con palta en láminas, cebolla morada, tiras de ají amarillo y un toque de queso parmesano rallado."
      ],
      tips: ["Usar salmón de alta calidad y siempre fresco; el tiradito no tiene cocción.", "Servir inmediatamente tras agregar la leche de tigre para evitar cocción excesiva.", "El cuchillo debe estar muy afilado para lograr láminas limpias."]
    },
    "Tiradito de Pulpo al Olivo": {
      plato: "Bajo extendido", temp: "Frío", decoracion: "Aceitunas, ají amarillo, ciboulette", porciones: "1 porción",
      prep: [
        "Laminar el pulpo cocido en cortes finos y uniformes con cuchillo afilado.",
        "Disponer sobre plato bajo extendido.",
        "Preparar la salsa al olivo: procesar aceitunas negras sin hueso con mayonesa hasta crema homogénea.",
        "Bañar el pulpo con la salsa al olivo y un toque de leche de tigre.",
        "Decorar con tiras de ají amarillo, aceitunas negras y ciboulette picado."
      ],
      tips: ["El pulpo debe estar bien cocido y frío al momento de laminar.", "La salsa al olivo debe tener consistencia fluida para bañar con facilidad."]
    },
    "Lomo Saltado": {
      plato: "Bajo grande", temp: "Caliente", decoracion: "Cebollín, sésamo mixto", porciones: "1 porción",
      prep: [
        "En wok muy caliente, sellar las tiras de lomo por una cara. Agregar pimentón y cebolla morada. Revolver.",
        "Agregar el tomate cherry cortado. Salpimentar.",
        "Mientras reduce la salsa, calentar el arroz y tener las papas fritas listas.",
        "Agregar salsa de soya, un toque de salsa de ostras y un chorrito de fondo. Revolver y reducir. Terminar con cebollín picado.",
        "Montar en plato bajo grande: papas fritas, carne con su salsa y arroz. Decorar con cebollín y sésamo."
      ],
      tips: ["Evitar sobrecocción de verduras y carne: el lomo saltado debe quedar jugoso.", "Preparar el arroz y las papas primero; terminar con la carne."]
    },
    "Salmón Batayaki con Arroz": {
      plato: "Bajo grande", temp: "Caliente", decoracion: "Mantequilla batayaki dorada con soplete", porciones: "1 porción",
      prep: [
        "En wok caliente con aceite, saltear las verduras. En sartén aparte, sellar el salmón por el lado de la piel a fuego fuerte.",
        "En el wok, agregar vino blanco y reducir. Incorporar mantequilla para emulsionar, luego la crema.",
        "Al obtener punto de salsa, agregar el arroz y revolver a fuego bajo hasta cremoso.",
        "Verificar cocción del salmón. Salpimentar y terminar con un toque de mantequilla.",
        "Montar el cremoso en el centro del plato. Colocar el salmón encima con la piel hacia arriba. Agregar mantequilla batayaki y flamear con soplete hasta que dore."
      ],
      tips: ["No flamear en exceso: la mantequilla quemada amarga y opaca los sabores.", "Si el arroz pierde consistencia, agregar fondo de a poco."]
    },
    "Pollo Spicy Keiwok": {
      plato: "Hondo", temp: "Caliente", decoracion: "Ciboulette, sésamo mixto", porciones: "1 porción",
      prep: [
        "Pasar los trozos de pollo por batido tempura y freír hasta dorado uniforme.",
        "En wok caliente, colocar el pollo frito y agregar la salsa chicken spicy hasta cubrir todos los trozos.",
        "Agregar un chorro de agua al wok y saltear enérgicamente para que la salsa cubra de manera uniforme.",
        "Montar en plato hondo. Terminar con ciboulette picado y sésamo mixto."
      ],
      tips: ["Servir en cuanto salga del wok para conservar el crujiente del tempura.", "Probar la salsa antes de usar; si falta picante, complementar con togadashi al gusto."]
    },
    "Fettuccini Huancaína y Lomo": {
      plato: "Hondo", temp: "Caliente", decoracion: "Cebollín fresco picado", porciones: "1 porción",
      prep: [
        "Cocinar la pasta fettuccini en agua hirviendo con sal hasta que esté al dente. Reservar un poco del agua de cocción.",
        "En wok muy caliente con aceite, saltear el lomo en tiras hasta sellar. Agregar cebolla morada, pimentón y tomate cherry.",
        "Incorporar pasta de ají amarillo y un chorro de salsa de soya. Mezclar rápido.",
        "Agregar la salsa huancaína y un chorro de fondo de cocina para ligar y crear la salsa cremosa.",
        "Añadir la pasta al dente al wok. Mezclar rápidamente hasta que se impregne bien. Rectificar sazón y montar de inmediato."
      ],
      tips: ["El wok debe estar muy caliente para lograr el sellado correcto del lomo.", "No sobrebatir la salsa huancaína al incorporarla: debe quedar cremosa, no espumosa.", "El tiempo dentro del wok cuenta como cocción extra para la pasta; sacarla muy al dente."]
    },
    "Fettuccini Nikkei": {
      plato: "Bajo grande", temp: "Caliente", decoracion: "Gajos de limón, verdeo, aceto", porciones: "1 porción",
      prep: [
        "En wok caliente con aceite, dorar el cebollín. Agregar vino blanco y reducir a fuego medio hasta 1/3 de su volumen.",
        "Incorporar mantequilla para ligar. Agregar mariscos excepto el camarón. Cuando tomen temperatura, agregar la crema y reducir 1 minuto.",
        "Añadir la pasta casi al dente y mezclar suavemente. Agregar los camarones y un toque de aliño de ceviche.",
        "Cocinar 1 minuto más. Rectificar sabores y montar en plato bajo grande.",
        "Decorar con gajos de limón sutil, verdeo y reducción de aceto balsámico."
      ],
      tips: ["El camarón ya está precocido; solo necesita temperatura, no cocción adicional.", "El ostión se cocina muy rápido; agregar en los últimos 30 segundos.", "No exagerar con el aceto balsámico en la decoración."]
    },
    "Ki-Ebi Kei Wok": {
      plato: "Hondo", temp: "Caliente", decoracion: "Brotes, pulpo flameado, aceto", porciones: "1 porción",
      prep: [
        "En wok caliente, derretir la mantequilla. Saltear los camarones con el cebollín picado hasta que estén rosados.",
        "Agregar vino blanco y dejar reducir para evaporar el alcohol (aprox. 1 minuto).",
        "Incorporar leche, fondo de cocina, salsa huancaína y pasta de ají amarillo. Mezclar y dejar espesar ligeramente.",
        "Agregar el arroz cocido y mezclar a fuego medio hasta obtener textura cremosa y uniforme.",
        "Rectificar sazón y montar inmediatamente en plato hondo."
      ],
      tips: ["Servir de inmediato para conservar la cremosidad.", "Flamear el tentáculo de pulpo con soplete justo antes de emplatar."]
    },
    "Cremoso de Mariscos": {
      plato: "Bajo grande", temp: "Caliente", decoracion: "Pulpo flameado, katsuobushi, aceto", porciones: "1 porción",
      prep: [
        "En wok caliente con aceite, dorar la base de cebollín. Desglasar con vino blanco y reducir a 1/3.",
        "Agregar mantequilla para emulsionar. Incorporar choritos en concha y cocinar 3 minutos.",
        "Agregar crema y llevar a punto de salsa. Incorporar el arroz con un poco de fondo de verduras. Revolver a fuego bajo.",
        "Agregar ostiones, camarones y verduras restantes. Cocinar hasta el punto deseado.",
        "Sobre el trozo de pulpo aparte, agregar mantequilla batayaki y flamear con soplete.",
        "Montar el cremoso en el centro del plato bajo. Colocar el pulpo encima. Decorar con cebollín, katsuobushi y aceto."
      ],
      tips: ["Ostiones y camarones se cocinan en segundos; agregar al final para no endurecerlos.", "El katsuobushi aporta umami: una pizca es suficiente."]
    },
    "Arroz Frito Keiwok": {
      plato: "Bowl", temp: "Caliente", decoracion: "Sésamo mixto, cebollín", porciones: "1 porción",
      prep: [
        "En wok muy caliente, saltear el pimentón hasta que empiece a cocinarse. Agregar la proteína elegida y terminar su cocción.",
        "Incorporar el arroz blanco y revolver enérgicamente para que no se pegue.",
        "Agregar un chorro de salsa de soya y un toque de aceite de sésamo. Continuar revolviendo hasta integrar todo.",
        "Terminar con cebollín picado. Montar caliente en bowl con toques de sésamo mixto."
      ],
      tips: ["El arroz debe estar frío o del día anterior para que no se apelmace en el wok.", "Cada proteína tiene tiempos distintos; el pollo requiere más tiempo, los camarones y salmón muy poco."]
    },
    "Ramen Tonkatsu": {
      plato: "Cuenco grande", temp: "Caliente", decoracion: "Nori, cebollín, ajitamago a la mitad", porciones: "1 porción",
      prep: [
        "En olla pequeña, colocar 250ml de agua con el fondo de ramen congelado a fuego medio-alto. Al romper hervor, agregar soya y una cucharada de salsa tonkatsu.",
        "En sartén caliente, regenerar y sellar la carne de cerdo. Saltear también el tomate cherry y el shiitake.",
        "Agregar los fideos de ramen al fondo hirviendo. Vigilar el punto de cocción de la pasta.",
        "Montar en cuenco grande: verter el fondo caliente, colocar la pasta y los toppings. Colocar la hoja de nori en el borde."
      ],
      tips: ["El fondo reduce durante la cocción; agregar agua paulatinamente para mantener la cantidad correcta.", "Atención especial al punto de la pasta: el ramen se sobrecocina con facilidad."]
    },
    "Fideos Keiwok": {
      plato: "Bowl", temp: "Caliente", decoracion: "Sésamo mixto, cebollín", porciones: "1 porción",
      prep: [
        "En wok muy caliente, saltear el pimentón hasta que empiece a cocinarse. Agregar la proteína y terminar su cocción.",
        "Agregar el fideo ya precocido y revolver enérgicamente.",
        "Incorporar un chorro de soya y un toque de aceite de sésamo. Mezclar hasta integrar.",
        "Terminar con cebollín picado. Montar caliente en bowl con sésamo mixto."
      ],
      tips: ["Cada proteína tiene tiempos distintos; el pollo requiere más tiempo, los mariscos muy poco.", "Vigilar el punto del fideo para no sobrecocinar."]
    },
    "Misura (aderezo shari)": {
      plato: "Recipiente hermético", temp: "Temperatura ambiente", decoracion: "—", porciones: "~10 litros",
      prep: [
        "En olla mediana, mezclar el vinagre de manzana con el azúcar y la sal. Calentar a fuego medio, revolviendo hasta disolver completamente. No dejar hervir.",
        "Retirar del fuego, agregar el alga kombu y dejar infusionar 10 minutos. Retirar el kombu.",
        "Exprimir la lima y la naranja; incorporar el jugo a la mezcla mientras está tibia.",
        "Agregar las manzanas verdes ralladas finamente, el jengibre rallado y el ajinomoto. Mezclar hasta integrar.",
        "Colar con malla fina. Enfriar completamente antes de usar. Conservar refrigerado."
      ],
      tips: ["No hervir la misura: el calor excesivo volatiliza el vinagre y altera el sabor.", "Usar aproximadamente 250ml de misura por cada kg de arroz calrose cocido.", "Conservar refrigerado hasta 2 semanas en recipiente hermético.", "Ajustar acidez en la próxima preparación según preferencia del equipo."]
    },
    "Shari (arroz de sushi)": {
      plato: "Hangiri/recipiente plano", temp: "Temperatura ambiente", decoracion: "—", porciones: "~4.5 kg",
      prep: [
        "Lavar el arroz calrose con agua fría cambiando el agua 4–5 veces, hasta que salga casi transparente. Escurrir bien y reposar 15 minutos.",
        "Cocinar el arroz en la proporción indicada. Al terminar la cocción, apagar el fuego y reposar tapado 10 minutos sin abrir.",
        "Volcar el arroz caliente en un hangiri (bol de madera) o recipiente amplio y plano. No usar metal.",
        "Verter la misura en hilo fino y uniforme sobre el arroz. Con una espátula, mezclar con movimientos de corte firmes (sin aplastar) mientras se abanica simultáneamente para enfriar.",
        "El shari estará listo cuando esté brillante, a temperatura ambiente y los granos estén separados. Cubrir con paño húmedo hasta usar."
      ],
      tips: ["El shari siempre se prepara y usa el mismo día; nunca refrigerar.", "El frío endurece el arroz y arruina la textura del roll o gunkan.", "El abanicado es clave: enfría rápido y sella el brillo del vinagre.", "Proporción de misura ajustable según acidez deseada del equipo."]
    },
    "Salsa Acevichada": {
      plato: "Recipiente hermético", temp: "Fría", decoracion: "—", porciones: "~700ml",
      prep: [
        "En un bowl, mezclar la leche de tigre base con la pasta de ají amarillo. Integrar bien con batidor de mano.",
        "Agregar la leche evaporada y el jugo de limón. Mezclar.",
        "Incorporar el aliño de ceviche, sal al gusto y un toque de agua fría o hielos para ajustar consistencia.",
        "Colar si es necesario. Conservar refrigerada y usar el mismo día."
      ],
      tips: ["La consistencia debe ser fluida pero con cuerpo: ni muy espesa ni muy líquida.", "Rectificar la acidez según el lote de limones (la acidez varía por temporada).", "No conservar más de 24 horas: la acidez del limón sigue cocinando la mezcla."]
    },
    "Salsa Huancaína": {
      plato: "Recipiente hermético", temp: "Fría o ambiente", decoracion: "—", porciones: "~500ml",
      prep: [
        "En licuadora, procesar el queso fresco con la pasta de ají amarillo y la mitad de la leche hasta obtener una mezcla homogénea.",
        "Con la licuadora en marcha, incorporar el aceite en hilo fino para emulsionar.",
        "Agregar las galletas de soda y el resto de la leche. Procesar hasta textura cremosa y uniforme.",
        "Rectificar sal, pimienta y color (ajustar ají si se desea más intensidad). Colar si es necesario."
      ],
      tips: ["La galleta aporta cuerpo y liga la salsa; no omitir.", "Si queda muy espesa, agregar leche de a poco. Si queda muy líquida, agregar más queso fresco.", "Conservar refrigerada y consumir en máximo 3 días."]
    },
    "Mantequilla Batayaki": {
      plato: "Cilindro en papel film", temp: "Refrigerada", decoracion: "—", porciones: "~300g",
      prep: [
        "Dejar la mantequilla a temperatura ambiente hasta que esté pomada (suave, sin fundir).",
        "Agregar la salsa de soya, el mirin y el sake de cocina. Mezclar con espátula hasta integrar.",
        "Incorporar el jengibre rallado, el ajo en polvo y el ciboulette. Mezclar bien.",
        "Formar un cilindro con papel film o conservar en recipiente hermético. Refrigerar hasta usar.",
        "Para usar: colocar una porción sobre el producto y aplicar soplete hasta derretir y dorar levemente."
      ],
      tips: ["No sobrepasar la temperatura del soplete: la mantequilla quemada amarga y oculta los demás sabores.", "Conservar refrigerada hasta 2 semanas o congelada hasta 2 meses.", "Puede prepararse en tandas grandes y porcionar."]
    },
    "Leche de Tigre": {
      plato: "Recipiente hermético con hielos", temp: "Muy fría", decoracion: "—", porciones: "~600ml",
      prep: [
        "En licuadora, procesar el apio, cebolla, jengibre y ají amarillo con el jugo de limón por 20 segundos. No licuar en exceso para evitar oxidación.",
        "Agregar el cilantro, sal y pimienta. Procesar 5 segundos más.",
        "Colar con malla fina presionando bien para extraer todo el líquido.",
        "Ajustar acidez y sazón. Si es muy fuerte, agregar leche evaporada al gusto. Mantener siempre con hielos.",
        "Conservar refrigerada. Usar fresca el mismo día."
      ],
      tips: ["La leche de tigre debe estar siempre muy fría; trabajar con hielos desde el inicio.", "No licuar en exceso: el calor del motor oxida y amarga la preparación.", "Preparar justo antes del servicio para conservar frescura y acidez."]
    },
  };

  // API pública
  return {
    ING_DEF,
    REC_DEF,
    FICHAS
  };

})();