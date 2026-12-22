/* ==========================================================================
   Textos de las páginas por línea (/lineas/...). Los modelos, fotos y
   especificaciones salen de js/productos-data.js; aquí solo va lo editorial.
   Usar solo datos de las fichas técnicas: nada de precios ni promesas nuevas.

   - comparar: claves de especificación para la tabla comparativa
     ("A|B" = usa A y, si el equipo no la tiene, B). null = sin tabla.
   - compromisos: false oculta la franja de instalación/garantía.
   ========================================================================== */
module.exports = {
    monitorizacion: {
        titulo: "Monitores de paciente multiparámetro en Perú | EDAN",
        h1: "Monitores de paciente",
        descripcion: "Monitores de paciente EDAN: Serie CX preconfigurada, Serie iV modular para UCI e iV100 de transporte. Compara modelos y cotiza en Lima y todo el Perú.",
        intro: [
            "Monitores multiparámetro EDAN para seguir los signos vitales del paciente en hospitalización, UCI, sala de operaciones y traslados.",
            "Hay tres opciones: la Serie CX, preconfigurada y con tres tamaños de pantalla; la Serie iV, modular, que suma parámetros según el paciente; y el iV100, de 1.5 kg, para transporte.",
        ],
        comparar: ["Uso", "Pantalla", "ECG", "Conectividad"],
        criterios: [
            ["Área donde se usará", "Para cabecera y hospitalización general, la Serie CX. Para UCI, unidad coronaria o sala de operaciones, la Serie iV. Para ambulancia y traslados, el iV100."],
            ["Preconfigurado o modular", "La Serie CX llega con sus parámetros definidos. En la Serie iV agregas módulos, como presión invasiva, gasto cardíaco o gases anestésicos, sin cambiar de monitor."],
            ["Continuidad en el traslado", "El iV100 se inserta en la ranura de módulos de la Serie iV. Al llegar a la cama, el monitoreo sigue sin perder los datos del traslado."],
            ["Tamaño de pantalla", "Va desde 5.5 pulgadas en el iV100 hasta 18.5 pulgadas en el iV17. Considera la distancia desde la que el personal leerá los valores."],
        ],
        faq: [
            ["¿Qué mide un monitor multiparámetro?", "Muestra varios signos vitales a la vez: ECG, saturación de oxígeno (SpO₂) y presión no invasiva. Según el modelo y la configuración, también temperatura, CO₂ o presión invasiva."],
            ["¿Cuál conviene para UCI?", "La Serie iV: admite hasta 8 canales de presión invasiva y módulos opcionales de gasto cardíaco, BIS, NMT y gases anestésicos."],
            ["¿Cuál sirve para ambulancia?", "El iV100. Cumple las normas EN 1789 y EN 13718-1 para ambulancia terrestre y aérea, resiste caídas de hasta 1.2 m y su batería dura hasta 11 horas."],
            ["¿Se conectan a una central de monitoreo?", "La Serie iV y el iV100 se conectan a una central de monitoreo y a la historia clínica electrónica. Revisamos contigo la compatibilidad antes de cotizar."],
        ],
        cotizar: { titulo: "¿Necesitas cotizar varios monitores?", texto: "Indícanos la cantidad, el área de destino y la ciudad de entrega. Pide que la propuesta separe:", lista: ["La configuración de cada monitor", "Los accesorios incluidos", "Los opcionales", "El plazo estimado de entrega"] },
        compromisos: false,
    },

    "diagnostico-imagenes": {
        titulo: "Ecógrafos en Perú: portátil y 3D/4D | EDAN Acclarix",
        h1: "Diagnóstico por imágenes",
        descripcion: "Ecógrafos EDAN Acclarix: AX3 portátil tipo laptop y LX85 rodable con 3D/4D. Configuración a tu medida y cotización en Lima y todo el Perú.",
        intro: [
            "Ecógrafos Doppler color EDAN de la serie Acclarix para consultorios, clínicas y hospitales: imagen general, ginecología y obstetricia, cardiología y vascular.",
            "Hay dos opciones: el AX3, portátil tipo laptop de 4.5 kg, y el LX85, rodable, con imagen 3D/4D y monitor de 21.5 pulgadas. Cada ecógrafo se cotiza según tu requerimiento: los transductores, el software y los accesorios se eligen para las aplicaciones que vas a realizar.",
        ],
        comparar: ["Tipo", "Monitor", "Puertos de transductor", "Batería", "Peso"],
        criterios: [
            ["Dónde lo vas a usar", "Si te desplazas entre consultorios, áreas o sedes, o atiendes en emergencias, el AX3 portátil. Para una sala fija de ecografía con alto flujo de pacientes, el LX85 rodable."],
            ["Tipo de estudios", "Para obstetricia con 3D/4D, cardiología avanzada o estudios largos, el LX85 ofrece más puertos y un monitor más grande. Para exámenes generales y procedimientos guiados, el AX3 es suficiente."],
            ["Transductores", "La cantidad y el tipo de transductores dependen de tus aplicaciones: convexo para abdomen y obstetricia, lineal para partes pequeñas y vascular, sectorial para cardiología y endocavitario para ginecología."],
            ["Configuración y presupuesto", "El precio depende de la configuración. Cuéntanos qué estudios harás y armamos la propuesta con lo que necesitas, sin pagar por lo que no vas a usar."],
        ],
        faq: [
            ["¿Qué diferencia hay entre el AX3 y el LX85?", "El AX3 es portátil tipo laptop: pesa 4.5 kg, tiene 2 puertos de transductor activos y funciona con batería. El LX85 es de carro: tiene 5 puertos activos, monitor de 21.5 pulgadas en brazo articulado, imagen 3D/4D y panel regulable en altura."],
            ["¿El precio incluye los transductores?", "La cotización se arma según tu requerimiento y la configuración que elijas: transductores, software y accesorios. Así cada propuesta incluye lo que vas a usar."],
            ["¿Funcionan con batería?", "Sí. El AX3 admite hasta dos baterías, con unas 3 horas de examen; el LX85 tiene dos baterías con unos 80 minutos, útiles para moverlo sin apagarlo."],
            ["¿Incluyen capacitación?", "Sí, capacitamos a tu personal vía remota. Además, ambos equipos traen eLearn, con guías de escaneo en pantalla."],
        ],
        cotizar: { titulo: "Para cotizar tu ecógrafo", texto: "La cotización depende de tu requerimiento y de la configuración. Envíanos por WhatsApp:", lista: ["El modelo que te interesa, o si necesitas portátil o rodable", "Los estudios que vas a realizar (abdomen, obstetricia, cardiología, vascular, etc.)", "Los transductores o accesorios que ya sabes que necesitas", "Tipo de establecimiento y ciudad de entrega"] },
        compromisos: false,
    },

    "instrumental-quirurgico": {
        titulo: "Instrumental quirúrgico en Perú: sets por procedimiento",
        h1: "Instrumental quirúrgico",
        descripcion: "Instrumental quirúrgico en acero inoxidable: 16 sets de curaciones, suturas, cirugía menor, cesárea, ginecología, punción lumbar y oftalmología. Cotiza en todo el Perú.",
        intro: [
            "Sets de instrumental quirúrgico en acero inoxidable, armados por procedimiento para tópicos, consultorios, urgencias y centros quirúrgicos.",
            "Hay dieciséis: curaciones, retiro de puntos, suturas, debridación y limpieza quirúrgica, pequeñas intervenciones, cirugía menor, punción lumbar, parto, laparotomía cesárea, examen ginecológico, revisión del cuello uterino, toma de muestras gineco-obstétricas, crioterapia y cono LEEP, inserción y retiro de DIU, legrado uterino y extracción de cuerpo extraño ocular. Los modelos, las medidas y la composición se adaptan a lo que necesite tu servicio.",
        ],
        unidades: "sets",
        comparar: ["Especialidad", "Dónde se usa", "Componentes"],
        criterios: [
            ["Procedimiento", "Para heridas y apósitos, el set de curaciones. Para cerrar heridas, el de suturas, y para el control posterior, el de retiro de puntos. Para procedimientos quirúrgicos menores hay dos: el de pequeñas intervenciones, más compacto, y el de cirugía menor, más completo, con separadores Volkmann y Roux, riñonera y vaso graduado. Para heridas que requieren limpieza quirúrgica, el de debridación; y para punción lumbar, su set con manómetro espinal."],
            ["Especialidad", "En ginecología y obstetricia hay ocho sets: parto, laparotomía cesárea, examen ginecológico, revisión del cuello uterino, toma de muestras, crioterapia y cono LEEP, inserción y retiro de DIU, y legrado uterino. En oftalmología, el de extracción de cuerpo extraño."],
            ["Composición y medidas", "Cada set parte de una lista base. Puedes pedir otros modelos, medidas o cantidades por pieza según el protocolo de tu establecimiento."],
            ["Rotación y esterilización", "Calcula cuántos sets usas por turno y cuánto demora tu ciclo de limpieza y esterilización, para no quedarte sin instrumental listo."],
        ],
        faq: [
            ["¿De qué material es el instrumental?", "De acero inoxidable. Según el fabricante, la mayoría de las piezas es de acero de grado 420 y algunas son de la serie 300, según su uso."],
            ["¿Qué certificación tiene el fabricante?", "SITEC (Pvt.) Ltd., que fabrica este instrumental, tiene su sistema de gestión de calidad certificado con la norma EN ISO 13485:2016 por TÜV AUSTRIA. El certificado indica vigencia hasta el 23 de septiembre de 2027."],
            ["¿Qué garantía tiene?", "El fabricante declara 3 años de garantía para su instrumental quirúrgico. Las condiciones se confirman en la cotización."],
            ["¿Se puede cambiar el contenido de un set?", "Sí. Los modelos, las medidas y la composición se adaptan a las necesidades de cada cliente. Envíanos tu lista y la revisamos."],
            ["¿Se puede esterilizar en autoclave?", "La limpieza, la desinfección y la esterilización en autoclave deben seguir las instrucciones de uso del fabricante para cada instrumento. También tenemos autoclaves de sobremesa."],
        ],
        cotizar: { titulo: "Para cotizar tu instrumental quirúrgico", texto: "Envíanos estos datos por WhatsApp:", lista: ["Set o procedimiento que necesitas", "Cantidad de sets", "Piezas, modelos o medidas que quieras cambiar o agregar", "Tipo de establecimiento y ciudad de entrega"] },
        compromisos: false,
    },

    refrigeracion: {
        titulo: "Refrigeradores para farmacia, laboratorio y medicamentos en Perú | Frimed",
        h1: "Refrigeradores para farmacia y laboratorio",
        descripcion: "Refrigeradores médicos Frimed para farmacia, laboratorio y hospital, de 150 a 1,400 litros y de +2 °C a +12 °C. Compara los 5 modelos y cotiza en todo el Perú.",
        intro: [
            "Refrigeradores médicos Frimed, también llamados refrigeradoras o neveras para medicamentos. Conservan medicamentos, reactivos y otros productos que requieren cadena de frío, con control digital de temperatura entre +2 °C y +12 °C según el modelo (el FP30V/2 llega hasta +15 °C en cada compartimento).",
            "Hay cinco modelos: desde 150 litros para una farmacia pequeña hasta 1,400 litros para farmacias hospitalarias y almacenes. Todos tienen puerta de vidrio, estantes de acero inoxidable regulables y gas refrigerante R290.",
        ],
        comparar: ["Capacidad", "Rango de temperatura", "Estantes", "Dimensiones externas (A×P×H)", "Potencia"],
        criterios: [
            ["Capacidad", "Calcula el volumen que almacenas hoy y deja margen para crecer. El FS15V y el FS20V (150 y 200 litros) están pensados para farmacias y espacios reducidos; el PN45V (450 litros), para laboratorios y farmacias; el AF140V (1,400 litros), para farmacias hospitalarias y almacenes."],
            ["Espacio disponible", "Revisa ancho, fondo y alto del lugar. Los modelos FS15V y FS20V ocupan 60 × 60 cm; el AF140V, con dos puertas, necesita 1.40 m de ancho."],
            ["Uno o dos compartimentos", "El FP30V/2 tiene dos compartimentos de 150 litros, cada uno con su propio compresor y control, para separar productos que se conservan a temperaturas distintas."],
            ["Instalación eléctrica", "Todos los modelos funcionan a 230 V / 50 Hz. La potencia de cada uno figura en la tabla comparativa."],
        ],
        faq: [
            ["¿Qué rango de temperatura manejan?", "De +2 °C a +12 °C, preajustados a +4 °C. En el FP30V/2 cada compartimento llega hasta +15 °C."],
            ["¿Cuál conviene para una farmacia pequeña?", "El FS15V (150 litros) ocupa poco espacio. Si necesitas un estante más, el FS20V ofrece 200 litros con la misma base de 60 × 60 cm."],
            ["¿En qué se diferencia de una refrigeradora doméstica?", "Está hecha para conservar medicamentos y reactivos: control digital de temperatura entre +2 °C y +12 °C, preajustado a +4 °C, puerta de vidrio para ver el contenido sin abrir y estantes de acero inoxidable regulables."],
            ["¿Cuál conviene para la farmacia de un hospital?", "El AF140V: 1,400 litros con dos puertas de vidrio, pensado para farmacias hospitalarias y almacenes que manejan grandes volúmenes de medicamentos. Para un laboratorio o una farmacia mediana, el PN45V de 450 litros."],
            ["¿Tienen modelos de gran capacidad?", "Sí. El PN45V tiene 450 litros y el AF140V, con dos puertas de vidrio, 1,400 litros para farmacias hospitalarias y almacenes."],
        ],
        cotizar: { titulo: "Para cotizar tu refrigeradora para farmacia", texto: "Envíanos estos datos y te recomendamos el modelo:", lista: ["Volumen que necesitas almacenar, en litros", "Espacio útil: ancho, fondo y alto del lugar", "Acceso de entrega: ancho de puertas, pasillos o escaleras", "Destino (farmacia, laboratorio o almacén) y ciudad"] },
        compromisos: true,
    },

    calentadores: {
        titulo: "Calentadores de sangre e infusión en Perú | Keewell",
        h1: "Calentadores de sangre e infusión",
        descripcion: "Calentadores de sangre y fluidos Keewell para quirófano, emergencias y neonatología. Compara el FT70, QW618 y FT2800 y cotiza en Perú.",
        intro: [
            "Calentadores Keewell que llevan la sangre y los fluidos de infusión a una temperatura cercana a la corporal antes de llegar al paciente.",
            "Hay tres modelos: el FT70, compacto, para infusión a flujo lento o medio y pacientes pediátricos y neonatos; el QW618, para transfusiones de gran volumen; y el FT2800, con dos canales independientes.",
        ],
        comparar: ["Temperatura", "Precisión de temperatura", "Tiempo de calentamiento", "Protección contra líquidos", "Peso neto"],
        criterios: [
            ["Flujo y volumen", "Para transfusiones durante o después de una cirugía y emergencias, el QW618 calienta hasta 6000 ml por hora. Para infusión rutinaria a flujo lento o medio, el FT70 es suficiente."],
            ["Número de vías", "El FT2800 tiene dos canales que funcionan por separado o combinados, útil cuando un mismo paciente recibe dos líneas."],
            ["Tiempo de calentamiento", "El QW618 pasa de 20 °C a 36 °C en menos de 45 segundos; el FT2800 en unos 2 minutos y el FT70 en unos 3 minutos."],
            ["Tamaño y traslado", "El FT70 mide 70 × 25 × 90 mm y pesa 0.7 kg; el QW618 pesa 1.3 kg y el FT2800, 2.3 kg."],
        ],
        faq: [
            ["¿Cuál se usa con neonatos?", "El FT70: según el fabricante, está pensado para infusión en niños y neonatos, además de nutrición enteral y parenteral."],
            ["¿Cuál conviene para quirófano o emergencias?", "El QW618, por su capacidad de hasta 6000 ml por hora, o el FT2800 si necesitas dos canales."],
            ["¿Tienen alarma de temperatura?", "Sí. Los tres modelos tienen alarma de baja temperatura, y el FT70 además protección contra sobrecalentamiento a 42 °C."],
        ],
        compromisos: true,
    },

    esterilizadores: {
        titulo: "Autoclaves de sobremesa en Perú | Sturdy",
        h1: "Autoclaves de sobremesa",
        descripcion: "Autoclaves de sobremesa Sturdy de 16 litros para consultorios, clínicas y laboratorios. Compara la serie Poleax y el SA-232X y cotiza en Perú.",
        intro: [
            "Autoclaves Sturdy de 16 litros para esterilizar instrumental en consultorios, clínicas y laboratorios.",
            "Hay dos opciones: la serie Poleax (SA-230, SA-232 y SA-232V), con controles simples para tareas básicas de esterilización, y el SA-232X, con microprocesador, tanque de agua integrado y secado opcional.",
        ],
        comparar: ["Capacidad de la cámara|Volumen de la cámara", "Temperatura", "Tiempo de esterilización", "Llenado de agua", "Consumo de agua por ciclo"],
        criterios: [
            ["Tipo de control", "El SA-230 se maneja con una perilla de tiempo; el SA-232 y el SA-232V tienen tiempos preestablecidos; el SA-232X usa microprocesador con programas a 121 °C y 134 °C."],
            ["Llenado de agua", "En la serie Poleax el agua se carga a mano en cada sesión. El SA-232X tiene un tanque de 4200 cc: solo se rellena el agua, se elige el programa y se inicia el ciclo."],
            ["Secado", "Si necesitas sacar el instrumental seco, el SA-232X ofrece secado opcional a puerta cerrada con bomba de aire, de 18 minutos."],
            ["Formato", "Todos tienen una cámara de 16 litros. El SA-232V es de formato vertical; los demás, de sobremesa."],
        ],
        faq: [
            ["¿Qué capacidad tienen?", "Todos los modelos tienen una cámara de 16 litros, de Ø 230 × 410 mm."],
            ["¿Cuánto dura un ciclo?", "Depende del modelo y del programa. En el SA-232X, a 134 °C son 4 minutos sin envolver y 15 minutos envuelto; a 121 °C, 15 y 30 minutos."],
            ["¿Funcionan a 110 V?", "El SA-232 y el SA-232X admiten 230 V y 110 V. El SA-230 y el SA-232V funcionan a 230 V."],
        ],
        compromisos: true,
    },

    "tecnologia-informacion": {
        titulo: "Software PACS y RIS para radiología en Perú | Novarad",
        h1: "Software PACS y RIS para radiología",
        descripcion: "NovaPACS y Nova RIS de Novarad para hospitales y centros de diagnóstico por imágenes en Perú: visualización, informes, citas e integración HL7.",
        intro: [
            "Soluciones Novarad para departamentos de radiología y centros de diagnóstico por imágenes.",
            "NovaPACS sirve para visualizar, interpretar, comparar y almacenar estudios. Nova RIS organiza el recorrido del paciente: citas, informes y distribución de resultados. Se pueden implementar por separado o juntos.",
        ],
        comparar: null,
        criterios: [
            ["PACS o RIS", "El PACS trabaja con las imágenes (ecografías, rayos X, TC, RM y TEP). El RIS gestiona la información del servicio: agenda, informes, resultados y productividad."],
            ["Integración", "Nova RIS ofrece HL7 bidireccional e integración con historias clínicas electrónicas, y sincroniza RIS, PACS, modalidades y sistema financiero."],
            ["Almacenamiento", "NovaPACS admite almacenamiento local, externo, híbrido, virtualizado o en la nube, según la infraestructura de tu institución."],
            ["Acceso", "NovaPACS incluye un visor HTML5 y funciones de lectura, dictado e informes desde el navegador."],
        ],
        faq: [
            ["¿Qué diferencia hay entre un PACS y un RIS?", "El PACS almacena y muestra las imágenes médicas; el RIS administra el flujo del servicio de radiología, desde la cita hasta la entrega del resultado."],
            ["¿Se integran con mi sistema actual?", "Nova RIS trabaja con HL7 bidireccional e historias clínicas electrónicas. Revisamos contigo la compatibilidad con tus equipos y sistemas antes de cotizar."],
            ["¿Cómo se implementan?", "La implementación y la capacitación se coordinan contigo. El alcance y las condiciones se definen en la cotización según tu institución."],
        ],
        compromisos: false,
    },

    anestesia: {
        "titulo": "Máquinas de anestesia en Perú | COMEN AX-500",
        "h1": "Máquinas de anestesia",
        "descripcion": "Máquina de anestesia COMEN AX-500 con pantalla táctil de 10,4 pulgadas y modos VCV y PCV. Consulta la configuración y cotiza en Perú.",
        "intro": [
            "La COMEN AX-500 es una máquina para anestesia perioperatoria, con pantalla táctil TFT de 10,4 pulgadas y diseño modular.",
            "Trae los modos Manual/Spont, VCV y PCV, y admite modos ventilatorios y monitorización opcionales según la configuración que se cotice."
        ],
        "comparar": null,
        "criterios": [
            [
                "Modos ventilatorios",
                "Estándar: Manual/Spont, VCV y PCV. Opcionales: PRVC, SIMV-VC, SIMV-PC, SIMV-PRVC, CPAP/PSV y PSVPro; CPB opcional."
            ],
            [
                "Monitorización",
                "BIS, gases anestésicos y CO₂ se agregan como módulos opcionales, según la configuración."
            ],
            [
                "Espacio en sala",
                "Mide 678 × 580 × 1370 mm y pesa 90 kg en la configuración estándar."
            ],
            [
                "Alimentación",
                "100–240 V CA, 50/60 Hz."
            ]
        ],
        "faq": [
            [
                "¿La interfaz está en español?",
                "Sí. La interfaz está disponible en español y otros idiomas."
            ],
            [
                "¿Tiene evacuación de gases anestésicos?",
                "El sistema de evacuación de gases anestésicos (AGSS) es opcional."
            ],
            [
                "¿Qué capacidad tiene el absorbedor de CO₂?",
                "2000 ml, con bypass estándar."
            ]
        ],
        "cotizar": {
            "titulo": "¿Qué debe detallar la propuesta?",
            "texto": "Indica la cantidad y la ciudad de entrega. Pide que la propuesta separe los accesorios incluidos de los opcionales y que indique los módulos y vaporizadores de la configuración, los requisitos de instalación, el plazo de entrega y el alcance del soporte en tu ciudad."
        },
        "compromisos": false
    },

    laboratorio: {
        "titulo": "Identificación microbiana y antibiograma en Perú | DL Biotech",
        "h1": "Identificación microbiana y antibiograma",
        "descripcion": "Sistema DL Biotech D2 Mini para identificación microbiana y antibiograma (ID/AST) con resultados MIC y S/I/R. Cotiza equipo y consumibles en Perú.",
        "intro": [
            "El DL Biotech D2 Mini es un sistema de sobremesa para identificación microbiana y pruebas de susceptibilidad a antimicrobianos (ID/AST) en el laboratorio de microbiología.",
            "Lee al menos 50 tarjetas por hora y entrega resultados de identificación, concentración mínima inhibitoria (MIC) e interpretación S/I/R."
        ],
        "comparar": null,
        "criterios": [
            [
                "Volumen de trabajo",
                "Lee al menos 50 tarjetas por hora. El muestreador automático es opcional."
            ],
            [
                "Espacio en la mesa",
                "Ocupa 215 × 258 mm; mide 215 mm de alto con la pantalla cerrada y 378 mm con la pantalla abierta. Pesa 4,4 kg."
            ],
            [
                "Integración",
                "El folleto describe soporte LIS y WHONET, formato de informe personalizable y funciones estadísticas."
            ],
            [
                "Ambiente de trabajo",
                "Funciona entre 5 y 30 °C, con humedad relativa de hasta 80 %, a 100–240 V CA, 50/60 Hz."
            ]
        ],
        "faq": [
            [
                "¿Cuántos microorganismos identifica?",
                "Más de 500, según la ficha técnica."
            ],
            [
                "¿Detecta mecanismos de resistencia?",
                "Hace seguimiento de mecanismos de resistencia como MRSA, VRE y ESBL."
            ],
            [
                "¿Qué métodos usa?",
                "Colorimetría para la identificación y turbidimetría para la susceptibilidad a antimicrobianos."
            ]
        ],
        "cotizar": {
            "titulo": "¿Cómo comparar el costo de compra?",
            "texto": "Pide precios separados del equipo y de los consumibles, las presentaciones disponibles, los plazos de reposición y las condiciones de servicio. Comparar estos conceptos ayuda a estimar el presupuesto anual."
        },
        "compromisos": false
    },

    psicomotricidad: {
        "titulo": "Módulos de psicomotricidad infantil en Perú | Medstep",
        "h1": "Módulos de psicomotricidad infantil",
        "descripcion": "Módulos de espuma Medstep PSI-003, PSI-001 y PSI-002 para bebés y niños. Compara piezas, medidas y edades, y cotiza en Lima y todo el Perú.",
        "intro": [
            "Módulos de espuma de alta densidad con forro de lino plastificado y lavable, para estimulación temprana y terapia psicomotriz. Las piezas se unen con velcro y se arman según la indicación del especialista.",
            "Hay tres sets según la edad: PSI-003 para bebés menores de 12 meses (8 piezas), PSI-001 de 1 a 3 años (7 piezas) y PSI-002 de 3 años a más (18 piezas)."
        ],
        "comparar": [
            "Edad",
            "Colchoneta"
        ],
        "criterios": [
            [
                "Edad de los niños",
                "Menores de 12 meses: PSI-003, con piezas de poca altura para el gateo y el rolado. De 1 a 3 años: PSI-001, para trepar, gatear y mantener el equilibrio. De 3 años a más: PSI-002, para armar circuitos."
            ],
            [
                "Espacio disponible",
                "Mide el ancho y el largo del ambiente. En el PSI-002 las piezas más largas (poste, semicírculo y cilindro) miden 120 cm; las colchonetas del PSI-003 y del PSI-001 miden 120 × 65 cm y 100 × 50 cm."
            ],
            [
                "Colores",
                "Azul, verde, amarillo, rojo y naranja. Puedes combinar el color de cada pieza (opcional)."
            ],
            [
                "Limpieza",
                "El forro es plastificado y lavable, con cierre de cremallera. Se limpia sin fibra metálica y sin dejar líquidos ni aceites sobre la superficie."
            ]
        ],
        "faq": [
            [
                "¿Qué set conviene para estimulación temprana?",
                "Para bebés menores de 12 meses, el PSI-003. De 1 a 3 años, el PSI-001."
            ],
            [
                "¿De qué material son?",
                "Espuma de alta densidad ZebraParaíso 400 con forro de lino pesado, plastificado y lavable."
            ],
            [
                "¿Las medidas son exactas?",
                "Son aproximadas, con una tolerancia de ±5 %. Otras características se pueden pedir al cotizar."
            ]
        ],
        "cotizar": {
            "titulo": "¿Qué conviene medir antes de cotizar?",
            "texto": "Anota el ancho y el largo del ambiente y el espacio de acceso. Al pedir la cotización, indica:",
            "lista": [
                "El set o los sets que necesitas y la cantidad",
                "Los colores por pieza, si quieres combinarlos",
                "La ciudad de entrega"
            ]
        },
        "compromisos": false
    },

    "evaluacion-psicologica": {
        "titulo": "Test psicológicos WPPSI-IV, WISC-V y WAIS-IV en Perú",
        "h1": "Test de inteligencia Wechsler",
        "descripcion": "Escalas Wechsler WPPSI-IV (2½ a 7½ años), WISC-V (6 a 16 años) y WAIS-IV (16 a 90 años). Consulta la edición y el contenido del juego, y cotiza en Perú.",
        "intro": [
            "Escalas de Wechsler para evaluar la capacidad cognitiva de niños, adolescentes y adultos, de uso profesional.",
            "Hay tres escalas según la edad: WPPSI-IV de 2 años y 6 meses a 7 años y 7 meses, WISC-V de 6 años a 16 años y 11 meses y WAIS-IV de 16 a 90 años."
        ],
        "comparar": [
            "Edad de aplicación",
            "Tiempo de aplicación"
        ],
        "criterios": [
            [
                "Edad de la persona evaluada",
                "Entre los 6 años y los 7 años y 7 meses se superponen el WPPSI-IV y el WISC-V; a los 16 años, el WISC-V y el WAIS-IV. Elige según el protocolo de tu servicio."
            ],
            [
                "Corrección",
                "El WISC-V se corrige a mano o en línea en Q-global; el juego incluye 25 usos de corrección en línea."
            ],
            [
                "Edición e idioma",
                "Confirma al cotizar la edición y el idioma que necesitas. El WAIS-IV corresponde a la adaptación española de septiembre de 2012."
            ],
            [
                "Requisitos de compra",
                "El WISC-V y el WAIS-IV tienen clasificación C. Consulta los requisitos de compra al cotizar."
            ]
        ],
        "faq": [
            [
                "¿Qué escala corresponde a cada edad?",
                "WPPSI-IV de 2 años y 6 meses a 7 años y 7 meses; WISC-V de 6 años a 16 años y 11 meses; WAIS-IV de 16 a 90 años."
            ],
            [
                "¿Cuánto dura la aplicación?",
                "El WISC-V, unos 65 minutos con las 10 pruebas principales o 48 minutos con las 7 del CI total. El WAIS-IV, entre 60 y 90 minutos."
            ],
            [
                "¿Qué incluye el juego del WAIS-IV?",
                "Manuales de aplicación, corrección e interpretación, cuadernos de estímulos 1 y 2, cuadernillos de anotación y de respuestas, plantilla de corrección y cubos, en maletín."
            ]
        ],
        "cotizar": {
            "titulo": "¿Qué debes confirmar al solicitar una propuesta?",
            "texto": "Indica la prueba, la edición y el idioma que necesitas. Consulta los componentes del juego, las condiciones de licencia, los requisitos de compra profesional y la disponibilidad de reposiciones."
        },
        "compromisos": false
    },

    "desarrollo-infantil": {
        "titulo": "Baterías de desarrollo infantil en Perú: TEPSI, TAP y EEDP",
        "h1": "Baterías TEPSI, TAP y EEDP",
        "descripcion": "Baterías Medstep para aplicar el TEPSI, el Test Abreviado Peruano (TAP) y la EEDP. Compara edades y contenido del kit y cotiza para tu institución en Perú.",
        "intro": [
            "Materiales para que profesionales capacitados apliquen tres pruebas de desarrollo infantil, cada uno en su estuche de transporte.",
            "La EEDP evalúa de 0 a 24 meses y el TAP de 1 a 30 meses; ambos cubren las áreas motora, de coordinación, lenguaje y social. El TEPSI evalúa coordinación, lenguaje y motricidad."
        ],
        "comparar": [
            "Edad",
            "Hojas de registro|Protocolos EEDP"
        ],
        "criterios": [
            [
                "Prueba que aplica tu servicio",
                "Elige la batería según el protocolo que usa tu equipo: TEPSI, Test Abreviado Peruano (TAP) o Escala de Evaluación del Desarrollo Psicomotor (EEDP)."
            ],
            [
                "Edad del niño",
                "EEDP de 0 a 24 meses; TAP de 1 a 30 meses. Para el TEPSI, revisa el rango de edad en el protocolo del test."
            ],
            [
                "Material de registro",
                "El TEPSI incluye 100 hojas de registro, el TAP 50 y la EEDP 10 protocolos. Consulta por reposiciones al cotizar."
            ],
            [
                "Disponibilidad",
                "Algunos materiales, como juguetes, colores y dimensiones, están sujetos a disponibilidad de stock."
            ]
        ],
        "faq": [
            [
                "¿Quién puede aplicar estas pruebas?",
                "Profesionales capacitados, siguiendo el protocolo de cada test."
            ],
            [
                "¿Cuál evalúa a bebés desde el nacimiento?",
                "La EEDP, de 0 a 24 meses."
            ],
            [
                "¿Qué incluye cada batería?",
                "Los materiales manipulativos y de registro que pide cada prueba, en un estuche de transporte. El detalle está en cada ficha."
            ]
        ],
        "cotizar": {
            "titulo": "¿Cómo pedir una cotización comparable?",
            "texto": "Indica la batería, la cantidad y la ciudad de entrega. Pide el detalle de las piezas y materiales incluidos y consulta por la disponibilidad de reposiciones."
        },
        "compromisos": false
    },
};
