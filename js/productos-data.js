/* ==========================================================================
   CATÁLOGO DE PRODUCTOS
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para añadir, quitar o
   modificar equipos. Las cards del catálogo, las de la página de inicio y
   el modal de detalles se generan automáticamente desde aquí.

   Para añadir un equipo:
     1. Copia su foto a  images/productos/  (ej. images/productos/xx.webp)
     2. Copia su ficha técnica a  assets/pdf/  (ej. assets/pdf/marca-xx.pdf)
     3. Agrega un objeto nuevo en PRODUCTOS siguiendo el formato de abajo.
        (Campo opcional "modeloDetalle": texto que reemplaza a "Modelo XXX"
        bajo el título del modal, útil cuando una ficha cubre varios modelos.)
   ========================================================================== */

/* Categorías (clave -> nombre visible). Las claves se usan en los filtros
   y en el menú "Productos" (productos.html#clave). */
const CATEGORIAS = {
    anestesia: "Anestesia",
    monitorizacion: "Monitorización del paciente",
    laboratorio: "Laboratorio",
    refrigeracion: "Refrigeración",
    calentadores: "Calentadores de sangre",
    esterilizadores: "Esterilizadores de sobremesa",
    "instrumental-quirurgico": "Instrumental quirúrgico",
    "tecnologia-informacion": "Tecnología de la información",
    psicomotricidad: "Psicomotricidad infantil",
    "evaluacion-psicologica": "Evaluación psicológica",
    "desarrollo-infantil": "Evaluación del desarrollo infantil"
};

/* true  = las cards y el modal muestran la marca (ej. "Frimed · PN45V")
   false = solo se muestra el modelo (ej. "PN45V") */
const MOSTRAR_MARCA = true;

/* IDs de los equipos que se muestran en "Productos Destacados" (inicio). */
const DESTACADOS = ["ax500", "pn45v", "poleax", "d2mini"];

