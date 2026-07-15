/* =====================================================================
   CONTENIDO DEL CURSO — Política Nacional de Calidad en Salud 2026-2035
   Fuente única: documento técnico de la PNCS (MSPS, Oficina de Calidad,
   mayo 2026) y Resolución 1058 de 2026 del MSPS. Todo el contenido aquí
   es fiel a esos documentos: se cita o parafrasea, sin agregar datos,
   cifras o normas que no figuren en las fuentes originales.
   ===================================================================== */

const GLOSARIO = [
  { term: "Actores en salud", def: "Personas e instituciones que, de manera directa o indirecta, intervienen en el proceso de atención y gestión en salud. Se agrupan en: usuarios del sector salud, prestadores de servicios de salud, operadores logísticos de tecnologías en salud, gestores farmacéuticos y servicios de apoyo, entidades responsables de la gestión del aseguramiento en salud y entidades gubernamentales y de control." },
  { term: "Atención centrada en las personas", def: "Enfoque de atención que adopta las perspectivas de las personas, cuidadores, familias y comunidades de manera activa, respondiendo a sus necesidades y preferencias de forma humana y holística. Se organiza en torno a las necesidades y expectativas de salud, más que a las enfermedades (OMS, 2015)." },
  { term: "Atención humanizada en salud", def: "Realización práctica de una disposición-acción solidaria que vincula el talento humano habilidosamente ético y la virtuosidad institucional, para garantizar los cuidados y beneficios necesarios y que las personas alcancen y mantengan una vida saludable." },
  { term: "Calidad de la atención en salud", def: "Provisión de servicios de salud a individuos y colectivos de manera accesible y equitativa, a través de un nivel profesional óptimo, considerando el balance entre beneficios, riesgos y costos, con el propósito de lograr la adhesión y satisfacción de las personas (MSPS, 2016a)." },
  { term: "Cuidado", def: "Capacidades, decisiones y acciones que el individuo toma para proteger su salud, la de su familia, la comunidad y su entorno. Se sustenta en el autocuidado; involucra también el deber de la sociedad y los sistemas de salud de generar ganancias en salud." },
  { term: "Cuidado Humanizado", def: "Práctica de brindar cuidados centrados en la persona, con énfasis en el respeto, la dignidad, la empatía, la atención integral y la comprensión de sus sistemas de pensamiento y comportamiento diferencial." },
  { term: "Cuidado integral de la salud", def: "Proceso ordenador de la gestión territorial integral en salud pública que integra el aseguramiento, el acceso efectivo y de calidad, y la integralidad, continuidad y resolutividad de la respuesta en salud desde la promoción hasta los cuidados paliativos, fundamentado en la participación de los actores del sector y la comunidad." },
  { term: "Entidades gubernamentales y de control", def: "Instituciones del orden nacional y territorial con funciones de rectoría, regulación, planeación, seguimiento y control sobre el sistema de salud: MSPS, entidades territoriales departamentales, distritales y municipales, y entes de control y vigilancia competentes." },
  { term: "Entidades responsables de la gestión del aseguramiento en salud", def: "Incluye las Entidades Promotoras de Salud (EPS) o quien haga sus veces, las entidades adaptadas y los regímenes especiales y de excepción." },
  { term: "Humanización", def: "Sustantivación del verbo humanizar: toda actividad orientada a promover, contribuir y fortalecer el desarrollo humano, basada en el respeto, la dignidad humana, la solidaridad y la corresponsabilidad entre personas y actores del sector salud." },
  { term: "Humanización en Salud", def: "Aplicación, en la práctica del talento humano en salud, de actitudes, aptitudes y habilidades morales que promueven y guían el relacionamiento solidario y constructivo entre los diferentes actores del sector salud, para garantizar los cuidados necesarios hacia una vida saludable." },
  { term: "Operadores Logísticos de Tecnologías en Salud / Gestores farmacéuticos y servicios de apoyo", def: "Personas naturales o jurídicas que realizan total o parcialmente los procesos de la cadena de abastecimiento de tecnologías en salud, medicamentos, insumos, dispositivos médicos y servicios tercerizados (alimentos, aseo, vigilancia, tecnología, entre otros) que apoyan el funcionamiento del sistema de salud." },
  { term: "Personal de Salud", def: "Todo el personal que interviene en la promoción, educación, información, prevención, diagnóstico, tratamiento, rehabilitación y paliación de la enfermedad dentro de la estructura organizacional de la prestación de servicios de salud. El trabajo colaborativo interprofesional (TCI) es el mecanismo del talento humano en salud (THS) para mejorar el trabajo articulado entre perfiles y profesiones." },
  { term: "Prestadores de servicios de salud", def: "Cualquier persona natural o jurídica, pública, privada o mixta, debidamente habilitada para prestar servicios de atención en salud intramural o extramural: infraestructura física, consultorios, clínicas, hospitales, centros médicos, laboratorios, unidades móviles y ambulancias, entre otros." },
  { term: "Usuarios del sector salud", def: "Personas afiliadas al régimen contributivo, subsidiado, regímenes especiales y de excepción, planes de medicina prepagada; y personas no afiliadas a ningún sistema de aseguramiento que acceden a servicios conforme a la normativa vigente." },
];

const SIGLAS = [
  ["APS","Atención Primaria en Salud"],["BID","Banco Interamericano de Desarrollo"],
  ["CEPAL","Comisión Económica para América Latina y el Caribe"],["CONPES","Consejo Nacional de Política Económica y Social"],
  ["DNP","Departamento Nacional de Planeación"],["EPS","Entidades Promotoras de Salud"],
  ["IPS","Instituciones Prestadoras de Servicios de Salud"],["MSPS","Ministerio de Salud y Protección Social"],
  ["ODS","Objetivos de Desarrollo Sostenible"],["OMS","Organización Mundial de la Salud"],
  ["ONCAS","Observatorio Nacional de Calidad en Salud"],["PAMEC","Programa de Auditoría para el Mejoramiento de la Calidad"],
  ["PBS","Plan de Beneficios en Salud"],["PDSP","Plan Decenal de Salud Pública"],
  ["PNCS","Política Nacional de Calidad en Salud"],["PNHS","Política Nacional de Humanización en Salud"],
  ["PNMCS","Plan Nacional de Mejoramiento de la Calidad en Salud"],["PPTHS","Política Pública de Talento Humano en Salud"],
  ["PQRS","Peticiones, Quejas, Reclamos y Sugerencias"],["REPS","Registro Especial de Prestadores de Servicios de Salud"],
  ["RIIS","Redes Integrales e Integradas de Salud"],["SIC","Sistema de Información para la Calidad"],
  ["SNCA","Subsistema Nacional de Calidad"],["SOGCS","Sistema Obligatorio de Garantía de Calidad en Salud"],
  ["SUA","Sistema Único de Acreditación"],["SUH","Sistema Único de Habilitación"],
];