const PRODUCTOS = [
    {
    "id": "d2mini",
    "nuevo": true,
    "nombre": "Sistema de identificación microbiana y antibiograma",
    "marca": "DL Biotech",
    "modelo": "D2 Mini",
    "categoria": "laboratorio",
    "imagen": "/images/productos/dl-d2mini.webp",
    "ficha": "/assets/pdf/dl-d2mini-ficha.pdf",
    "catalogo": "/assets/pdf/dl-d2mini-catalogo.pdf",
    "etiquetaFicha": "Ficha técnica D2 Mini (PDF)",
    "etiquetaCatalogo": "Folleto D2 Mini (PDF)",
    "resumen": "Sistema de sobremesa para identificación microbiana y pruebas de susceptibilidad a antimicrobianos (ID/AST). Lee y analiza tarjetas para generar resultados de identificación, concentración mínima inhibitoria (MIC) e interpretación S/I/R.",
    "specs": [
        [
            "Identificación",
            "Colorimetría"
        ],
        [
            "Susceptibilidad a antimicrobianos",
            "Turbidimetría"
        ],
        [
            "Capacidad de lectura",
            "Al menos 50 tarjetas por hora"
        ],
        [
            "Dimensiones con pantalla cerrada",
            "215 × 258 × 215 mm"
        ],
        [
            "Dimensiones con pantalla abierta",
            "215 × 258 × 378 mm"
        ],
        [
            "Peso neto",
            "4,4 kg"
        ],
        [
            "Alimentación",
            "100–240 V CA, 50/60 Hz"
        ],
        [
            "Condiciones de funcionamiento",
            "5–30 °C; humedad relativa ≤80 %"
        ],
        [
            "Muestreador automático",
            "Opcional; 50 placas por hora según ficha técnica de 2025"
        ]
    ],
    "caracteristicas": [
        "Identificación de más de 500 microorganismos según la ficha técnica",
        "Reportes con valores MIC e interpretación S/I/R",
        "Seguimiento de mecanismos de resistencia como MRSA, VRE y ESBL",
        "Formato de informe personalizable y funciones estadísticas",
        "Soporte LIS y WHONET descrito en el folleto",
        "Consultar las tarjetas, reactivos y accesorios incluidos en la configuración cotizada"
    ]
},
    {
        id: "ax500",
        enPromocion: true,
        nombre: "Máquina de anestesia",
        marca: "COMEN",
        modelo: "AX-500",
        categoria: "anestesia",
        imagen: "/images/productos/comen-ax500.webp",
        ficha: "/assets/pdf/comen-ax500.pdf",
        catalogo: "/assets/pdf/comen-ax400-ax500-catalogo.pdf",
        etiquetaFicha: "Ficha técnica AX-500 (PDF)",
        resumen: "Equipo para anestesia perioperatoria con pantalla táctil TFT de 10,4 pulgadas y diseño modular. Consulta con nuestro equipo la configuración, accesorios y disponibilidad del AX-500.",
        specs: [
            ["Pantalla", "Táctil TFT de 10,4 pulgadas; 800 × 600 píxeles"],
            ["Dimensiones", "678 × 580 × 1370 mm"],
            ["Peso", "90 kg (configuración estándar)"],
            ["Modos estándar", "Manual/Spont, VCV y PCV"],
            ["Modos opcionales", "PRVC, SIMV-VC, SIMV-PC, SIMV-PRVC, CPAP/PSV, PSVPro; CPB opcional"],
            ["Alimentación", "100–240 V CA, 50/60 Hz"],
            ["Aplicación", "Anestesia perioperatoria"],
            ["Monitorización modular", "BIS, gases anestésicos y CO₂: opcionales, según configuración"],
            ["Evacuación de gases (AGSS)", "Opcional"]
        ],
        caracteristicas: [
            "Interfaz disponible en español y otros idiomas",
            "Medición de flujo mecánica",
            "Absorbedor de CO₂ de 2000 ml con bypass estándar",
            "Confirmar los módulos, vaporizadores y accesorios incluidos antes de cotizar"
        ]
    },
    /* ---------------------------- FRIMED ---------------------------- */
    {
        id: "pn45v",
        categoria: "refrigeracion",
        marca: "Frimed",
        modelo: "PN45V",
        nombre: "Refrigerador para laboratorio y farmacia de 450 litros",
        imagen: "/images/productos/pn45v.webp",
        ficha: "/assets/pdf/frimed-pn45v.pdf",
        resumen: "Refrigerador de alta capacidad con puerta de vidrio y control digital de temperatura, ideal para laboratorios y farmacias que requieren una conservación uniforme y estable.",
        specs: [
            ["Capacidad", "450 litros"],
            ["Rango de temperatura", "+2 °C a +12 °C (preajustado a +4 °C)"],
            ["Estantes", "3 de acero inoxidable, regulables en altura"],
            ["Dimensiones externas (A×P×H)", "700 × 800 × 1840 mm"],
            ["Peso neto", "124 kg"],
            ["Voltaje", "230 V / 50 Hz"],
            ["Potencia", "271 W"],
            ["Gas refrigerante", "R290, libre de CFC/HCFC"]
        ],
        caracteristicas: [
            "Puerta de vidrio doble autocerrante con cerradura de llave",
            "Iluminación LED con encendido automático al abrir la puerta",
            "Refrigeración por aire forzado para máxima uniformidad de temperatura",
            "Desescarche totalmente automático",
            "Panel de control con sistema de alarmas y memoria de últimas alarmas",
            "Data logger con puerto USB para descargar registros de temperatura"
        ]
    },
    {
        id: "fs15v",
        categoria: "refrigeracion",
        marca: "Frimed",
        modelo: "FS15V",
        nombre: "Refrigerador para farmacia de 150 litros",
        imagen: "/images/productos/fs15v.webp",
        ficha: "/assets/pdf/frimed-fs15v.pdf",
        resumen: "Refrigerador compacto para farmacia con puerta de vidrio y panel de control full touch, pensado para espacios reducidos sin sacrificar control ni seguridad.",
        specs: [
            ["Capacidad", "150 litros"],
            ["Rango de temperatura", "+2 °C a +12 °C (preajustado a +4 °C)"],
            ["Estantes", "2 de acero inoxidable, regulables en altura"],
            ["Dimensiones externas (A×P×H)", "600 × 600 × 1360 mm"],
            ["Peso neto", "78 kg"],
            ["Voltaje", "230 V / 50 Hz"],
            ["Potencia", "150 W"],
            ["Gas refrigerante", "R290, libre de CFC/HCFC"]
        ],
        caracteristicas: [
            "Panel de control TP-1 full touch con sistema de alarmas",
            "Puerta de vidrio doble autocerrante con cerradura de llave",
            "Iluminación LED con encendido automático al abrir la puerta",
            "Refrigeración por aire forzado y desescarche automático",
            "Data logger con puerto USB para descargar registros",
            "Contacto remoto libre de tensión para alarma"
        ]
    },
    {
        id: "fs20v",
        categoria: "refrigeracion",
        marca: "Frimed",
        modelo: "FS20V",
        nombre: "Refrigerador para farmacia de 200 litros",
        imagen: "/images/productos/fs20v.webp",
        ficha: "/assets/pdf/frimed-fs20v.pdf",
        resumen: "Refrigerador de tamaño intermedio para farmacia, con puerta de vidrio, tres estantes y panel de control full touch.",
        specs: [
            ["Capacidad", "200 litros"],
            ["Rango de temperatura", "+2 °C a +12 °C (preajustado a +4 °C)"],
            ["Estantes", "3 de acero inoxidable, regulables en altura"],
            ["Dimensiones externas (A×P×H)", "600 × 600 × 1560 mm"],
            ["Peso neto", "86 kg"],
            ["Voltaje", "230 V / 50 Hz"],
            ["Potencia", "155 W"],
            ["Gas refrigerante", "R290, libre de CFC/HCFC"]
        ],
        caracteristicas: [
            "Panel de control TP-1 full touch con sistema de alarmas",
            "Puerta de vidrio doble autocerrante con cerradura de llave",
            "Iluminación LED con encendido automático al abrir la puerta",
            "Refrigeración por aire forzado y desescarche automático",
            "Data logger con puerto USB para descargar registros",
            "Contacto remoto libre de tensión para alarma"
        ]
    },
    {
        id: "af140v",
        categoria: "refrigeracion",
        marca: "Frimed",
        modelo: "AF140V",
        nombre: "Refrigerador para farmacia de 1,400 litros",
        imagen: "/images/productos/af140v.webp",
        ficha: "/assets/pdf/frimed-af140v.pdf",
        resumen: "Refrigerador de gran capacidad con dos puertas de vidrio, diseñado para farmacias hospitalarias y almacenes que manejan grandes volúmenes de medicamentos.",
        specs: [
            ["Capacidad", "1,400 litros"],
            ["Rango de temperatura", "+2 °C a +12 °C (preajustado a +4 °C)"],
            ["Puertas", "2 de vidrio doble autocerrantes"],
            ["Estantes", "8 de acero inoxidable, regulables en altura"],
            ["Dimensiones externas (A×P×H)", "1400 × 800 × 1990 mm"],
            ["Peso neto", "226 kg"],
            ["Voltaje", "230 V / 50 Hz"],
            ["Potencia", "230 W"],
            ["Gas refrigerante", "R290, libre de CFC/HCFC"]
        ],
        caracteristicas: [
            "Panel de control TP-1 full touch con sistema de alarmas",
            "Cerradura de llave y sellado magnético en los cuatro lados",
            "Iluminación LED con encendido automático al abrir la puerta",
            "Refrigeración por aire forzado y desescarche automático",
            "Data logger con puerto USB para descargar registros",
            "Ruedas con patas estabilizadoras ajustables"
        ]
    },
    {
        id: "fp30v2",
        categoria: "refrigeracion",
        marca: "Frimed",
        modelo: "FP30V/2",
        nombre: "Refrigerador combinado de 150 / 150 litros",
        imagen: "/images/productos/fp30v2.webp",
        ficha: "/assets/pdf/frimed-fp30v2.pdf",
        resumen: "Refrigerador de dos compartimentos independientes (superior e inferior), cada uno con su propio compresor, control de temperatura y puerta de vidrio.",
        specs: [
            ["Capacidad", "150 L superior + 150 L inferior"],
            ["Rango de temperatura", "+2 °C a +15 °C en cada compartimento (preajustado a +4 °C)"],
            ["Estantes", "3 por compartimento, regulables en altura"],
            ["Dimensiones externas (A×P×H)", "600 × 700 × 2030 mm"],
            ["Peso neto", "125 kg"],
            ["Voltaje", "230 V / 50 Hz"],
            ["Potencia", "150 W + 150 W"],
            ["Gas refrigerante", "R290, libre de CFC/HCFC"]
        ],
        caracteristicas: [
            "Dos compartimentos totalmente independientes, con dos compresores",
            "Dos puertas de vidrio doble autocerrantes con cerraduras de llave",
            "Panel de control LGK-2 digital o TP-1 full touch, a elección",
            "Data logger con puerto USB para ambos compartimentos",
            "Desescarche totalmente automático en ambos compartimentos",
            "Iluminación LED con encendido automático al abrir la puerta"
        ]
    },

    /* ---------------------------- KEEWELL --------------------------- */
    {
        id: "qw618",
        categoria: "calentadores",
        marca: "Keewell",
        modelo: "QW618",
        nombre: "Calentador de sangre e infusión",
        imagen: "/images/productos/qw618-oficial.jpg",
        ficha: "/assets/pdf/keewell-qw618.pdf",
        resumen: "Calentador seco de sangre e infusiones para aplicaciones clínicas rutinarias y de gran volumen: transfusiones durante o después de una cirugía, emergencias y nutrición enteral/parenteral.",
        specs: [
            ["Temperatura", "37 °C a 42 °C"],
            ["Precisión de temperatura", "± 0.5 °C"],
            ["Capacidad de calentamiento", "Hasta 6000 ml/hora"],
            ["Tiempo de calentamiento", "Menos de 45 s (de 20 °C a 36 °C)"],
            ["Alarma de baja temperatura", "36 °C"],
            ["Alimentación", "AC 230 V ± 10 % / 50-60 Hz, máx. 250 VA"],
            ["Protección contra líquidos", "IPX4 (a prueba de salpicaduras)"],
            ["Dimensiones (A×P×H)", "100 × 170 × 210 mm"],
            ["Peso neto", "1.3 kg"]
        ],
        caracteristicas: [
            "Control por microprocesador con autochequeos permanentes y alarmas de falla",
            "Cilindro de calentamiento seco acanalado: usa extensiones o vías IV estándar de bajo costo",
            "Tres sensores de temperatura independientes con display numérico en 0.1 °C",
            "Protección contra sobrecalentamiento y alarma por falla de sensor",
            "Función de prueba de la alarma de alta temperatura, útil para el mantenimiento",
            "Operación continua las 24 horas. Soporte de infusión no incluido"
        ]
    },
    {
        id: "ft70",
        categoria: "calentadores",
        marca: "Keewell",
        modelo: "FT70",
        nombre: "Calentador de fluidos",
        imagen: "/images/productos/ft70-oficial.jpg",
        ficha: "/assets/pdf/keewell-ft70.pdf",
        resumen: "Calentador de fluidos económico y compacto para infusión rutinaria a flujo lento o medio, nutrición enteral y parenteral, e infusión en niños y neonatos.",
        specs: [
            ["Temperatura", "39 °C (ajuste de fábrica)"],
            ["Precisión de temperatura", "± 2.0 °C"],
            ["Tiempo de calentamiento", "Aprox. 3 min (de 20 °C a 39 °C)"],
            ["Protección contra sobrecalentamiento", "42 °C"],
            ["Alarma de baja temperatura", "37 °C"],
            ["Alimentación", "AC 100-240 V / 50-60 Hz, máx. 50 VA"],
            ["Protección contra líquidos", "IPX2"],
            ["Perfil de calentamiento", "1000 mm, para tubo IV de 3.5 a 5.0 mm de D.E."],
            ["Dimensiones (A×P×H)", "70 × 25 × 90 mm"],
            ["Peso neto", "0.7 kg"]
        ],
        caracteristicas: [
            "Control de temperatura automático con operación de un solo toque",
            "Sistema abierto: acepta tubo IV estándar, sin descartables especiales",
            "Calienta hasta el paciente: el tubo IV queda envuelto, sin pérdida de calor",
            "Puede usarse solo o junto a bombas de infusión o de alimentación",
            "Parte aplicada tipo BF, protegida contra desfibrilación",
            "Tamaño compacto y operación continua"
        ]
    },
    {
        id: "ft2800",
        categoria: "calentadores",
        marca: "Keewell",
        modelo: "FT2800",
        nombre: "Calentador de sangre e infusión de 2 canales",
        imagen: "/images/productos/ft2800-oficial.jpg",
        ficha: "/assets/pdf/keewell-ft2800.pdf",
        resumen: "Calentador seco de alto rendimiento con dos canales independientes para fluidos de infusión, sangre y hemoderivados, líquidos de diálisis y soluciones de nutrición o enjuague.",
        specs: [
            ["Canales", "2, independientes o combinables"],
            ["Temperatura", "33 °C a 41 °C"],
            ["Precisión de temperatura", "± 1.0 °C"],
            ["Tiempo de calentamiento", "Aprox. 2 min (de 20 °C a 36 °C)"],
            ["Alarma de baja temperatura", "32 °C"],
            ["Alimentación", "AC 100-240 V / 50-60 Hz, máx. 180 VA"],
            ["Protección contra líquidos", "IPX2"],
            ["Perfil de calentamiento", "1400 mm, para tubo IV de 3.5 a 5.0 mm de D.E."],
            ["Dimensiones (A×P×H)", "200 × 130 × 250 mm"],
            ["Peso neto", "2.3 kg"]
        ],
        caracteristicas: [
            "Cada canal funciona con su propia temperatura y control, o se combinan para mayor capacidad",
            "Doble protección independiente contra sobrecalentamiento con corte automático",
            "Alarma visual y acústica por alta temperatura, baja temperatura o falla de sensor",
            "Pantalla LED grande: temperatura programada, temperatura real, tiempo y fallas",
            "Sistema abierto: acepta tubo IV estándar, sin descartables especiales",
            "Autochequeos permanentes y operación continua las 24 horas. Soporte de infusión no incluido"
        ]
    },

    /* ---------------------------- STURDY ---------------------------- */
    {
        id: "poleax",
        categoria: "esterilizadores",
        marca: "Sturdy",
        modelo: "Serie Poleax",
        modeloDetalle: "Serie Poleax · Modelos SA-230, SA-232 y SA-232V",
        nombre: "Autoclave de sobremesa serie Poleax",
        imagen: "/images/productos/poleax.webp",
        ficha: "/assets/pdf/sturdy-poleax.pdf",
        resumen: "Autoclaves compactos de 16 litros, con diseños de microprocesador y mecánico tradicional, que ahorran energía y agua y requieren poco mantenimiento. Sus paneles de control son simples, pensados para tareas básicas de esterilización.",
        specs: [
            ["Modelos", "SA-230 · SA-232 · SA-232V"],
            ["Capacidad de la cámara", "16 litros"],
            ["Tamaño de la cámara", "Ø 230 × 410 mm"],
            ["Temperatura", "SA-230 y SA-232: 126 °C<br>SA-232V: 118 a 134 °C"],
            ["Tiempo de esterilización", "SA-230: 0 a 60 min (perilla)<br>SA-232: 18 min sin envolver / 33 min envuelto<br>SA-232V: 4, 15 o 30 min"],
            ["Dimensiones (An × Al × Pr)", "SA-230 y SA-232: 335 × 430 × 510 mm<br>SA-232V: 382 × 614 × 398 mm"],
            ["Peso neto", "SA-230 y SA-232: 15.5 kg<br>SA-232V: 23.5 kg"],
            ["Voltaje", "SA-230: 230 V<br>SA-232: 230 / 110 V<br>SA-232V: 230 V"],
            ["Potencia", "SA-230: 1400 W (7 A)<br>SA-232: 1400 W (230 V) / 1200 W (110 V)<br>SA-232V: 1200 W (5.3 A)"],
            ["Llenado de agua", "Manual, en cada sesión"],
            ["Consumo de agua por ciclo", "SA-230 y SA-232: 350 a 400 cc<br>SA-232V: 300 a 450 cc"],
            ["Tipo", "Sobremesa (SA-230, SA-232) · Vertical (SA-232V)"]
        ],
        caracteristicas: [
            "Panel de control sencillo y mantenimiento fácil",
            "Protección contra sobrecalentamiento y contra exceso de presión",
            "Válvula de seguridad de presión",
            "Manómetro de presión y temperatura al frente del equipo",
            "SA-232 y SA-232V: luces indicadoras de cada fase del ciclo",
            "SA-232V: bloqueo automático de puerta por presión (opcional)",
            "Fabricados según 93/42/EEC (Clase IIB), 2014/68/EU (PED), EN 13060 e ISO 13485",
            "El modelo SA-232X, con bloqueo de puerta y tanque de agua, tiene su propia ficha"
        ]
    },
    {
        id: "sa232x",
        categoria: "esterilizadores",
        marca: "Sturdy",
        modelo: "SA-232X",
        nombre: "Autoclave de sobremesa con microprocesador",
        imagen: "/images/productos/sa232x.webp",
        ficha: "/assets/pdf/sturdy-sa232x.pdf",
        resumen: "Autoclave de sobremesa de 16 litros con control por microprocesador, panel simple, bloqueo automático de puerta por presión y tanque de agua integrado. Solo se rellena el agua, se elige el programa y se inicia el ciclo.",
        specs: [
            ["Sistema de control", "Microprocesador"],
            ["Volumen de la cámara", "16 litros (4.2 galones)"],
            ["Tamaño de la cámara", "Ø 230 × 410 mm"],
            ["Dimensiones (An × Al × Pr)", "501 × 406 × 537 mm"],
            ["Peso neto", "28 kg"],
            ["Temperatura", "118 a 134 °C"],
            ["Tiempo de esterilización", "4 / 15 / 30 min"],
            ["Programas", "121 °C (1.2 bar): 30 min envuelto · 15 min sin envolver<br>134 °C (2.1 bar): 15 min envuelto · 4 min sin envolver"],
            ["Llenado de agua", "Tank-Man: tanque de 4200 cc; la perilla se abre y cierra manualmente para llenar la cámara"],
            ["Consumo de agua por ciclo", "300 a 450 cc"],
            ["Voltaje", "230 V / 110 V, 50/60 Hz"],
            ["Potencia sin secado (estándar)", "6.1 A / 1400 W (230 V)<br>11 A / 1200 W (110 V)"],
            ["Potencia con secado (opcional)", "7.7 A / 1763 W (230 V)<br>14.2 A / 1563 W (110 V)"],
            ["Secado (opcional)", "Escape y drenaje automático, secado a puerta cerrada con bomba de aire. Tiempo de secado: 18 min"]
        ],
        caracteristicas: [
            "Control simple: se rellena el agua, se elige el programa y el ciclo se realiza de forma automática",
            "Luces indicadoras de cada fase y aviso cuando la esterilización se completa",
            "Bloqueo automático de puerta por presión y cierre de seguridad en la puerta",
            "Protección contra sobrecalentamiento (corta la electricidad) y contra exceso de presión",
            "Opcionales: escape y drenaje automático, secado a puerta cerrada (mejora la eficiencia del secado en un 90 %) y filtro de aire HEPA (retiene el 99.97 % de las partículas)",
            "Accesorios: canasta, juego de bandejas, caja, bolsas de esterilización, filtro de agua RO, destilador de agua y Cham-Mate",
            "Cumple CE, PED 2014/68/EU, EN 61010-1, EN 61010-2-040, EN 61326-1, ISO 13485 y RoHS"
        ]
    },

    /* Soluciones Novarad descritas en los folletos suministrados. */
    {
        "id": "novapacs",
        "categoria": "tecnologia-informacion",
        "marca": "Novarad",
        "modelo": "NovaPACS",
        "modeloDetalle": "Software de imagenología médica",
        "nombre": "Sistema PACS para imágenes médicas",
        "imagen": "/images/productos/novapacs.webp",
        "ficha": "/assets/pdf/novarad-novapacs.pdf",
        "tituloSpecs": "Funciones de la solución",
        "etiquetaFicha": "Ver folleto (PDF)",
        "resumen": "NovaPACS es una solución de imagenología para visualizar, interpretar y comparar estudios médicos. Ofrece flujos de trabajo personalizables y opciones de almacenamiento adaptables a las necesidades de hospitales y centros de diagnóstico.",
        "specs": [
            [
                "Visualización",
                "Ecografías, rayos X, TC, RM y TEP"
            ],
            [
                "Procesamiento",
                "Herramientas de manipulación de imágenes y procesamiento mediante GPU"
            ],
            [
                "Visualización avanzada",
                "Herramientas 3D y 4D, MPR/MIP y fusión de imágenes"
            ],
            [
                "Acceso web",
                "Visor HTML5 y funciones de lectura, dictado e informes basados en la web"
            ],
            [
                "Almacenamiento",
                "Opciones locales, externas, híbridas, virtualizadas y en la nube"
            ],
            [
                "Mamografía",
                "Módulo opcional de visualización y protocolos para mamografía y tomosíntesis"
            ]
        ],
        "caracteristicas": [
            "Listas y flujos de trabajo personalizables para radiología",
            "Enrutamiento inteligente con Intellirouting y gestión remota de preferencias",
            "Herramientas de medición, anotación y comparación de imágenes",
            "Automatización de tareas como sincronización de series, ajuste de tamaño y cine",
            "Herramientas de control de calidad y revisión por colegas",
            "Intercambio de imágenes e información con médicos dentro y fuera del centro"
        ]
    },
    {
        "id": "novaris",
        "categoria": "tecnologia-informacion",
        "marca": "Novarad",
        "modelo": "Nova RIS",
        "modeloDetalle": "Software de gestión de radiología",
        "nombre": "Sistema de información radiológica RIS",
        "imagen": "/images/productos/novaris.webp",
        "ficha": "/assets/pdf/novarad-novaris.pdf",
        "tituloSpecs": "Funciones de la solución",
        "etiquetaFicha": "Ver folleto (PDF)",
        "resumen": "Nova RIS ayuda a organizar el recorrido del paciente y los flujos de trabajo del departamento de radiología, desde la programación de citas hasta la distribución de resultados. Integra herramientas de coordinación, informes y análisis de gestión.",
        "specs": [
            [
                "Programación",
                "Solicitud de citas por el paciente y recordatorios configurables"
            ],
            [
                "Integración",
                "Sincronización entre RIS, PACS, modalidad y sistema financiero"
            ],
            [
                "Interoperabilidad",
                "HL7 bidireccional e integración con historias clínicas electrónicas"
            ],
            [
                "Informes",
                "Herramientas de transcripción, dictado y reconocimiento de voz"
            ],
            [
                "Distribución de resultados",
                "Impresión, fax, correo electrónico, mensajes de texto o HCE mediante HL7"
            ],
            [
                "Gestión",
                "Análisis de procedimientos, productividad y médicos remitentes"
            ],
            [
                "Opcionales",
                "CryptoChart, AlertView, formularios electrónicos personalizados y gestión de facturación financiera"
            ]
        ],
        "caracteristicas": [
            "Lista de trabajo de modalidad incorporada",
            "Alertas para contraindicaciones, procedimientos no programados, preautorizaciones y estudios urgentes",
            "Portal para médicos remitentes con acceso a imágenes e informes y herramientas de programación",
            "Interfaz basada en la web para gestionar el flujo de trabajo de radiología",
            "Codificación CPT e ICD-10 integrada",
            "CryptoChart permite compartir imágenes e informes mediante código QR como opción adicional",
            "AlertView ofrece alertas de texto seguras para teléfonos móviles como opción adicional"
        ]
    },
    /* ------------------- MEDSTEP Y PEARSON (29/11) ------------------ */
    {
        "id": "psi001",
        "nuevo": true,
        "nombre": "Módulo de psicomotricidad para niños de 1 a 3 años",
        "marca": "Medstep",
        "modelo": "PSI-001",
        "categoria": "psicomotricidad",
        "imagen": "/images/productos/medstep-psi-001.webp",
        "ficha": "/assets/pdf/medstep-psi-001.pdf",
        "etiquetaFicha": "Ficha técnica PSI-001 (PDF)",
        "resumen": "Set de 7 piezas de espuma forrada para que los niños de 1 a 3 años trepen, gateen y mantengan el equilibrio con juego seguro. Las piezas se unen con velcro y se arman según la indicación del especialista.",
        "specs": [
            [
                "Edad",
                "De 1 a 3 años"
            ],
            [
                "Medio hexágono con centro vacío",
                "48 cm por lado, 30 cm de alto"
            ],
            [
                "Colchoneta circular",
                "50 cm de diámetro, 10 cm de alto"
            ],
            [
                "Escalera de dos peldaños con velcro",
                "48 cm por lado, 30 cm de alto"
            ],
            [
                "Rampa con velcro",
                "48 cm por lado, 30 cm de alto"
            ],
            [
                "Onda con velcro",
                "48 cm por lado, 30 cm de alto"
            ],
            [
                "Colchoneta",
                "100 × 50 × 15 cm"
            ],
            [
                "Pelotas",
                "100 unidades"
            ]
        ],
        "caracteristicas": [
            "Espuma de alta densidad ZebraParaíso 400",
            "Forro de lino pesado, plastificado y lavable, con cierre de cremallera",
            "Piezas con velcro para unirlas entre sí",
            "Colores azul, verde, amarillo, rojo y naranja, combinables por pieza (opcional)",
            "Medidas aproximadas, con tolerancia de ±5 %; otras características a pedido",
            "Limpieza sin fibra metálica; no dejar líquidos ni aceites sobre la superficie"
        ]
    },
    {
        "id": "psi002",
        "nuevo": true,
        "nombre": "Módulo de psicomotricidad para niños de 3 años a más",
        "marca": "Medstep",
        "modelo": "PSI-002",
        "categoria": "psicomotricidad",
        "imagen": "/images/productos/medstep-psi-002.webp",
        "ficha": "/assets/pdf/medstep-psi-002.pdf",
        "etiquetaFicha": "Ficha técnica PSI-002 (PDF)",
        "resumen": "Set de 18 piezas de espuma forrada para armar circuitos de psicomotricidad con niños de 3 años a más: escaleras, rampas, cubos, rodillos, postes y colchonetas que se unen con velcro.",
        "specs": [
            [
                "Edad",
                "De 3 años a más"
            ],
            [
                "Escalera",
                "60 × 60 cm"
            ],
            [
                "Rodillos (2)",
                "20 × 60 cm y 30 × 60 cm"
            ],
            [
                "Cubos (2)",
                "60 cm y 40 cm por lado"
            ],
            [
                "Colchoneta",
                "120 × 65 × 5 cm"
            ],
            [
                "Cojín redondo quitamiedos",
                "100 × 15 cm"
            ],
            [
                "Cojín redondo",
                "60 × 15 cm"
            ],
            [
                "Postes (2)",
                "120 × 20 cm y 70 × 15 × 20 cm"
            ],
            [
                "Rampas (2)",
                "90 × 60 cm y 70 × 40 cm"
            ],
            [
                "Rampa ondulada",
                "90 × 60 cm"
            ],
            [
                "Triángulos (2)",
                "60 × 50 × 60 cm y 50 × 50 × 15 cm"
            ],
            [
                "Semicírculo",
                "60 × 30 × 120 cm"
            ],
            [
                "Cilindro",
                "30 cm de diámetro × 120 cm de largo"
            ],
            [
                "Soporte en forma de U",
                "60 × 30 × 60 cm"
            ]
        ],
        "caracteristicas": [
            "Espuma de alta densidad ZebraParaíso 400",
            "Forro de lino pesado, plastificado y lavable, con cierre de cremallera",
            "Piezas con velcro para unirlas entre sí",
            "Colores azul, verde, amarillo, rojo y naranja, combinables por pieza (opcional)",
            "Medidas aproximadas, con tolerancia de ±5 %; otras características a pedido",
            "Limpieza sin fibra metálica; no dejar líquidos ni aceites sobre la superficie"
        ]
    },
    {
        "id": "psi003",
        "nuevo": true,
        "nombre": "Módulo de psicomotricidad para bebés menores de 12 meses",
        "marca": "Medstep",
        "modelo": "PSI-003",
        "categoria": "psicomotricidad",
        "imagen": "/images/productos/medstep-psi-003.webp",
        "ficha": "/assets/pdf/medstep-psi-003.pdf",
        "etiquetaFicha": "Ficha técnica PSI-003 (PDF)",
        "resumen": "Set de 8 piezas de espuma forrada y de poca altura para estimular el gateo, el rolado y las primeras posturas de los bebés menores de 12 meses, con superficies suaves y lavables.",
        "specs": [
            [
                "Edad",
                "Menores de 12 meses"
            ],
            [
                "Rectángulo",
                "120 × 50 × 20 cm"
            ],
            [
                "Módulo de 4 ondas pequeñas",
                "120 × 50 × 20 cm"
            ],
            [
                "Rampa",
                "50 × 20 cm"
            ],
            [
                "Módulo forma valle",
                "50 × 20 cm"
            ],
            [
                "Rampa cuarto de luna",
                "50 × 20 cm"
            ],
            [
                "Cilindro",
                "60 × 20 cm"
            ],
            [
                "Soporte para cilindro",
                "60 × 20 cm"
            ],
            [
                "Colchoneta",
                "120 × 65 × 10 cm"
            ]
        ],
        "caracteristicas": [
            "Espuma de alta densidad ZebraParaíso 400",
            "Forro de lino pesado, plastificado y lavable, con cierre de cremallera",
            "Piezas con velcro para unirlas entre sí",
            "Colores azul, verde, amarillo, rojo y naranja, combinables por pieza (opcional)",
            "Medidas aproximadas, con tolerancia de ±5 %; otras características a pedido",
            "Limpieza sin fibra metálica; no dejar líquidos ni aceites sobre la superficie"
        ]
    },
    {
        "id": "wppsi4",
        "nuevo": true,
        "nombre": "Escala de inteligencia de Wechsler para preescolar y primaria",
        "marca": "Test",
        "modelo": "WPPSI-IV",
        "categoria": "evaluacion-psicologica",
        "imagen": "/images/productos/test-wppsi-iv.webp",
        "ficha": "/assets/pdf/test-wppsi-iv.pdf",
        "etiquetaFicha": "Folleto WPPSI-IV (PDF)",
        "resumen": "Cuarta edición de la escala de Wechsler para evaluar la capacidad cognitiva de niños de 2 años y 6 meses a 7 años y 7 meses. Incorpora pruebas de velocidad de procesamiento y un índice de memoria de trabajo.",
        "specs": [
            [
                "Edad de aplicación",
                "De 2 años y 6 meses a 7 años y 7 meses"
            ],
            [
                "Edición",
                "4.ª edición"
            ],
            [
                "Novedades",
                "Pruebas de velocidad de procesamiento e índice de memoria de trabajo"
            ]
        ],
        "caracteristicas": [
            "Cuadernos de estímulos reorganizados para facilitar su uso",
            "Material manipulativo en formato lúdico para niños",
            "Cajas más resistentes y fáciles de guardar",
            "Confirmar el contenido del juego y la disponibilidad al cotizar"
        ]
    },
    {
        "id": "wisc5",
        "nuevo": true,
        "nombre": "Escala de inteligencia de Wechsler para niños",
        "marca": "Test",
        "modelo": "WISC-V",
        "categoria": "evaluacion-psicologica",
        "imagen": "/images/productos/test-wisc-v.webp",
        "ficha": "/assets/pdf/test-wisc-v.pdf",
        "etiquetaFicha": "Folleto WISC-V (PDF)",
        "resumen": "Quinta edición de la escala de Wechsler para evaluar la aptitud intelectual de niños y adolescentes de 6 a 16 años, en papel y lápiz, con corrección manual o en línea en Q-global.",
        "specs": [
            [
                "Edad de aplicación",
                "De 6 años a 16 años y 11 meses"
            ],
            [
                "Clasificación",
                "C"
            ],
            [
                "Tiempo de aplicación",
                "Unos 65 min (10 pruebas principales) o 48 min (7 pruebas para el CI total)"
            ],
            [
                "Formato",
                "Papel y lápiz"
            ],
            [
                "Corrección",
                "Manual y en línea en Q-global (opcional)"
            ]
        ],
        "caracteristicas": [
            "Juego completo: manual técnico y de interpretación, manual de aplicación y corrección, cuadernillo de anotación, cuadernos de estímulos 1 y 2 y cuadernillos de respuestas 1 y 2",
            "Plantillas de corrección para Búsqueda de símbolos, Claves y Cancelación",
            "Caja con 9 cubos bicolores y 2 lápices sin goma",
            "Incluye 25 usos de corrección en línea en Q-global"
        ]
    },
    {
        "id": "wais4",
        "nuevo": true,
        "nombre": "Escala de inteligencia de Wechsler para adultos",
        "marca": "Test",
        "modelo": "WAIS-IV",
        "categoria": "evaluacion-psicologica",
        "imagen": "/images/productos/test-wais-iv.webp",
        "resumen": "Cuarta edición de la escala de Wechsler para evaluar la capacidad cognitiva general de personas de 16 a 90 años, de aplicación individual. Juego completo en maletín, en adaptación española.",
        "specs": [
            [
                "Edad de aplicación",
                "De 16 a 90 años"
            ],
            [
                "Aplicación",
                "Individual"
            ],
            [
                "Tiempo de aplicación",
                "Entre 60 y 90 minutos"
            ],
            [
                "Clasificación",
                "C"
            ],
            [
                "Adaptación española",
                "Septiembre de 2012"
            ],
            [
                "Presentación",
                "Juego completo en maletín"
            ]
        ],
        "caracteristicas": [
            "Incluye manual de aplicación y corrección y manual técnico y de interpretación",
            "Cuadernos de estímulos 1 y 2",
            "Cuadernillo de anotación (25 unidades) y cuadernillos de respuestas 1 y 2 (25 unidades cada uno)",
            "Plantilla de corrección y cubos"
        ]
    },
    /* ------------- MEDSTEP: DESARROLLO INFANTIL (04/12) ------------- */
    {
        "id": "tepsi001",
        "nuevo": true,
        "nombre": "Batería TEPSI para evaluación psicomotora infantil",
        "marca": "Medstep",
        "modelo": "TEPSI-001",
        "categoria": "desarrollo-infantil",
        "imagen": "/images/productos/medstep-tepsi-001.webp",
        "ficha": "/assets/pdf/medstep-tepsi-001.pdf",
        "etiquetaFicha": "Ficha técnica TEPSI-001 (PDF)",
        "resumen": "Materiales manipulativos, cuadernillo de láminas y hojas de registro para que profesionales evalúen la coordinación, el lenguaje y la motricidad infantil con el test TEPSI. Todo en un estuche de transporte.",
        "specs": [
            [
                "Cuadernillo",
                "17 láminas impresas"
            ],
            [
                "Hojas de registro",
                "100 unidades"
            ],
            [
                "Cubos de madera",
                "12, de 2,5 cm por lado"
            ],
            [
                "Tableros de barras",
                "2, de 20 cm por lado, con barras fijas y sueltas"
            ],
            [
                "Tablero de madera",
                "10 × 15 cm, con 3 agujeros"
            ],
            [
                "Bolsas de tela",
                "4, de 15 × 10 cm, rellenas de arena y de esponja"
            ],
            [
                "Estuche de tela",
                "15 × 10 cm, con 2 ojales y 2 botones"
            ],
            [
                "Cuadrados de papel",
                "6, de 10 cm, azul, amarillo y rojo"
            ],
            [
                "Otros",
                "2 vasos, pelota de tenis, 2 lápices N.º 2, 2 agujas de lana de punta roma, hilo de nylon de 200 cm, 4 cordones y 4 globos"
            ]
        ],
        "caracteristicas": [
            "Evalúa coordinación, lenguaje y motricidad",
            "Para uso de profesionales capacitados, según el protocolo del test",
            "Estuche de transporte para tener todo ordenado en la sesión",
            "Dimensiones y colores sujetos a disponibilidad de stock"
        ]
    },
    {
        "id": "tap001",
        "nuevo": true,
        "nombre": "Batería TAP para evaluación del desarrollo infantil",
        "marca": "Medstep",
        "modelo": "TAP-001",
        "categoria": "desarrollo-infantil",
        "imagen": "/images/productos/medstep-tap-001.webp",
        "resumen": "Conjunto de materiales para aplicar el Test Abreviado Peruano (TAP) a niñas y niños de 1 a 30 meses: juguetes, estímulos visuales y auditivos, cartilla e instructivo, en un estuche de transporte.",
        "specs": [
            [
                "Edad",
                "De 1 a 30 meses"
            ],
            [
                "Cartilla",
                "A3 horizontal, con divisiones de 1 a 30 meses"
            ],
            [
                "Instructivo",
                "Instructivo de aplicación del test TAP"
            ],
            [
                "Hojas de registro",
                "50, en block sin espiral"
            ],
            [
                "Espejos",
                "2, de 40 × 40 cm con marco de madera"
            ],
            [
                "Linternas LED",
                "2, de aluminio, con pilas AA"
            ],
            [
                "Cubos",
                "8, de madera roja, 2,5 cm"
            ],
            [
                "Juguetes",
                "Juguete con ruedas, 2 carritos, 2 sonajas, 2 vástagos con aros, 2 pelotas de 10 cm y 2 campanillas"
            ],
            [
                "Material gráfico",
                "2 libros de figuras A4, 500 hojas A4 y 2 juegos de plumones"
            ],
            [
                "Otros",
                "Pañal de tela, 1 kg de frijoles o maíz, 2 cajas de cartón y 2 frascos con tapa"
            ]
        ],
        "caracteristicas": [
            "Evalúa áreas motora, de coordinación, lenguaje y social",
            "Para uso de profesionales capacitados, según el protocolo del test",
            "Estuche de transporte para tener todo ordenado en la sesión",
            "Juguetes, linternas, sonajas y campanillas sujetos a disponibilidad de stock"
        ]
    },
    {
        "id": "eedp001",
        "nuevo": true,
        "nombre": "Batería EEDP para evaluación del desarrollo psicomotor",
        "marca": "Medstep",
        "modelo": "EEDP-001",
        "categoria": "desarrollo-infantil",
        "imagen": "/images/productos/medstep-eedp-001.webp",
        "ficha": "/assets/pdf/medstep-eedp-001.pdf",
        "etiquetaFicha": "Ficha técnica EEDP-001 (PDF)",
        "resumen": "Materiales para aplicar la Escala de Evaluación del Desarrollo Psicomotor (EEDP) en niños de 0 a 24 meses, en un estuche de transporte para la sesión de evaluación.",
        "specs": [
            [
                "Edad",
                "De 0 a 24 meses"
            ],
            [
                "Protocolos EEDP",
                "10 unidades"
            ],
            [
                "Cubos de madera",
                "10, rojos, de 2,5 cm por lado"
            ],
            [
                "Argolla roja",
                "12 cm de diámetro, con cordel de 50 cm"
            ],
            [
                "Campanilla",
                "Metal o bronce, 4 cm de diámetro"
            ],
            [
                "Cuchara de plástico",
                "19 cm, roja o azul"
            ],
            [
                "Palos",
                "2, de 40 cm × 1 cm"
            ],
            [
                "Botella",
                "4 a 4½ cm de alto, 4 cm de diámetro"
            ],
            [
                "Pañal de tela",
                "Blanco, 35 × 35 cm"
            ],
            [
                "Otros",
                "Pastilla polivitamínica, 10 hojas oficio, 4 crayolas y dibujo termolaminado de una muñeca"
            ]
        ],
        "caracteristicas": [
            "Evalúa áreas motora, de coordinación, lenguaje y social",
            "Para uso de profesionales capacitados, según el protocolo de la escala",
            "Estuche de transporte para tener todo ordenado en la sesión",
            "Dimensiones y colores sujetos a disponibilidad de stock"
        ]
    },
    /* ------------- EDAN: MONITORIZACIÓN DEL PACIENTE (09/12) ------------- */
    {
        "id": "edancx",
        "nuevo": true,
        "nombre": "Monitor de paciente preconfigurado",
        "marca": "EDAN",
        "modelo": "Serie CX",
        "modeloDetalle": "Modelos CX10, CX12 y CX15",
        "categoria": "monitorizacion",
        "imagen": "/images/productos/edan-serie-cx.webp",
        "ficha": "/assets/pdf/edan-serie-cx.pdf",
        "etiquetaFicha": "Folleto Serie CX (PDF, inglés)",
        "resumen": "Monitor multiparámetro para la cabecera del paciente y el traslado dentro del hospital, en tres tamaños de pantalla. Mide ECG, presión no invasiva y SpO₂, con CO₂ EDAN G2.",
        "specs": [
            [
                "Uso",
                "Cabecera del paciente y traslado dentro del hospital"
            ],
            [
                "Pantalla",
                "CX10: 10.1 pulgadas; CX12: 13.3 pulgadas; CX15: 15.6 pulgadas"
            ],
            [
                "Resolución",
                "CX10: 1024 × 600; CX12 y CX15: 1920 × 1080"
            ],
            [
                "ECG",
                "3/5 derivaciones; 6/12 opcionales. Detecta hasta 33 tipos de arritmia"
            ],
            [
                "Presión no invasiva (NIBP)",
                "Medición en 15 segundos con iFAST"
            ],
            [
                "SpO₂",
                "iMAT, resistente al movimiento y a la baja perfusión"
            ],
            [
                "CO₂",
                "EDAN G2 (flujo lateral), muestreo desde 50 ml/min"
            ],
            [
                "Conectividad",
                "Wi-Fi de 5G y HDMI"
            ],
            [
                "Montaje",
                "Soporte de pared o soporte rodante MT-206 de liberación rápida"
            ]
        ],
        "caracteristicas": [
            "Control por gestos en la pantalla",
            "Diseño portátil y sin ventilador, que acumula menos polvo",
            "Materiales compatibles con hasta 31 desinfectantes comunes",
            "SpO₂ y presión no invasiva medidas a la vez en la misma extremidad",
            "Apoyo para punción venosa",
            "Confirmar los parámetros y accesorios incluidos al cotizar"
        ]
    },
    {
        "id": "edaniv",
        "nuevo": true,
        "nombre": "Monitor de paciente modular",
        "marca": "EDAN",
        "modelo": "Serie iV",
        "modeloDetalle": "Modelos iV12, iV15 e iV17",
        "categoria": "monitorizacion",
        "imagen": "/images/productos/edan-serie-iv.webp",
        "ficha": "/assets/pdf/edan-serie-iv.pdf",
        "etiquetaFicha": "Folleto Serie iV (PDF, inglés)",
        "resumen": "Monitor multiparámetro modular para UCI, unidad coronaria y sala de operaciones. Los módulos se conectan y funcionan al instante, para sumar parámetros según el paciente, e integra el iV100 de transporte.",
        "specs": [
            [
                "Uso",
                "UCI, unidad coronaria y sala de operaciones"
            ],
            [
                "Pantalla",
                "iV12: 13.3 pulgadas; iV15: 15.6 pulgadas; iV17: 18.5 pulgadas"
            ],
            [
                "Resolución",
                "1920 × 1080, antirreflejo, con ángulo de visión de 170°"
            ],
            [
                "ECG",
                "3/5 derivaciones; 6/12 opcionales"
            ],
            [
                "Parámetros básicos",
                "ECG, respiración, SpO₂, presión no invasiva y temperatura"
            ],
            [
                "Presión invasiva (IBP)",
                "Hasta 8 canales, opcional"
            ],
            [
                "Gasto cardíaco continuo",
                "PresCCO, mínimamente invasivo, opcional"
            ],
            [
                "Anestesia",
                "Gases anestésicos (AG), BIS y NMT, opcionales"
            ],
            [
                "Otros módulos",
                "CO₂, rSO₂ y EEG, opcionales"
            ],
            [
                "Conectividad",
                "Central de monitoreo por cable o Wi-Fi, e historia clínica electrónica por HL7"
            ],
            [
                "Protección",
                "IP22 contra agua y polvo"
            ]
        ],
        "caracteristicas": [
            "Módulos de conexión directa (plug & play)",
            "El iV100 se inserta en la ranura de módulos: al terminar el traslado no se pierden datos del paciente",
            "Puntajes clínicos EWS, GCS y SOFA en el propio monitor",
            "Presión arterial continua no invasiva (CNBP)",
            "Brillo automático, control por gestos y diseño sin ventilador",
            "Confirmar los módulos y parámetros incluidos al cotizar"
        ]
    },
    {
        "id": "iv100",
        "nuevo": true,
        "nombre": "Monitor de transporte de pacientes",
        "marca": "EDAN",
        "modelo": "iV100",
        "categoria": "monitorizacion",
        "imagen": "/images/productos/edan-iv100.webp",
        "ficha": "/assets/pdf/edan-iv100.pdf",
        "etiquetaFicha": "Folleto iV100 (PDF, inglés)",
        "resumen": "Monitor compacto de 1.5 kg para traslados dentro y fuera del hospital, en ambulancia terrestre o aérea. También funciona como monitor de cabecera y como módulo de la Serie iV.",
        "specs": [
            [
                "Uso",
                "Transporte, cabecera del paciente y módulo de la Serie iV"
            ],
            [
                "Pantalla",
                "5.5 pulgadas táctil, 1280 × 720"
            ],
            [
                "Peso",
                "1.5 kg"
            ],
            [
                "Batería",
                "Hasta 11 horas"
            ],
            [
                "Resistencia",
                "IP44 y caídas de hasta 1.2 m"
            ],
            [
                "Normas de transporte",
                "EN 1789 (ambulancia) y EN 13718-1 (ambulancia aérea)"
            ],
            [
                "ECG",
                "3/5/6/12 derivaciones"
            ],
            [
                "Otros parámetros",
                "SpO₂, presión no invasiva, temperatura, presión invasiva (IBP), gasto cardíaco (C.O.) y CO₂, según configuración"
            ],
            [
                "Conectividad",
                "Redes por cable e inalámbricas; central de monitoreo e historia clínica electrónica"
            ]
        ],
        "caracteristicas": [
            "Se conecta solo al entrar en la cobertura de la central de monitoreo",
            "Guarda los datos si la red falla y los reenvía al recuperar la conexión",
            "Se puede usar con una pantalla externa de grado médico",
            "Brillo automático y control por gestos",
            "Amplía sus parámetros con módulos adicionales",
            "Confirmar los parámetros y accesorios incluidos al cotizar"
        ]
    },
    /* ------------- MEDSTEP: INSTRUMENTAL QUIRÚRGICO (20/12) ------------- */
    {
        "id": "setcuraciones",
        "nuevo": true,
        "nombre": "Instrumental para curación de heridas",
        "marca": "Medstep",
        "modelo": "Set de curaciones",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-curaciones.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-curaciones.pdf",
        "etiquetaFicha": "Catálogo Set de curaciones (PDF)",
        "resumen": "Set de instrumental para curaciones: atención de heridas, manipulación de apósitos y preparación de material clínico. Reúne piezas de prensión, hemostasia, exploración y corte.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Curaciones y procedimientos"
            ],
            [
                "Dónde se usa",
                "Tópicos, consultorios y atención ambulatoria u hospitalaria"
            ],
            [
                "Componentes",
                "5 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Pinza de disección estándar sin dientes<br>Pinza portaesponja Gross curva con cremallera<br>Pinza hemostática Kelly recta<br>Sonda acanalada<br>Tijera recta de punta roma-aguda"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para manejo de heridas, apósitos y material de curación",
            "Instrumentos de prensión, hemostasia, exploración y corte",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setpuntos",
        "nuevo": true,
        "nombre": "Instrumental para retirar suturas",
        "marca": "Medstep",
        "modelo": "Set de retiro de puntos",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-retiro-de-puntos.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-retiro-de-puntos.pdf",
        "etiquetaFicha": "Catálogo Set de retiro de puntos (PDF)",
        "resumen": "Set de instrumental para retirar puntos y manejar material en procedimientos de curación. Incluye la tijera Littauer, con instrumentos de corte, disección y hemostasia.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Curaciones y procedimientos"
            ],
            [
                "Dónde se usa",
                "Consultorios, tópicos, servicios de enfermería y salas de curaciones"
            ],
            [
                "Componentes",
                "7 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Mango de bisturí<br>Pinza de disección con dientes<br>Pinza de disección sin dientes<br>Pinza Kelly curva<br>Tijera Littauer para retiro de puntos<br>Riñonera de acero inoxidable<br>Hoja de bisturí"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para el retiro de suturas cutáneas en atención ambulatoria",
            "Instrumentos de corte, disección y hemostasia",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setsuturas",
        "nuevo": true,
        "nombre": "Instrumental para suturar heridas",
        "marca": "Medstep",
        "modelo": "Set de suturas",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-suturas.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-suturas.pdf",
        "etiquetaFicha": "Catálogo Set de suturas (PDF)",
        "resumen": "Set de instrumental para el cierre de heridas y la sutura de tejidos por personal capacitado. Reúne instrumentos de corte, disección, hemostasia y sujeción de agujas.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Curaciones y procedimientos"
            ],
            [
                "Dónde se usa",
                "Urgencias, tópicos, consultorios y cirugía ambulatoria"
            ],
            [
                "Componentes",
                "11 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Mangos de bisturí<br>Pinza Allis para tejidos<br>Pinza de campo Backhaus<br>Pinza de disección con dientes<br>Pinza de disección estándar<br>Pinza Halsted-Mosquito curva<br>Pinza Halsted-Mosquito recta<br>Portaagujas Mayo-Hegar recto<br>Tijera Mayo curva<br>Tijera Mayo recta<br>Riñonera de acero inoxidable"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para procedimientos de reparación y sutura de tejidos",
            "Uso por personal capacitado",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setmenor",
        "nuevo": true,
        "nombre": "Instrumental para cirugía menor",
        "marca": "Medstep",
        "modelo": "Set de pequeñas intervenciones",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-pequenas-intervenciones.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-pequenas-intervenciones.pdf",
        "etiquetaFicha": "Catálogo Set de pequeñas intervenciones (PDF)",
        "resumen": "Set de instrumental de pequeñas intervenciones quirúrgicas. Integra piezas de corte, prensión, disección, hemostasia, separación y sutura, y se configura según la especialidad.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Urgencia, emergencia y cirugía"
            ],
            [
                "Dónde se usa",
                "Urgencias, tópicos y unidades de cirugía ambulatoria"
            ],
            [
                "Componentes",
                "11 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Mangos de bisturí<br>Pinzas Allis para tejidos<br>Pinzas de campo Backhaus<br>Pinzas de disección con y sin dientes<br>Pinzas Halsted-Mosquito rectas y curvas<br>Pinzas hemostáticas Kelly rectas y curvas<br>Pinzas Rochester-Pean rectas<br>Portaagujas Mayo-Hegar<br>Separadores Farabeuf<br>Sonda acanalada Nelaton<br>Tijeras Mayo rectas y curvas"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para procedimientos quirúrgicos menores",
            "Corte, prensión, disección, hemostasia, separación y sutura en un solo set",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setdiu",
        "nuevo": true,
        "nombre": "Instrumental ginecológico para planificación familiar",
        "marca": "Medstep",
        "modelo": "Set de inserción y retiro de DIU",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-insercion-retiro-diu.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-insercion-retiro-diu.pdf",
        "etiquetaFicha": "Catálogo Set de inserción y retiro de DIU (PDF)",
        "resumen": "Set de instrumental para que el profesional de salud inserte y retire dispositivos intrauterinos. Reúne piezas de exposición, exploración y prensión ginecológica, dilatadores y corte.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Ginecología y obstetricia"
            ],
            [
                "Dónde se usa",
                "Consultorios de ginecología, planificación familiar y atención ambulatoria especializada"
            ],
            [
                "Componentes",
                "8 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Espéculo vaginal Graves<br>Espéculo vaginal Cusco con ajuste central<br>Histerómetro Sims maleable y graduado<br>Pinza cervical Pozzi<br>Pinza portaesponja Foerster curva<br>Pinza portaesponja Foerster recta<br>Dilatadores Hegar<br>Tijera Mayo curva"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para la inserción y el retiro de dispositivos intrauterinos",
            "Instrumentos de exposición, exploración y prensión ginecológica",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setlegrado",
        "nuevo": true,
        "nombre": "Instrumental ginecológico para procedimientos uterinos",
        "marca": "Medstep",
        "modelo": "Set de legrado uterino",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-legrado-uterino.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-legrado-uterino.pdf",
        "etiquetaFicha": "Catálogo Set de legrado uterino (PDF)",
        "resumen": "Set de instrumental para legrado uterino cuando esté clínicamente indicado. Incluye curetas de distintos perfiles, dilatadores, instrumentos de exposición y pinzas ginecológicas.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Ginecología y obstetricia"
            ],
            [
                "Dónde se usa",
                "Servicios de ginecología y obstetricia, y centros quirúrgicos"
            ],
            [
                "Componentes",
                "12 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Cureta uterina Gourdet<br>Cureta uterina fenestrada Greene dentada<br>Curetas uterinas Sims cortantes y maleables<br>Curetas uterinas Sims romas rígidas<br>Dilatadores Hegar<br>Espéculo vaginal Graves<br>Histerómetro Sims maleable<br>Pinza Bozemann curva<br>Pinza Winter<br>Pinza portaesponja Foerster recta<br>Pinza tirabala Schroeder<br>Valvas vaginales Doyen"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Curetas de distintos perfiles: cortantes, romas, maleables, rígidas y fenestradas",
            "Uso según el protocolo asistencial de cada establecimiento",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    },
    {
        "id": "setojo",
        "nuevo": true,
        "nombre": "Microinstrumental oftalmológico",
        "marca": "Medstep",
        "modelo": "Set de extracción de cuerpo extraño",
        "categoria": "instrumental-quirurgico",
        "imagen": "/images/productos/medstep-set-extraccion-cuerpo-extrano.webp",
        "notaImagen": "Imagen referencial del instrumental.",
        "ficha": "/assets/pdf/medstep-set-extraccion-cuerpo-extrano.pdf",
        "etiquetaFicha": "Catálogo Set de extracción de cuerpo extraño (PDF)",
        "resumen": "Set de instrumental para valorar y extraer cuerpos extraños oculares cuando el especialista lo indique. Incluye piezas delicadas de exposición, exploración y prensión.",
        "tituloSpecs": "Detalle del set",
        "specs": [
            [
                "Especialidad",
                "Oftalmología"
            ],
            [
                "Dónde se usa",
                "Consultorios y servicios de oftalmología"
            ],
            [
                "Componentes",
                "8 tipos de instrumento"
            ],
            [
                "Instrumentos del set",
                "Blefarostato Barraquer para adulto y pediátrico<br>Separador Desmarres<br>Depresor escleral Schocket<br>Dilatador lacrimal doble Castroviejo<br>Instrumento tipo golf club spud<br>Pinza de joyero recta de punta fina<br>Pinza Douglas Cilia<br>Cánula lacrimal"
            ],
            [
                "Material",
                "Instrumental quirúrgico de acero inoxidable"
            ],
            [
                "Fabricante",
                "SITEC (Pvt.) Ltd., con sistema de gestión de calidad certificado EN ISO 13485:2016"
            ],
            [
                "Garantía",
                "3 años, declarada por el fabricante"
            ]
        ],
        "caracteristicas": [
            "Para procedimientos oftalmológicos de precisión",
            "Blefarostatos en medida para adulto y pediátrica",
            "Marcado láser con la marca, el número de lote y el código del producto",
            "Modelos, medidas y composición según las necesidades de cada cliente",
            "Confirmar las cantidades, medidas y modelos incluidos al cotizar"
        ]
    }
];