const NORMATIVA_GENERAL = [
  { year:"1979", name:"Ley 9 de 1979", desc:"Marco general de las condiciones sanitarias del país; regula vigilancia sanitaria, control de riesgos y funcionamiento de establecimientos." },
  { year:"1991", name:"Constitución Política (art. 4, 48 y 49)", desc:"Norma de normas del ordenamiento jurídico; establece la seguridad social como servicio público obligatorio (art. 48) y la atención en salud como servicio público a cargo del Estado, en condiciones de eficiencia, universalidad y dignidad (art. 49)." },
  { year:"1993", name:"Ley 100 de 1993", desc:"Estructuró el Sistema General de Seguridad Social en Salud (SGSSS), con principios de eficiencia, universalidad, solidaridad, integralidad, unidad y participación. El numeral 9 del art. 153 consagra la calidad como fundamento del servicio público." },
  { year:"2001", name:"Acto Legislativo N.º 01 de 2001", desc:"Reformó el régimen de transferencias de la Nación a entidades territoriales, creando el Sistema General de Participaciones (SGP)." },
  { year:"2001", name:"Ley 715 de 2001 (art. 42.1)", desc:"Normas orgánicas sobre competencias y recursos entre la Nación y entidades territoriales; asigna a la Nación formular las políticas del sector salud y coordinar su ejecución, seguimiento y evaluación." },
  { year:"2007", name:"Ley 1122 de 2007", desc:"Ajustó el SGSSS priorizando el mejoramiento de la prestación de servicios: dirección, universalización, financiación, equilibrio del sistema, salud pública e inspección, vigilancia y control." },
  { year:"2007", name:"Ley 1164 de 2007 (Talento Humano en Salud)", desc:"Regula la planeación, formación, vigilancia y control del ejercicio, desempeño y ética del talento humano en salud; ordena un sistema de formación continua (art. 34)." },
  { year:"2008", name:"Sentencia T-760 de 2008 (Corte Constitucional)", desc:"Hito jurisprudencial: define el derecho a la salud como derecho fundamental autónomo; ordena medidas estructurales al Estado." },
  { year:"2010", name:"Ley 1419 de 2010", desc:"Lineamientos para el desarrollo de la telesalud: telemedicina y teleeducación en salud." },
  { year:"2011", name:"Ley 1438 de 2011", desc:"Fortalece el SGSSS mediante un modelo de prestación en el marco de la estrategia de Atención Primaria en Salud (APS), con acción coordinada del Estado, instituciones y sociedad." },
  { year:"2014", name:"Sentencia C-313 de 2014 (Corte Constitucional)", desc:"La organización en redes de servicios incide en la garantía de eficacia y acceso; precisa la diferencia entre \"redes integrales\" y \"redes integradas\"." },
  { year:"2015", name:"Ley Estatutaria 1751 de 2015", desc:"Reconoce la salud como derecho fundamental autónomo; obliga al Estado a garantizar la prestación con calidad, eficiencia, accesibilidad y oportunidad." },
  { year:"2016", name:"Decreto 780 de 2016", desc:"Decreto Único Reglamentario del Sector Salud; compila la normatividad. Incorpora el Decreto 1011 de 2006 que reglamenta el SOGCS, define 5 características (accesibilidad, oportunidad, seguridad, pertinencia, continuidad) y 4 componentes (SUH, Auditoría/PAMEC, SUA, SIC)." },
  { year:"2018", name:"Decreto 682 de 2018", desc:"Condiciones de autorización, habilitación y permanencia de EPS; exige Sistema de Gestión de Riesgos articulado con la Política de Atención Integral en Salud (PAIS)." },
  { year:"2019", name:"Ley 1955 de 2019 (art. 243)", desc:"Incorpora formalmente a los Operadores Logísticos de Tecnologías en Salud y Gestores Farmacéuticos como integrantes del SGSSS." },
  { year:"2019", name:"CONPES 3975 de 2019", desc:"Política Nacional para la Transformación Digital e Inteligencia Artificial; soporte para modernizar el Sistema de Información para la Calidad." },
  { year:"2019", name:"Resolución 2654 de 2019 (Telesalud y Telemedicina)", desc:"Parámetros técnicos para la práctica de la telemedicina y uso de TIC en salud." },
  { year:"2019", name:"ONU — Declaración política de Cobertura Sanitaria Universal", desc:"Adoptada el 10 de octubre de 2019 (Resolución A/RES/74/2); reafirma el compromiso de ofrecer progresivamente cobertura con servicios sanitarios esenciales de calidad." },
  { year:"2023", name:"Ley 2294 de 2023 (Plan Nacional de Desarrollo 2022-2026)", desc:"\"Colombia Potencia Mundial de la Vida\": Eje de Transformación 2 orienta el sistema hacia un Modelo de Salud Preventivo, Predictivo y Resolutivo; impulsa la reorganización en Redes Integrales e Integradas de Salud (RIIS)." },
  { year:"2023", name:"Resolución 2367 de 2023", desc:"El MSPS modificó el Plan Decenal de Salud Pública 2022-2031 y lo estableció como política de Estado orientada a reducir inequidades en salud." },
  { year:"2025", name:"Decreto 351 de 2025 (Plan Nacional de Salud Rural)", desc:"Incorpora la Parte 13 al Libro 2 del Decreto 780/2016; línea de \"Garantía de la calidad en salud para las personas, familias y comunidades rurales\"." },
  { year:"2025", name:"Resolución 1444 de 2025", desc:"Adoptó la Política Pública del Talento Humano en Salud (PPTHS)." },
  { year:"2025", name:"Resolución 1597 de 2025 (art. 9.3)", desc:"Disposiciones para la gestión territorial integral de la salud pública, incluida la gestión del Plan de Intervenciones Colectivas (PIC); establece el cuidado integral de la salud como proceso transversal." },
];