/* Dirección de la página propia de cada equipo (la genera scripts/generar-equipos.js).
   Ejemplo: COMEN AX-500 -> /equipos/comen-ax-500.html */
function slugEquipo(p) {
    return `${p.marca} ${p.modelo}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function urlEquipo(p) {
    return `/equipos/${slugEquipo(p)}.html`;
}

/* Dato más útil para comparar equipos desde la tarjeta del catálogo. */
const DATOS_CLAVE = {
    d2mini: "50 tarjetas por hora",
    ax500: "Pantalla táctil de 10,4 pulgadas",
    pn45v: "450 litros",
    fs15v: "150 litros",
    fs20v: "200 litros",
    af140v: "1,400 litros",
    fp30v2: "150 L + 150 L",
    qw618: "Hasta 6000 ml por hora",
    ft70: "Listo en unos 3 minutos",
    ft2800: "2 canales independientes",
    poleax: "Cámara de 16 litros",
    sa232x: "Cámara de 16 litros",
    novapacs: "Visualización 3D y 4D",
    novaris: "Integración HL7",
    psi001: "7 piezas · de 1 a 3 años",
    psi002: "18 piezas · de 3 años a más",
    psi003: "8 piezas · menores de 12 meses",
    wppsi4: "De 2½ a 7½ años",
    wisc5: "De 6 a 16 años",
    wais4: "De 16 a 90 años",
    tepsi001: "Cuadernillo de 17 láminas",
    tap001: "De 1 a 30 meses",
    eedp001: "De 0 a 24 meses",
    edancx: "Pantallas de 10.1 a 15.6 pulgadas",
    edaniv: "Módulos según el paciente",
    iv100: "1.5 kg · batería de hasta 11 h",
    setcuraciones: "5 tipos de instrumento",
    setpuntos: "7 tipos de instrumento",
    setsuturas: "11 tipos de instrumento",
    setmenor: "11 tipos de instrumento",
    setdiu: "8 tipos de instrumento",
    setlegrado: "12 tipos de instrumento",
    setojo: "8 tipos de instrumento",
};
PRODUCTOS.forEach((p) => { p.datoClave = p.datoClave || DATOS_CLAVE[p.id] || ""; });

/* Palabras clave: otros nombres con los que la gente busca cada equipo.
   - alias: se muestran en la ficha ("También lo buscan como") y sirven en el buscador.
   - titulo: título de la página para Google (sin el nombre de la empresa).
   Solo nombres reales del equipo o de su uso; nada de listas repetidas. */
const PALABRAS_CLAVE = {
    edancx: { titulo: "Monitor multiparámetro EDAN CX10, CX12 y CX15 en Perú", alias: ["monitor multiparámetro", "monitor de signos vitales", "monitor de cabecera", "monitor de hospitalización"] },
    edaniv: { titulo: "Monitor modular para UCI EDAN iV12, iV15 e iV17 en Perú", alias: ["monitor multiparámetro modular", "monitor para UCI", "monitor para sala de operaciones", "monitor de cuidados intensivos"] },
    iv100: { titulo: "Monitor de transporte EDAN iV100 para ambulancia en Perú", alias: ["monitor de traslado", "monitor portátil de signos vitales", "monitor para ambulancia", "monitor multiparámetro portátil"] },
    setcuraciones: { titulo: "Set de curaciones en Perú: instrumental para heridas | Medstep", alias: ["set de instrumental para curaciones", "equipo de curaciones", "kit de curación de heridas"] },
    setpuntos: { titulo: "Set para retirar puntos en Perú con tijera Littauer | Medstep", alias: ["set de instrumental para retirar puntos", "equipo de retiro de puntos", "kit para retirar suturas"] },
    setsuturas: { titulo: "Set de suturas en Perú: instrumental quirúrgico | Medstep", alias: ["set de instrumental para suturas", "equipo de sutura", "kit de sutura"] },
    setmenor: { titulo: "Set de cirugía menor en Perú: instrumental | Medstep", alias: ["set de instrumental de pequeñas intervenciones quirúrgicas", "equipo de cirugía menor", "set de cirugía menor"] },
    setdiu: { titulo: "Set de inserción y retiro de DIU en Perú | Medstep", alias: ["set de instrumental para inserción y retiro de DIU", "equipo de inserción de DIU", "kit de DIU"] },
    setlegrado: { titulo: "Set de legrado uterino en Perú: instrumental | Medstep", alias: ["set de instrumental de legrado uterino", "equipo de legrado uterino", "curetas uterinas"] },
    setojo: { titulo: "Set de extracción de cuerpo extraño ocular en Perú | Medstep", alias: ["set de instrumental para extracción de cuerpo extraño", "set oftalmológico", "instrumental oftalmológico"] },
    wppsi4: { titulo: "Test WPPSI-IV en Perú: escala Wechsler de 2 a 7 años", alias: ["test de inteligencia para niños", "prueba de CI preescolar", "test Wechsler preescolar", "WPPSI 4"] },
    wisc5: { titulo: "Test WISC-V en Perú: escala Wechsler de 6 a 16 años", alias: ["test de inteligencia para niños y adolescentes", "prueba de coeficiente intelectual (CI)", "test Wechsler para niños", "WISC 5"] },
    wais4: { titulo: "Test WAIS-IV en Perú: escala Wechsler para adultos", alias: ["test de inteligencia para adultos", "prueba de coeficiente intelectual (CI)", "test Wechsler para adultos", "WAIS 4"] },
    tepsi001: { titulo: "Batería TEPSI en Perú: test de desarrollo psicomotor", alias: ["test TEPSI", "test de desarrollo psicomotor", "kit TEPSI", "maletín TEPSI"] },
    tap001: { titulo: "Batería TAP en Perú: Test Abreviado Peruano, 1 a 30 meses", alias: ["test TAP", "Test Abreviado Peruano", "Test Peruano del Desarrollo", "kit TAP para CRED"] },
    eedp001: { titulo: "Batería EEDP en Perú: desarrollo psicomotor de 0 a 24 meses", alias: ["test EEDP", "Escala de Evaluación del Desarrollo Psicomotor", "kit EEDP", "maletín EEDP"] },
    psi001: { titulo: "Módulo de psicomotricidad de 1 a 3 años en Perú | Medstep", alias: ["material de psicomotricidad", "módulos de espuma para niños", "estimulación temprana", "gimnasio infantil de espuma"] },
    psi002: { titulo: "Módulo de psicomotricidad de 3 años a más en Perú | Medstep", alias: ["circuito de psicomotricidad", "módulos de espuma para niños", "figuras de espuma", "terapia psicomotriz"] },
    pn45v: { titulo: "Refrigerador de 450 litros para farmacia y laboratorio en Perú | Frimed PN45V", alias: ["refrigerador de laboratorio", "refrigeradora para farmacia", "nevera para medicamentos", "refrigerador farmacéutico"] },
    fs15v: { titulo: "Refrigeradora para farmacia de 150 litros en Perú | Frimed FS15V", alias: ["nevera pequeña para medicamentos", "refrigeradora para farmacia", "refrigerador farmacéutico"] },
    fs20v: { titulo: "Refrigeradora para farmacia de 200 litros en Perú | Frimed FS20V", alias: ["nevera para medicamentos", "refrigeradora para farmacia", "refrigerador farmacéutico"] },
    af140v: { titulo: "Refrigerador de 1,400 litros para farmacia hospitalaria en Perú | Frimed AF140V", alias: ["refrigerador para hospital", "refrigerador de dos puertas para medicamentos", "refrigerador farmacéutico de gran capacidad"] },
    fp30v2: { titulo: "Refrigerador de dos compartimentos 150 + 150 litros en Perú | Frimed FP30V/2", alias: ["refrigerador combinado para farmacia", "refrigerador de doble temperatura", "nevera para medicamentos"] },
    psi003: { titulo: "Módulo de psicomotricidad para bebés en Perú | Medstep", alias: ["estimulación temprana para bebés", "módulos de espuma para bebés", "material de estimulación temprana"] }
};
PRODUCTOS.forEach((p) => { const k = PALABRAS_CLAVE[p.id] || {}; p.alias = k.alias || []; p.tituloSEO = k.titulo || ""; });

/* Líneas con página propia (generadas por scripts/generar-equipos.js).
   Las que no figuran aquí siguen abriendo el catálogo con su filtro. */
const PAGINAS_LINEA = {
    monitorizacion: "/lineas/monitores-de-paciente.html",
    refrigeracion: "/lineas/refrigeradores-para-farmacia-y-laboratorio.html",
    calentadores: "/lineas/calentadores-de-sangre-e-infusion.html",
    esterilizadores: "/lineas/autoclaves-de-sobremesa.html",
    "tecnologia-informacion": "/lineas/software-pacs-y-ris.html",
    anestesia: "/lineas/maquinas-de-anestesia-peru.html",
    laboratorio: "/lineas/equipos-de-laboratorio-clinico.html",
    psicomotricidad: "/lineas/modulos-de-psicomotricidad-infantil.html",
    "evaluacion-psicologica": "/lineas/test-psicologicos-peru.html",
    "desarrollo-infantil": "/lineas/evaluacion-desarrollo-infantil.html",
    "instrumental-quirurgico": "/lineas/instrumental-quirurgico-peru.html"
};
function urlLinea(clave) {
    return PAGINAS_LINEA[clave] || `/productos.html#${clave}`;
}