const NORMATIVA_CALIDAD = [
  { year:"1993", name:"Ley 100 de 1993", desc:"Creó el SGSSS; introdujo la obligación de brindar servicios de salud con calidad, integralidad y oportunidad. En el art. 227 dispuso la implementación de un Sistema Obligatorio de Garantía de Calidad de la Atención en Salud, con auditoría médica obligatoria en las EPS." },
  { year:"2006", name:"CONPES 3446 de 2006", desc:"\"Lineamientos para una política nacional de calidad\": define el objetivo del Subsistema Nacional de Calidad (SNCA) y establece que el SOGCS y el SNNCM deben ser compatibles y convergentes." },
  { year:"2006", name:"Decreto 1011 de 2006", desc:"Reglamenta el Sistema Obligatorio de Garantía de Calidad de la Atención en Salud (SOGCS), luego compilado en el Decreto 780 de 2016." },
  { year:"2007", name:"Ley 1122 de 2007 (art. 1)", desc:"Reforma el SGSSS con enfoque en calidad: fortalecimiento del sistema de habilitación y acreditación, creación de indicadores de calidad, PQRS, auditoría (PAMEC), seguridad del paciente y supervisión/sanción por la Superintendencia Nacional de Salud." },
  { year:"2008", name:"Política de Seguridad del Paciente", desc:"Lineamientos para la implementación de la Política de Seguridad del Paciente (2008), reforzada en 2010 con la Guía técnica de buenas prácticas para la seguridad del paciente; identifica, previene y reduce riesgos en la atención." },
  { year:"2011", name:"Ley 1438 de 2011 (arts. 62, 63, 107, 111)", desc:"Los servicios deben atender al paciente según evidencia científica, de forma integral, segura, oportuna y humanizada. Ordena el Plan Nacional de Mejoramiento de Calidad (art. 107) y un sistema de evaluación y calificación pública anual de entidades territoriales, EPS e IPS (art. 111)." },
  { year:"2014", name:"Decreto 903 de 2014", desc:"Disposiciones sobre el Sistema Único de Acreditación en Salud: proceso voluntario, gradual y progresivo; crea el Registro Especial de Acreditadores certificados." },
  { year:"2014", name:"Resolución 2082 de 2014", desc:"Operatividad del Sistema Único de Acreditación: siete ejes trazadores (atención centrada en el usuario, gestión clínica segura, humanización, gestión del riesgo, gestión de tecnología, transformación cultural y responsabilidad social) y ciclo de acreditación." },
  { year:"2015", name:"Ley Estatutaria 1751 de 2015 (arts. 2, 6, 7, 8, 10)", desc:"Declara la salud derecho fundamental autónomo. Art. 6: elementos de disponibilidad, accesibilidad, calidad e idoneidad profesional. Art. 7: evaluación anual de indicadores de goce efectivo del derecho." },
  { year:"2016", name:"Resolución 256 de 2016", desc:"Regula el Sistema de Información para la Calidad; indicadores en cuatro dominios: efectividad, seguridad, gestión del riesgo y experiencia del paciente." },
  { year:"2016", name:"Decreto 780 de 2016 (art. 2.5.1.1.3 y 2.5.1.2)", desc:"Define el SOGCS y sus atributos (accesibilidad, oportunidad, seguridad, pertinencia, continuidad) y sus 4 componentes estratégicos: SUH, PAMEC, SUA y SIC." },
  { year:"2016", name:"Resolución 1441 de 2016", desc:"Estándares, criterios y procedimientos para habilitación de Redes Integrales de Prestadores de Servicios de Salud (RIPSS)." },
  { year:"2019", name:"Resolución 3100 de 2019", desc:"Procedimientos y condiciones de inscripción de prestadores y habilitación de servicios de salud; adopta el Manual de Inscripción de Prestadores y Habilitación de Servicios de Salud (regula el SUH)." },
  { year:"2020", name:"Ley 2015 de 2020", desc:"Regula la creación y funcionamiento de la Historia Clínica Electrónica Interoperable." },
  { year:"2021", name:"Resolución 497 de 2021", desc:"Criterios y estándares técnicos para autorización, habilitación y permanencia de entidades responsables del aseguramiento en salud." },
  { year:"2023", name:"Resolución 544 de 2023", desc:"Modifica la Resolución 3100 de 2019: condiciones de habilitación técnica, patrimonial, financiera y tecnológica; regula transporte especial de pacientes; actualiza el REPS." },
  { year:"2024", name:"Resolución 2696 de 2024 (art. 3)", desc:"Define siete atributos de calidad para prestadores de atención primaria: accesibilidad, oportunidad, seguridad, pertinencia, continuidad, coordinación y sustentabilidad ambiental." },
  { year:"2025", name:"Resolución 465 de 2025", desc:"Actualiza el marco operativo del SUH, modificando la Resolución 3100/2019 (ajustada por la 544/2023); directrices de inscripción, habilitación y autoevaluación." },
  { year:"2026", name:"Resolución 1058 de 2026", desc:"\"Por la cual se adopta e implementa la Política Nacional de Calidad en Salud 2026-2035\". Es el acto administrativo que formaliza y pone en vigor la PNCS y su anexo técnico." },
];

/* ---------- Ejes estratégicos: líneas operativas y acciones (Parte II, cap. 7) ---------- */
const EJES = [
  {
    id: "eje1", numero: 1, color:"verde",
    titulo: "Integralidad de la atención en salud",
    intro: "La atención en salud debe garantizar una respuesta integral, continua, oportuna y coordinada a las necesidades de las personas a lo largo del curso de vida, así como de sus familias y comunidades. Su propósito es conservar la salud, prevenir la enfermedad, diagnosticar y tratar tempranamente, promover la recuperación y rehabilitación, y asegurar un proceso digno de final de vida. La integralidad implica evitar la fragmentación en la responsabilidad del cuidado, de manera que los prestadores actúen articuladamente dentro de las Redes Integrales e Integradas de Salud (RIIS), bajo un enfoque diferencial territorial/poblacional y conforme a los principios de la APS.",
    lineas: [
      {
        codigo:"1.1", titulo:"Gobernanza de la calidad y la humanización",
        desc:"Fortalecer la participación, articulación y coordinación entre los integrantes del sistema de salud para la formulación, ejecución, seguimiento y evaluación de estrategias que promuevan la calidad, la humanización y la corresponsabilidad social en la atención en salud. Busca consolidar una gobernanza multinivel basada en la evidencia, la transparencia, la participación ciudadana y el uso estratégico de la información.",
        acciones: [
          { letra:"a", texto:"Crear una instancia colegiada para la gobernanza de la calidad y la humanización en salud con participación de los integrantes del sistema de salud que oriente la definición de lineamientos, estrategias, acciones y que realice seguimiento y evaluación de la mejora.", resp:"MSPS, Superintendencia Nacional de Salud, Instituto Nacional de Salud, INVIMA." },
          { letra:"b", texto:"Incluir en los espacios de rendición de cuentas de los actores del territorio los resultados de la analítica de datos cuantitativos y cualitativos relacionados con la calidad y la humanización en salud.", resp:"Secretarías de Salud, EPS, IPS públicas, Ciudadanía." },
          { letra:"c", texto:"Incluir en los Planes de acción derivados del plan territorial en salud, u otros instrumentos de control, acciones para la gobernanza de la calidad y humanización en salud.", resp:"MSPS, Secretarías de Salud, EPS, IPS, Gestores Farmacéuticos, Operadores Logísticos de Tecnologías en Salud." },
          { letra:"d", texto:"Renovar el Observatorio Nacional de Calidad de la Atención (ONCAS), para que sirva como plataforma en la referenciación nacional e internacional de buenas prácticas en calidad y humanización.", resp:"MSPS." },
          { letra:"e", texto:"Generar o fortalecer escenarios permanentes de articulación entre actores de salud y/o con otros sectores, que promuevan alianzas estratégicas para mentoring, cooperación, intercambio de experiencias, buenas prácticas y corresponsabilidad en el cuidado integral.", resp:"Secretarías de Salud, EPS, IPS, Gestores Farmacéuticos, Operadores Logísticos de Tecnologías en Salud, grupos de valor/partes interesadas." },
        ]
      },
      {
        codigo:"1.2", titulo:"Redes Integrales e Integradas de Salud (RIIS)",
        desc:"La organización, coordinación y articulación de prestadores, proveedores de tecnologías en salud, EPS y demás integrantes del sistema, liderada por entidades departamentales o distritales, debe responder a integralidad, integración, complementariedad y coordinación funcional según capacidad resolutiva, operativa y de gestión. Las RIIS, estructuradas bajo los atributos de la APS, garantizan el cuidado integral.",
        acciones: [
          { letra:"a", texto:"Establecer en las secretarías de salud departamentales y distritales (o entidad que haga sus veces) los mecanismos de coordinación y articulación entre los integrantes del sistema de salud que garanticen el cumplimiento efectivo de los atributos de calidad.", resp:"Secretarías de salud departamentales y distritales con competencia en la organización de las Redes." },
          { letra:"b", texto:"Promover acuerdos de corresponsabilidad entre los integrantes de las RIIS, orientados a garantizar la continuidad del cuidado integral de la salud, la gestión del riesgo y el mejoramiento de la calidad y la humanización en la atención en salud.", resp:"Secretarías de salud departamentales y distritales, EPS, IPS, Operadores Logísticos de Tecnologías en Salud." },
          { letra:"c", texto:"Definir indicadores trazadores que permitan monitorear resultados del cuidado integral de la salud, a través de la operación de las RIIS con la participación de los diferentes integrantes de la Red en el territorio.", resp:"MSPS, Secretarías de salud departamentales y distritales, EPS." },
          { letra:"d", texto:"Evaluar periódicamente el desempeño de las RIIS, con base en las variables que defina el MSPS, con énfasis en la APS, la coherencia entre planeación territorial, oferta y capacidad instalada de servicios, necesidades poblacionales y componentes de calidad. Esta evaluación orientará el mejoramiento continuo y será insumo para la renovación y continuidad de la habilitación de la RIIS.", resp:"MSPS, Superintendencia Nacional de Salud, Secretarías de salud departamentales y distritales." },
        ]
      },
      {
        codigo:"1.3", titulo:"Atención centrada en las necesidades de las personas, familias y comunidades",
        desc:"Las intervenciones en todas las fases de la atención deben responder de manera oportuna, efectiva y culturalmente pertinente a las necesidades y expectativas de las personas, familias y comunidades, fortaleciendo el modelo de atención con relaciones basadas en dignidad, respeto y corresponsabilidad. El enfoque de APS, en el marco de las RIIS, orienta la gestión del cuidado desde lo comunitario.",
        acciones: [
          { letra:"a", texto:"Definir e incorporar estándares básicos de calidad y humanización para la atención en salud centrados en las necesidades de las personas, familias y comunidades, con base en modelos reconocidos internacionalmente y sustentados en evidencia, adaptados a la diversidad territorial y cultural del país.", resp:"MSPS, Secretarías de salud departamentales y distritales." },
          { letra:"b", texto:"Implementar estrategias institucionales con base en herramientas validadas, que fortalezcan la comunicación efectiva, la empatía, la corresponsabilidad y las habilidades del talento humano en salud, mejorando la experiencia de atención y la satisfacción de las personas, familias y comunidades.", resp:"Secretarías de salud departamentales y distritales, EPS, IPS." },
          { letra:"c", texto:"Promover el respeto por la diversidad cultural y los saberes tradicionales, integrando las prácticas interculturales, el enfoque diferencial y de género, en la gestión del cuidado integral de la salud.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud." },
        ]
      },
    ]
  },
  {
    id:"eje2", numero:2, color:"azul",
    titulo:"Mejora continua y evaluación de la calidad",
    intro:"La calidad en salud debe tener como eje la mejora continua: proceso permanente de aprendizaje, innovación y transformación institucional orientado a lograr mejores resultados en salud y mayor satisfacción de los grupos de valor. Busca que los procesos asistenciales, administrativos y de gestión se desarrollen bajo los atributos de calidad y humanización, fortaleciendo la confianza en el sistema.",
    lineas: [
      {
        codigo:"2.1", titulo:"Marco Regulatorio y Estándares de Calidad",
        desc:"Fortalecer y actualizar el marco normativo de calidad de la atención y del cuidado integral, para integrar y armonizar los diferentes sistemas, requisitos, estándares y procesos existentes, bajo un enfoque sistémico y articulado que promueva la mejora continua, la transparencia y la rendición de cuentas.",
        acciones: [
          { letra:"a", texto:"Actualizar el Sistema Obligatorio de Garantía de Calidad de la Atención en Salud (SOGCS), de manera que responda a las particularidades y necesidades territoriales, y se articule con los demás sistemas, subsistemas y procesos de calidad existentes.", resp:"MSPS, Superintendencia Nacional de Salud, Instituto Nacional de Salud (INS), INVIMA." },
          { letra:"b", texto:"Establecer un marco unificado de elementos, requisitos y estándares de calidad aplicable a todos los integrantes del sistema de salud, incorporando criterios diferenciales, especialmente territoriales para zonas rurales, étnicas, dispersas o de difícil acceso.", resp:"MSPS, actores en salud con incidencia en la definición de estándares de calidad." },
          { letra:"c", texto:"Actualizar los mecanismos de verificación y evaluación de estándares, fortaleciendo la capacidad técnica de las entidades territoriales y de los organismos con competencia asignada por el Estado.", resp:"MSPS, actores en salud con incidencia en la verificación y evaluación de estándares de calidad." },
          { letra:"d", texto:"Alinear la normativa de calidad de la atención en salud con los procesos de planeación territorial y de las RIIS, estableciendo coherencia entre la regulación, la operación del aseguramiento, la prestación de los servicios y la gestión territorial integral de la salud pública.", resp:"MSPS." },
        ]
      },
      {
        codigo:"2.2", titulo:"Procesos y prácticas seguras",
        desc:"Promover modalidades de atención en salud seguras, centradas en la gestión del riesgo y la prevención de eventos adversos en todos los niveles de atención y modalidades (incluyendo atención domiciliaria y telemedicina), con la participación de la persona, familia y comunidades.",
        acciones: [
          { letra:"a", texto:"Desarrollar estrategias que fortalezcan la alfabetización en salud, el acceso a la información y la toma de decisiones informadas por parte de las personas, familias y comunidades, promoviendo la corresponsabilidad y las prácticas seguras en todas las modalidades de atención.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos, Operadores Logísticos de Tecnologías en Salud." },
          { letra:"b", texto:"Actualizar la Guía Técnica de Buenas Prácticas en Seguridad del Paciente, incorporando eventos adversos emergentes, atención domiciliaria, telemedicina y escenarios interculturales.", resp:"MSPS, actores en salud con incidencia en seguridad del paciente." },
          { letra:"c", texto:"Fortalecer la prevención de eventos adversos, la toma de decisiones en seguridad y el aprendizaje organizacional, implementando la analítica de datos para la calidad de la atención en salud.", resp:"EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos." },
          { letra:"d", texto:"Promover la actualización de las Guías de Práctica Clínica (GPC) y/o protocolos de atención emitidos por el MSPS.", resp:"MSPS." },
          { letra:"e", texto:"Implementar mecanismos de seguimiento y evaluación a los procesos y prácticas seguras mediante indicadores que evalúen su eficiencia.", resp:"MSPS, Secretarías de salud departamentales y distritales." },
        ]
      },
      {
        codigo:"2.3", titulo:"Incentivos no pecuniarios a la mejora",
        desc:"Fomentar la excelencia en la atención mediante reconocimientos a los logros relacionados con la mejora de las competencias en calidad del talento humano en salud, investigaciones, experiencias, resultados y certificaciones encaminadas a mejorar la calidad.",
        acciones: [
          { letra:"a", texto:"Crear un Programa Nacional de Incentivos a la Calidad y promover el reconocimiento social e institucional (certificación) para los integrantes del sistema que demuestren avances verificables y resultados en seguridad, inclusión equitativa, calidad y humanización en la atención.", resp:"MSPS." },
          { letra:"b", texto:"Fomentar la competencia positiva entre instituciones mediante el uso de indicadores de desempeño, fortaleciendo la transparencia y la rendición de cuentas.", resp:"MSPS, Secretarías de salud departamentales y distritales." },
        ]
      },
    ]
  },
  {
    id:"eje3", numero:3, color:"dorado",
    titulo:"Gestión del conocimiento e innovación",
    intro:"La calidad en salud debe orientarse hacia la creación de valor social y sanitario mediante la gestión del conocimiento y la innovación: transformar la información en conocimiento útil y la evidencia en acción, para mejorar resultados en salud y fortalecer la capacidad institucional, comunitaria y territorial. El enfoque territorial de la APS y las RIIS orienta este eje.",
    lineas: [
      {
        codigo:"3.1", titulo:"Gestión y analítica de datos",
        desc:"Fortalecer el procesamiento, la calidad y la gobernanza de los datos en salud para garantizar su integración, interoperabilidad y uso estratégico en la toma de decisiones, transformando los datos en conocimiento útil para comprender a los usuarios, los procesos de atención y las poblaciones.",
        acciones: [
          { letra:"a", texto:"Actualizar la batería de indicadores del Sistema de Información para la Calidad, que permita medir el desempeño de todos los integrantes del sistema, incluyendo gestores farmacéuticos y operadores logísticos de tecnologías en salud.", resp:"MSPS." },
          { letra:"b", texto:"Promover el uso de tecnologías emergentes y disruptivas como la analítica de datos y la inteligencia artificial (IA) en los servicios de salud, con el fin de mejorar los procesos y la calidad de la atención.", resp:"MSPS." },
          { letra:"c", texto:"Implementar estrategias de mejoramiento de la atención basadas en analítica de datos utilizando metodologías descriptivas, predictivas y prescriptivas y el uso de herramientas basadas en inteligencia artificial, para optimizar la gestión institucional de acuerdo a su complejidad.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos." },
          { letra:"d", texto:"Hacer partícipe a organizaciones ciudadanas de los análisis de calidad en la atención en salud, a partir de información relevante basada en la evidencia para definir estrategias de mejora.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos, Organizaciones ciudadanas." },
          { letra:"e", texto:"Desarrollar capacidades técnicas en analítica de datos para el talento humano de las entidades territoriales, instituciones prestadoras y aseguradores, promoviendo la cultura del dato basada en transparencia, uso responsable de la información y el aprendizaje institucional.", resp:"MSPS, Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos, Operadores Logísticos de Tecnologías en Salud." },
        ]
      },
      {
        codigo:"3.2", titulo:"Gestión del conocimiento e innovación",
        desc:"Promover la generación, intercambio y aplicación del conocimiento en salud como un bien público, accesible y equitativo, que contribuya a fortalecer la toma de decisiones, la investigación y la innovación institucional y comunitaria, en coherencia con el enfoque territorial, intercultural y diferencial.",
        acciones: [
          { letra:"a", texto:"Fortalecer los mecanismos y estrategias institucionales de difusión de información sobre la calidad de la atención en salud y la humanización para el empoderamiento ciudadano en la toma de decisiones y el mejor uso de los servicios de salud.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos, Organizaciones ciudadanas." },
          { letra:"b", texto:"Promover la implementación de prácticas institucionales mediante mecanismos de diálogo entre la evidencia científica y el conocimiento tácito (saber práctico generado desde la experiencia), integrando saberes y tecnologías en el contexto territorial.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos." },
          { letra:"c", texto:"Promover actividades de formación y de formación continua al talento humano en salud en habilidades intrapersonales, interpersonales, conversacionales, espirituales, de profesionalismo y sobre aspectos claves para la calidad y la humanización en salud.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos, Operadores Logísticos de Tecnologías en Salud." },
          { letra:"d", texto:"Promover estrategias que fomenten la atracción, captación y permanencia del talento humano en salud, en el marco de la Política Pública de Talento Humano en Salud (PPTHS), para el mejoramiento continuo de la calidad y la humanización.", resp:"MSPS, Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud." },
          { letra:"e", texto:"Incentivar la investigación, innovación y transferencia de conocimiento en materia de calidad, seguridad del paciente, gestión del riesgo y modelos de atención centrados en las personas, familias y comunidades, así como la adopción de tecnologías emergentes.", resp:"MSPS, Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud, Gestores Farmacéuticos." },
          { letra:"f", texto:"Promover evaluaciones externas sobre el desempeño y efectividad de los comités institucionales para mejorar la seguridad de la atención en salud.", resp:"Secretarías de salud departamentales y distritales, EPS, Prestadores de Servicios de Salud." },
        ]
      },
    ]
  }
];

/* Colecciones globales usadas por el buscador */
window.COURSE_DATA = { GLOSARIO, SIGLAS, NORMATIVA_GENERAL, NORMATIVA_CALIDAD, EJES };
