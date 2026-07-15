/* =====================================================================
   CAPÍTULOS DEL CURSO
   Cada capítulo es un objeto declarativo: app.js interpreta el arreglo
   "sections" (por tipo) y lo convierte en HTML. Todo el contenido es
   fiel a la Política Nacional de Calidad en Salud 2026-2035 y a la
   Resolución 1058 de 2026 (MSPS).
   ===================================================================== */

const FINAL_EXAM = [
  { q:"¿Cuál es el nombre completo de la Política adoptada por la Resolución 1058 de 2026?", options:["Política Nacional de Calidad en Salud 2026-2035 \"Calidad en salud, cuidado integral para una vida saludable\"","Plan Nacional de Mejoramiento de la Calidad en Salud 2016-2021","Política de Atención Integral en Salud (PAIS)","Plan Decenal de Salud Pública 2022-2031"], correct:0, explain:"Es el título exacto adoptado en el Artículo 1 de la Resolución 1058 de 2026." },
  { q:"¿Quién expide la Resolución 1058 de 2026 y en qué fecha?", options:["El Presidente de la República, el 3 de enero de 2026","El Ministro de Salud y Protección Social, el 3 de junio de 2026","La Superintendencia Nacional de Salud, el 3 de junio de 2026","El Congreso de Colombia, el 3 de junio de 2026"], correct:1, explain:"La resolución fue expedida por el Ministro de Salud y Protección Social, Guillermo Alfonso Jaramillo Martínez, el 3 de junio de 2026." },
  { q:"Según el Decreto 780 de 2016, ¿cuáles son las cinco características del SOGCS?", options:["Eficiencia, universalidad, solidaridad, integralidad y unidad","Accesibilidad, oportunidad, seguridad, pertinencia y continuidad","Estructura, proceso, resultado, impacto y sostenibilidad","Habilitación, acreditación, auditoría, información y certificación"], correct:1, explain:"El Decreto 780 de 2016 define estas cinco características del Sistema Obligatorio de Garantía de Calidad en Salud." },
  { q:"¿Cuáles son los cuatro componentes del SOGCS?", options:["APS, RIIS, PAIS y PDSP","SUH, Auditoría para el Mejoramiento de la Calidad (PAMEC), SUA y SIC","MSPS, EPS, IPS y ONCAS","CONPES, DNP, MSPS y Superintendencia"], correct:1, explain:"Sistema Único de Habilitación, Auditoría/PAMEC, Sistema Único de Acreditación y Sistema de Información para la Calidad." },
  { q:"¿Cuáles son los tres principios de la PNCS?", options:["Eficiencia, eficacia y efectividad","Equidad, Atención Humanizada en Salud y Progresividad","Universalidad, solidaridad e integralidad","Accesibilidad, oportunidad y continuidad"], correct:1, explain:"Artículo 4 de la Resolución 1058 de 2026." },
  { q:"¿Cuáles son los tres enfoques de la PNCS?", options:["Derecho fundamental a la salud; Persona, familia y comunidad; Poblacional, territorial e intercultural","Estructura, proceso y resultado","Nacional, departamental y municipal","Prevención, promoción y rehabilitación"], correct:0, explain:"Artículo 5 de la Resolución 1058 de 2026." },
  { q:"¿En cuántos ejes estratégicos se estructura la PNCS?", options:["2","3","4","5"], correct:1, explain:"Integralidad de la atención en salud; Mejora continua y evaluación de la calidad; Gestión del conocimiento e innovación." },
  { q:"¿Cuántas líneas operativas tiene el Eje 1 (Integralidad de la atención en salud)?", options:["2","3","4","5"], correct:1, explain:"Gobernanza de la calidad y la humanización; Redes Integrales e Integradas de Salud (RIIS); Atención centrada en las necesidades de las personas, familias y comunidades." },
  { q:"¿Qué línea operativa del Eje 2 busca actualizar la Guía Técnica de Buenas Prácticas en Seguridad del Paciente?", options:["Marco Regulatorio y Estándares de Calidad","Procesos y prácticas seguras","Incentivos no pecuniarios a la mejora","Gestión y analítica de datos"], correct:1, explain:"Es la acción (b) de la línea operativa 2.2 Procesos y prácticas seguras." },
  { q:"¿Cuántas líneas operativas tiene el Eje 3 (Gestión del conocimiento e innovación)?", options:["1","2","3","4"], correct:1, explain:"Gestión y analítica de datos; y Gestión del conocimiento e innovación." },
  { q:"Según el Artículo 9 de la Resolución 1058 de 2026, ¿en cuánto tiempo debe el MSPS definir el mecanismo de seguimiento, monitoreo y evaluación de la PNCS?", options:["Dentro de los 6 meses siguientes a la entrada en vigencia","Dentro del primer año fiscal","Al finalizar el primer quinquenio","No se establece plazo"], correct:0, explain:"El Artículo 9 fija un plazo de seis (6) meses desde la entrada en vigencia de la resolución." },
  { q:"¿Cuándo se realizará la evaluación de medio término de la PNCS?", options:["A los 2 años","A los 5 años","A los 8 años","A los 10 años"], correct:1, explain:"Al cumplirse cinco (5) años desde el inicio de la implementación." },
  { q:"¿Cuándo se realizará la evaluación final de la PNCS?", options:["Al término de su vigencia (2035)","A los 3 años","Nunca, solo hay evaluación de medio término","Cada año"], correct:0, explain:"La evaluación final se realiza al término de la vigencia de la política (2035), a los diez años de implementación según el anexo técnico." },
  { q:"¿A través de qué instrumento se ejecutará el plan de acción de la PNCS, según el Artículo 8 de la Resolución 1058?", options:["El Plan Decenal de Salud Pública (PDSP)","El Plan Nacional de Mejoramiento de la Calidad en Salud (PNMCS)","El Plan de Beneficios en Salud (PBS)","El Plan Nacional de Desarrollo (PND)"], correct:1, explain:"El Artículo 8 establece que el plan de acción de la PNCS se ejecutará a través del PNMCS." },
  { q:"¿Cuál es la meta de la PNCS al año 2035?", options:["Erradicar las EPS del sistema de salud","Lograr la implementación efectiva de la PNCS en todos los integrantes del Sistema de Salud, con mecanismos de seguimiento, evaluación y mejora continua","Duplicar el número de IPS acreditadas","Reducir a cero las tutelas en salud"], correct:1, explain:"Meta textual de la PNCS (numeral 6.3 del anexo técnico)." },
  { q:"¿Qué porcentaje de cobertura de aseguramiento en salud alcanzó Colombia a diciembre de 2024, según el diagnóstico de la PNCS?", options:["75,00%","85,90%","98,56%","100,00%"], correct:2, explain:"Dato del diagnóstico situacional de la PNCS (numeral 3.3 del anexo técnico)." },
  { q:"Según el diagnóstico de necesidades 2024, ¿cuál fue la principal problemática identificada en materia de talento humano en salud?", options:["Exceso de personal asistencial","Alta rotación o falta de competencia del talento humano en salud (26,26%)","Sobrecualificación del personal","Falta de médicos especialistas exclusivamente"], correct:1, explain:"Fue la problemática más priorizada (26,26%) en el levantamiento de necesidades 2024." },
  { q:"¿Cuáles son los cuatro dominios de seguimiento del Sistema de Información para la Calidad (Resolución 256 de 2016)?", options:["Estructura, proceso, resultado e impacto","Efectividad, experiencia de la atención, gestión del riesgo y seguridad","Habilitación, acreditación, auditoría e información","Nacional, departamental, distrital y municipal"], correct:1, explain:"Estos son los cuatro dominios de indicadores establecidos en la Resolución 256 de 2016." },
  { q:"¿Qué modelo teórico distingue las dimensiones de estructura, proceso y resultado para medir la calidad en salud?", options:["El modelo de Donabedian (2001)", "El método de los Marcos de Lakoff", "La Triple Meta del IHI", "El enfoque AAAQ del CDESC"], correct:0, explain:"El modelo de Avedis Donabedian es la base conceptual citada en el marco teórico de la PNCS." },
  { q:"¿Con qué política se armoniza la PNCS, aportando la racionalidad ética y el enfoque centrado en la persona?", options:["La Política Nacional de Humanización en Salud (PNHS)","La Política de Atención Integral en Salud (PAIS)","La Política Pública de Talento Humano en Salud (PPTHS)","El Plan Decenal de Salud Pública (PDSP)"], correct:0, explain:"La PNCS aporta la racionalidad instrumental y los estándares; la PNHS aporta la racionalidad ética y el enfoque centrado en la persona." },
];

const CHAPTERS = [
/* ================= 0. BIENVENIDA ================= */
{
  id:"intro", num:0, icon:"🧭",
  title:"Bienvenida al curso",
  subtitle:"Por qué esta política nos importa a todos en el sector salud",
  tags:["Orientación", "10 min"],
  sections:[
    { type:"html", heading:"Un compromiso con la vida saludable de Antioquia y de Colombia", body:`
      <p>Como verificadores y verificadoras de calidad en salud de la Secretaría de Salud departamental, ustedes son la primera línea que traduce la norma en bienestar real para las personas, familias y comunidades del territorio. Este curso interactivo fue creado para que su equipo lea, comprenda y aplique, de manera amena y práctica, la <b>Política Nacional de Calidad en Salud 2026&ndash;2035</b> &mdash;adoptada mediante la <b>Resolución 1058 de 2026</b> del Ministerio de Salud y Protección Social&mdash; sin agregar ni un solo dato que no provenga de esos dos documentos oficiales.</p>
      <div class="callout quote">
        <p>&ldquo;Calidad en salud, cuidado integral para una vida saludable&rdquo;</p>
        <p style="margin-top:6px;font-size:.85rem;">&mdash; Lema de la Política Nacional de Calidad en Salud 2026&ndash;2035</p>
      </div>
      <p>La Política es la apuesta estratégica del Ministerio de Salud y Protección Social para garantizar un cuidado integral de la salud <b>seguro, oportuno, pertinente, continuo, equitativo y humanizado</b> para todas las personas, familias y comunidades. Su propósito final es contribuir a que todas las personas alcancen y mantengan una vida saludable, fortaleciendo la confianza en el sistema y consolidando una cultura de calidad y humanización en cada interacción del cuidado.</p>`
    },
    { type:"html", heading:"¿Por qué es tan importante para el sector salud?", body:`
      <div class="grid cols-2">
        <div class="card"><h3>Es un imperativo legal</h3><p>La calidad no es opcional: la Constitución Política (arts. 48 y 49), la Ley 100 de 1993, la Ley 1438 de 2011 y la Ley Estatutaria 1751 de 2015 obligan al Estado a garantizar servicios de salud oportunos, seguros, eficientes, continuos y humanizados. Verificar su cumplimiento es una función esencial de las entidades territoriales.</p></div>
        <div class="card"><h3>Es un imperativo ético</h3><p>Detrás de cada indicador hay una persona: sus tiempos de espera, su experiencia, su dignidad. Humanizar la calidad significa reconocer al usuario como sujeto de derechos, con historia, emociones y vínculos familiares y comunitarios.</p></div>
        <div class="card"><h3>Responde a fallas reales y documentadas</h3><p>El diagnóstico que sustenta esta Política identificó fragmentación en la atención, desigualdades territoriales, limitaciones en la humanización del cuidado y mecanismos de evaluación insuficientes. Ustedes, como verificadores, son la primera respuesta institucional a esas fallas.</p></div>
        <div class="card"><h3>Toca a todos los actores del sistema</h3><p>Entidades territoriales, EPS, IPS, gestores farmacéuticos, operadores logísticos y todo el talento humano en salud tienen responsabilidades concretas y corresponsabilidades explícitas en cada línea operativa de esta Política.</p></div>
      </div>`
    },
    { type:"html", heading:"¿Cómo está organizado este curso?", body:`
      <p>El curso sigue fielmente la estructura del documento técnico oficial (Parte I: contexto general; Parte II: la Política propiamente dicha) y la Resolución 1058 de 2026, dividido en capítulos cortos y aplicables:</p>
      <ol style="line-height:2;">
        <li><b>Marco legal y normativo</b> &mdash; la Resolución 1058 de 2026 y la línea de tiempo normativa que la sustenta.</li>
        <li><b>Glosario y conceptos clave</b> &mdash; las definiciones oficiales, en formato de tarjetas de memoria.</li>
        <li><b>Marco teórico</b> &mdash; los fundamentos conceptuales (Donabedian, APS, ODS, Método de los Marcos).</li>
        <li><b>El problema público</b> &mdash; el diagnóstico con cifras reales que justifica la Política.</li>
        <li><b>Principios y enfoques</b> &mdash; con ejercicio de relacionar conceptos.</li>
        <li><b>Objetivos, alcance y meta</b> de la Política.</li>
        <li>-9. <b>Los tres ejes estratégicos</b>, con todas sus líneas operativas y acciones.</li>
        <li><b>Mecanismo de seguimiento, monitoreo y evaluación.</b></li>
        <li><b>Aplicación práctica</b> &mdash; casos para entes territoriales, IPS, EPS y talento humano en salud.</li>
        <li><b>Evaluación final y certificado</b> de apropiación del conocimiento.</li>
      </ol>
      <div class="callout info"><p>💡 Su avance se guarda automáticamente en este navegador. Puede cerrar la página y continuar después desde donde quedó.</p></div>`
    }
  ]
},

/* ================= 1. MARCO LEGAL ================= */
{
  id:"marco-legal", num:1, icon:"⚖️",
  title:"Marco legal y normativo",
  subtitle:"La Resolución 1058 de 2026 y la evolución normativa de la calidad en salud en Colombia",
  tags:["Normativo","20 min"],
  sections:[
    { type:"html", heading:"La Resolución 1058 de 2026: el acto que adopta la Política", body:`
      <div class="card">
        <table style="width:100%;">
          <tr><th style="width:220px;">Tipo de acto</th><td>Resolución del Ministerio de Salud y Protección Social</td></tr>
          <tr><th>Número</th><td>1058 de 2026</td></tr>
          <tr><th>Fecha de expedición</th><td>3 de junio de 2026, en Bogotá D.C.</td></tr>
          <tr><th>Firma</th><td>Guillermo Alfonso Jaramillo Martínez, Ministro de Salud y Protección Social</td></tr>
          <tr><th>Título</th><td>&ldquo;Por la cual se adopta e implementa la Política Nacional de Calidad en Salud 2026&ndash;2035 'Calidad en salud, cuidado integral para una vida saludable'&rdquo;</td></tr>
          <tr><th>Fundamento legal para expedirla</th><td>Art. 154 lit. b) y numeral 3 del art. 173 de la Ley 100 de 1993; arts. 107 y 108 de la Ley 1438 de 2011; arts. 5, 8 y 20 de la Ley 1751 de 2015; numeral 42.1 del art. 42 de la Ley 715 de 2001.</td></tr>
        </table>
      </div>`
    },
    { type:"accordion", heading:"Los 10 artículos de la Resolución 1058 de 2026", items:[
      { eyebrow:"Artículo 1", title:"Objeto", body:`<p>&ldquo;La presente resolución tiene como objeto adoptar e implementar la Política Nacional de Calidad en Salud (PNCS) 2026&ndash;2035 'Calidad en salud, cuidado integral para una vida saludable', la cual se encuentra desarrollada en el anexo técnico que hace parte integral del presente acto administrativo y que será publicado en la página web del Ministerio de Salud y Protección Social.&rdquo;</p>` },
      { eyebrow:"Artículo 2", title:"Ámbito de aplicación", body:`<p>&ldquo;Las disposiciones contenidas en el presente acto administrativo aplican a los actores que integran el Sistema General de Seguridad Social en Salud (SGSSS), de conformidad con lo dispuesto en el artículo 155 de la Ley 100 de 1993, en el marco de sus competencias y responsabilidades dentro del sistema.&rdquo;</p><p><b>Parágrafo:</b> &ldquo;Las entidades pertenecientes a los regímenes especiales y de excepción definidos en el artículo 279 de la Ley 100 de 1993 podrán adoptar, ajustar o armonizar las disposiciones establecidas en la presente resolución, de conformidad con su autonomía administrativa y normativa.&rdquo;</p>` },
      { eyebrow:"Artículo 3", title:"Alcance", body:`<p>&ldquo;La PNCS establece el marco de actuación para garantizar la calidad como condición inherente al goce efectivo del derecho fundamental a la salud, a lo largo de todo el continuo de la atención en el SGSSS. Su alcance comprende a todas las personas, familias y comunidades en el territorio nacional, así como a los actores responsables de la prestación de servicios de salud, aseguramiento, dirección y regulación del sistema.&rdquo;</p>` },
      { eyebrow:"Artículo 4", title:"Principios", body:`<p>La PNCS está orientada por: 4.1 Equidad para el cuidado integral de la salud; 4.2 Atención humanizada en salud; 4.3 Progresividad. <a href="#" data-goto="principios-enfoques">Ver capítulo completo →</a></p>` },
      { eyebrow:"Artículo 5", title:"Enfoques", body:`<p>La PNCS incorpora: 5.1 Derecho fundamental a la salud; 5.2 Persona, familia y comunidad; 5.3 Poblacional, territorial e intercultural. <a href="#" data-goto="principios-enfoques">Ver capítulo completo →</a></p>` },
      { eyebrow:"Artículo 6", title:"Objetivos", body:`<p>Objetivo general y tres objetivos específicos orientados a las RIIS/APS, la mejora continua basada en analítica de información, y la innovación y gestión del conocimiento. <a href="#" data-goto="objetivos">Ver capítulo completo →</a></p>` },
      { eyebrow:"Artículo 7", title:"Ejes estratégicos", body:`<p>Tres ejes: (1) Integralidad de la atención en salud &mdash;con las líneas Gobernanza de la calidad y la humanización, Redes Integrales e Integradas de Salud, y Atención centrada en las necesidades de las personas, familias y comunidades&mdash;; (2) Mejora continua y evaluación de la calidad &mdash;Marco regulatorio y estándares de calidad, Procesos y prácticas seguras, e Incentivos no pecuniarios a la mejora&mdash;; y (3) Gestión del conocimiento e innovación &mdash;Gestión y analítica de datos, y Gestión del conocimiento. <a href="#" data-goto="eje1">Ver los tres ejes en detalle →</a></p>` },
      { eyebrow:"Artículo 8", title:"Implementación", body:`<p>&ldquo;La PNCS contará con un plan de acción para su implementación, el cual se ejecutará a través del Plan Nacional de Mejoramiento de la Calidad en Salud (PNMCS), asignando responsabilidades de acuerdo con las competencias de los diferentes actores en salud, así como las metas y los indicadores de resultado correspondientes.&rdquo;</p><p><b>Parágrafo:</b> la PNCS se articulará con el Sistema Nacional de Calidad (Sistema Nacional de Normalización, Certificación y Metrología), acorde con el CONPES 3446 de 2006.</p>` },
      { eyebrow:"Artículo 9", title:"Mecanismo de seguimiento, monitoreo y evaluación", body:`<p>La Oficina de Calidad del MSPS lidera el proceso. <b>Dentro de los 6 meses</b> siguientes a la entrada en vigencia se definirá el mecanismo (instrumentos, fuentes, indicadores y responsabilidades). Habrá <b>informes anuales</b> de avance, una <b>evaluación de medio término a los 5 años</b> y una <b>evaluación final al término de la vigencia (2035)</b>. Los resultados se publicarán y divulgarán garantizando transparencia y trazabilidad. El parágrafo garantiza la participación de entidades territoriales, EPS, prestadores, asociaciones científicas, talento humano, veedurías y asociaciones de pacientes.</p>` },
      { eyebrow:"Artículo 10", title:"Vigencia", body:`<p>&ldquo;El presente acto administrativo rige a partir de la fecha de su expedición.&rdquo; (3 de junio de 2026). No establece derogatoria expresa de otra norma.</p>` },
    ]},
    { type:"html", heading:"El anexo técnico: el corazón de la Política", body:`
      <div class="callout info"><p>El Artículo 1 de la Resolución 1058 de 2026 aclara que el desarrollo completo de la Política &mdash;marco teórico, diagnóstico, ejes, líneas operativas, acciones y mecanismo de seguimiento&mdash; vive en un <b>anexo técnico</b>, parte integral del acto administrativo. Todo el resto de este curso desarrolla, capítulo por capítulo, el contenido de ese anexo técnico.</p></div>`
    },
    { type:"timeline", heading:"Línea de tiempo: marco normativo general del sistema de salud", items:"NORMATIVA_GENERAL" },
    { type:"timeline", heading:"Línea de tiempo: marco normativo específico de calidad en salud", items:"NORMATIVA_CALIDAD" },
  ],
  quiz:[
    { q:"¿Qué artículo de la Resolución 1058 de 2026 establece el ámbito de aplicación a los actores del SGSSS?", options:["Artículo 1","Artículo 2","Artículo 5","Artículo 9"], correct:1, explain:"El Artículo 2 define el ámbito de aplicación, con un parágrafo especial para regímenes especiales y de excepción." },
    { q:"¿Qué ley creó el Sistema General de Seguridad Social en Salud (SGSSS)?", options:["Ley 9 de 1979","Ley 100 de 1993","Ley 1438 de 2011","Ley 1751 de 2015"], correct:1, explain:"La Ley 100 de 1993 estructuró el SGSSS." },
    { q:"¿Qué decreto define las 5 características y los 4 componentes del SOGCS?", options:["Decreto 682 de 2018","Decreto 780 de 2016","Decreto 903 de 2014","Decreto 351 de 2025"], correct:1, explain:"El Decreto 780 de 2016 (Decreto Único Reglamentario del Sector Salud) incorpora el antiguo Decreto 1011 de 2006 que reglamenta el SOGCS." },
    { q:"¿En qué sentencia la Corte Constitucional definió la salud como derecho fundamental autónomo?", options:["C-313 de 2014","T-760 de 2008","C-591 de 1993","T-102 de 2016"], correct:1, explain:"La Sentencia T-760 de 2008 marcó ese hito jurisprudencial." }
  ]
},

/* ================= 2. GLOSARIO ================= */
{
  id:"glosario", num:2, icon:"📖",
  title:"Glosario y conceptos clave",
  subtitle:"Las definiciones oficiales que todo verificador de calidad debe dominar",
  tags:["Conceptual","15 min"],
  sections:[
    { type:"html", heading:"¿Por qué empezar por el glosario?", body:`<p>Estas son las definiciones oficiales que trae el documento técnico de la PNCS. Usar un lenguaje común y preciso es la base de cualquier proceso de verificación de calidad: evita interpretaciones distintas entre la Secretaría de Salud, las EPS, las IPS y el talento humano en salud. Toque cada tarjeta para ver la definición oficial.</p>` },
    { type:"flashcards", heading:"Tarjetas de memoria: glosario oficial", items:"GLOSARIO" },
    { type:"table", heading:"Siglas utilizadas en la Política", headers:["Sigla","Significado"], rows:"SIGLAS" },
  ],
  quiz:[
    { q:"¿Qué significa RIIS?", options:["Registro Individual de Información en Salud","Redes Integrales e Integradas de Salud","Reglamento Interno de Inspección Sanitaria","Red de Instituciones para la Innovación en Salud"], correct:1, explain:"RIIS = Redes Integrales e Integradas de Salud." },
    { q:"Según el glosario oficial, ¿qué es la 'atención centrada en las personas'?", options:["Un trámite administrativo para asignar citas","Un enfoque que adopta las perspectivas de personas, cuidadores, familias y comunidades, respondiendo a sus necesidades y preferencias de forma humana y holística","Un sistema exclusivo de las EPS","Una obligación solo para IPS de alta complejidad"], correct:1, explain:"Definición literal del glosario (OMS, 2015)." },
    { q:"¿Qué diferencia principal existe entre 'cuidado' y 'cuidado integral de la salud' según el glosario?", options:["No hay diferencia, son sinónimos","'Cuidado' se centra en las capacidades y acciones del individuo/sociedad; 'cuidado integral de la salud' es el proceso territorial que articula promoción, prevención, atención, rehabilitación y paliación","'Cuidado integral' solo aplica a zonas rurales","'Cuidado' es un término jurídico y 'cuidado integral' es solo teórico"], correct:1, explain:"Son conceptos relacionados pero distintos: uno es más amplio y territorial/sistémico." },
    { q:"¿Quiénes son 'Prestadores de servicios de salud' según el glosario oficial?", options:["Únicamente los hospitales públicos","Cualquier persona natural o jurídica, pública, privada o mixta, debidamente habilitada para prestar servicios de atención en salud intramural o extramural","Solo las EPS","Solo el talento humano en salud independiente"], correct:1, explain:"Incluye clínicas, hospitales, centros médicos, laboratorios, unidades móviles y ambulancias, entre otros." }
  ]
},

/* ================= 3. MARCO TEÓRICO ================= */
{
  id:"marco-teorico", num:3, icon:"🔬",
  title:"Marco teórico",
  subtitle:"Los fundamentos conceptuales que sustentan la Política",
  tags:["Conceptual","20 min"],
  sections:[
    { type:"html", heading:"Calidad de la atención y del cuidado integral de la salud", body:`
      <p>La calidad es un pilar esencial del Sistema General de Seguridad Social en Salud y del derecho fundamental a la salud (Ley 1751 de 2015). Se entiende como el grado en que los servicios sanitarios aumentan la probabilidad de obtener los resultados de salud deseados, conforme a la evidencia científica y a las expectativas legítimas de los usuarios.</p>
      <blockquote class="legal">&ldquo;Asegurar que cada paciente reciba el conjunto de servicios diagnósticos y terapéuticos más adecuados para conseguir una atención sanitaria óptima, logrando el mejor resultado con el mínimo riesgo y la máxima satisfacción.&rdquo;<cite>Organización Mundial de la Salud, 2002</cite></blockquote>
      <p>El <b>modelo de Donabedian (2001)</b> &mdash;que distingue las dimensiones de <b>estructura, proceso y resultado</b>&mdash; es la base para medir y mejorar la calidad en salud, y es el mismo modelo que sustenta el mecanismo de seguimiento de esta Política.</p>
      <p>El Comité de Derechos Económicos, Sociales y Culturales (CDESC) exige a los Estados garantizar servicios <b>disponibles, accesibles, aceptables y de calidad</b> (enfoque <b>AAAQ</b>).</p>`
    },
    { type:"stats", heading:"Dimensiones de la calidad según la OMS", items:[
      {label:"Seguridad", desc:"Evitando daños prevenibles durante la atención."},
      {label:"Efectividad", desc:"Basando las intervenciones en la mejor evidencia disponible."},
      {label:"Oportunidad", desc:"Reduciendo tiempos de espera y barreras que afecten la continuidad."},
      {label:"Eficiencia", desc:"Optimizando los recursos para maximizar resultados."},
      {label:"Equidad", desc:"Asegurando que todas las personas reciban atención sin discriminación."},
      {label:"Atención centrada en la persona", desc:"Reconociendo sus valores, preferencias y contexto vital."},
    ], asCards:true },
    { type:"html", heading:"Cobertura sanitaria universal y Atención Primaria en Salud (APS)", body:`
      <p>La APS fue formalmente establecida en la <b>Declaración de Alma-Ata (1978)</b> como estrategia clave para &ldquo;salud para todos&rdquo;: equidad, participación comunitaria, intersectorialidad y atención integral. La <b>Declaración de Astaná (2018)</b> reafirmó estos principios cuarenta años después.</p>
      <div class="grid cols-2">
        <div class="card"><h3>Accesibilidad</h3><p>Eliminación de barreras geográficas, económicas, culturales o administrativas.</p></div>
        <div class="card"><h3>Longitudinalidad</h3><p>Acompañamiento continuo y relacional a lo largo del curso de vida.</p></div>
        <div class="card"><h3>Integralidad o polivalencia</h3><p>Atención holística que articula promoción, prevención, tratamiento y rehabilitación.</p></div>
        <div class="card"><h3>Coordinación</h3><p>Integración efectiva entre niveles y servicios del sistema.</p></div>
        <div class="card"><h3>Participación comunitaria</h3><p>Empoderamiento de la población en la identificación de necesidades y gestión de determinantes sociales.</p></div>
      </div>
      <h3 style="margin-top:22px;">La evolución de las metas en salud global</h3>
      <p><b>Triple Meta (2007, Institute for Healthcare Improvement):</b> mejorar la salud de la población, proporcionar cobertura sanitaria universal y mejorar la calidad de los servicios. <b>Cuádruple Meta:</b> agrega el bienestar de los profesionales de salud. <b>Quíntuple Meta:</b> incorpora además la sostenibilidad financiera de los sistemas de salud.</p>`
    },
    { type:"html", heading:"Objetivos de Desarrollo Sostenible (ODS)", body:`
      <p>El <b>ODS 3</b>: &ldquo;Garantizar una vida sana y promover el bienestar para todos en todas las edades&rdquo;, con metas específicas que incluyen: i) asegurar la cobertura sanitaria universal; ii) reducir la mortalidad materna e infantil; iii) combatir enfermedades transmisibles y no transmisibles; iv) garantizar la equidad en el acceso a servicios de salud, especialmente para poblaciones vulnerables.</p>`
    },
    { type:"html", heading:"El Método de los Marcos (George Lakoff)", body:`
      <p>La Política usa el método de los <b>Marcos</b> &mdash;estructuras mentales con las que interpretamos los acontecimientos (Lakoff, 2008)&mdash; para dar soporte conceptual a las políticas de Calidad y Humanización. Se identifican cuatro <b>Marcos profundos</b>: la Política de Humanización y Calidad en salud, la Humanización, la Calidad, y la Vida saludable.</p>
      <p>La <b>Humanización</b> se lleva a la práctica mediante la formación del talento humano (racionalidad de la moral). La <b>Calidad</b> se configura a través de <b>instituciones virtuosas</b> (racionalidad instrumental). Para vincular ambas racionalidades se elaboró el concepto de <b>&ldquo;disposición-acción solidaria&rdquo;</b>.</p>
      <blockquote class="legal">&ldquo;El papel de la justicia es el de regular los sistemas de cooperación social forjando instituciones virtuosas que le permitan a la ciudadanía la realización imparcial de sus planes racionales de vida&hellip; los principios de justicia fueron concebidos no para hacer virtuosas a las personas sino para hacer virtuosas a las instituciones.&rdquo;<cite>John Rawls, citado en Botero et al., 2005</cite></blockquote>
      <p>Las instituciones virtuosas dinamizan una transformación cultural que permite a las personas, familias y comunidades acceder con <b>pertinencia, conveniencia y suficiencia</b> a los cuidados necesarios. La <b>gobernanza</b> es el mecanismo que legitima las acciones específicas de esta transformación.</p>`
    }
  ],
  quiz:[
    { q:"¿Qué tres dimensiones distingue el modelo de Donabedian para medir la calidad?", options:["Entrada, proceso y salida","Estructura, proceso y resultado","Costo, riesgo y beneficio","Insumo, producto e impacto"], correct:1, explain:"Es la base conceptual usada también en el mecanismo de seguimiento de la PNCS." },
    { q:"¿Qué significa el enfoque AAAQ del CDESC?", options:["Análisis, Auditoría, Acreditación y Calidad","Disponibilidad, Accesibilidad, Aceptabilidad y Calidad","Atención, Ambiente, Acceso y Química","Autonomía, Ayuda, Apoyo y Cuidado"], correct:1, explain:"El Comité de Derechos Económicos, Sociales y Culturales exige servicios disponibles, accesibles, aceptables y de calidad." },
    { q:"¿En qué declaración se estableció formalmente la Atención Primaria en Salud (APS) como estrategia de 'salud para todos'?", options:["Declaración de Astaná (2018)","Declaración de Alma-Ata (1978)","Declaración de Bogotá (1991)","Carta de Ottawa (1986)"], correct:1, explain:"La Declaración de Astaná (2018) reafirmó, 40 años después, los principios de Alma-Ata (1978)." },
    { q:"¿Qué concepto vincula la racionalidad moral (humanización) con la racionalidad instrumental (calidad), según el Método de los Marcos?", options:["Instituciones virtuosas","Disposición-acción solidaria","Gobernanza multinivel","Trabajo colaborativo interprofesional"], correct:1, explain:"Ese concepto fue elaborado específicamente para vincular ambas racionalidades." }
  ]
},

/* ================= 4. DIAGNÓSTICO ================= */
{
  id:"diagnostico", num:4, icon:"📊",
  title:"El problema público: diagnóstico situacional",
  subtitle:"Las cifras y hallazgos que sustentan la necesidad de esta Política",
  tags:["Datos","20 min"],
  sections:[
    { type:"html", heading:"Formulación del problema público", body:`
      <blockquote class="legal">&ldquo;Persisten deficiencias estructurales y funcionales en la gestión de la calidad de la atención y del cuidado integral en salud, que impiden garantizar a la población servicios seguros, oportunos, continuos, humanizados, efectivos y centrados en la persona, la familia, la comunidad y el territorio.&rdquo;</blockquote>
      <p>Estas deficiencias se manifiestan en: fragmentación de la atención y la gestión territorial; desigualdades en la calidad de los servicios; limitaciones en la humanización del cuidado; insuficiencia de mecanismos sistemáticos de evaluación y mejora continua; y falta de integración entre los sistemas de información de calidad, seguridad del paciente y resultados en salud.</p>
      <div class="callout"><p>Por eso la PNCS adopta un <b>alcance universal</b>: la calidad no es un atributo optativo ni una expectativa restringida a ciertos servicios, territorios o grupos poblacionales, sino una condición inherente al goce efectivo del derecho fundamental a la salud.</p></div>`
    },
    { type:"stats", heading:"Cifras clave del diagnóstico (Colombia, 2024)", items:[
      { value:"98,56%", label:"Cobertura de aseguramiento en salud a diciembre de 2024" },
      { value:"237.210", label:"Tutelas únicas en salud interpuestas en 2024 (tasa de 4,50 por cada 1.000 habitantes)" },
      { value:"1.728.069", label:"PQRD recibidas en 2024; 90,8% asociado a barreras de acceso a tecnologías y servicios" },
      { value:"26,26%", label:"Identificó la alta rotación o falta de competencia del talento humano en salud como principal problemática" },
    ]},
    { type:"bars", heading:"Tiempos de espera para atención por especialidad (días)", note:"Fuente: Sistema de Evaluación de Actores. Se observa una tendencia a la reducción entre 2022 y 2024, aunque persisten brechas.", items:[
      {label:"Medicina interna", value:11.3, max:14, series:"2024"},
      {label:"Cirugía general", value:10.34, max:14, series:"2024"},
      {label:"Ginecología", value:9.42, max:14, series:"2024"},
      {label:"Obstetricia", value:8.14, max:14, series:"2024"},
      {label:"Pediatría", value:6.21, max:14, series:"2024"},
    ]},
    { type:"bars", heading:"Barreras de acceso a la atención en salud en las Américas (OPS, 2020)", note:"En promedio, 29,3% de las personas reportaron no buscar atención en salud cuando lo necesitaron. Distribución de las razones:", gold:true, items:[
      {label:"Barreras organizativas", value:17.2, max:20},
      {label:"Barreras financieras", value:15.1, max:20},
      {label:"Disponibilidad inadecuada de recursos", value:8.4, max:20},
      {label:"Barreras de aceptabilidad", value:8.0, max:20},
      {label:"Barreras geográficas", value:5.4, max:20},
    ]},
    { type:"table", heading:"Ranking de IPS 2024 según vulneración del derecho a la salud (10.912 IPS analizadas)", headers:["Complejidad","Alarma / Crítico","Aceptable / Sin vulneración"], rows:[
      ["Baja complejidad (9.725 IPS)","970 alarma + 153 crítico","8.602"],
      ["Mediana complejidad (1.030 IPS)","9 alarma + 22 crítico","999"],
      ["Alta complejidad (157 IPS)","20 alarma - rojo","137 aceptable/sin vulneración"],
    ]},
    { type:"bars", heading:"Tutelas en salud 2024 por tipo de entidad demandada", note:"Total: 237.210 tutelas únicas. 80% de los problemas jurídicos se relacionaron con servicios ya financiados por el Plan de Beneficios en Salud.", items:[
      {label:"EPS", value:87.46, max:100},
      {label:"IPS", value:11.59, max:100},
      {label:"Entidades territoriales", value:0.95, max:100},
    ]},
    { type:"html", heading:"La calidad en salud: preocupación mundial e imperativo legal", body:`
      <p>Según la OMS, la OCDE y el Banco Mundial (revisión sistemática de 80 estudios): <i>&ldquo;la práctica clínica subóptima es común en las instalaciones de atención primaria en salud, tanto privadas como públicas, en varios países de ingresos bajos y medios&rdquo;</i> (OMS et al., 2020).</p>
      <p><b>Propósitos globales señalados por la OMS/OCDE/Banco Mundial (2018):</b> fuerza laboral sanitaria de alta calidad; excelencia en todos los centros de atención; uso seguro y eficaz de medicamentos y tecnologías; uso eficaz de sistemas de información; mecanismos de financiación que apoyen la mejora continua.</p>
      <p>En Colombia, la Constitución señala que la atención de la salud es un servicio público a cargo del Estado bajo principios de eficiencia, universalidad y solidaridad; y la Ley 1438 de 2011 estableció como principio del sistema que &ldquo;los servicios de salud deberán atender las condiciones del paciente de acuerdo con la evidencia científica, provistos de forma integral, segura y oportuna, mediante una atención humanizada&rdquo;.</p>`
    },
    { type:"bars", heading:"Validación del problema público (fase agosto-diciembre 2024, 209 encuestas)", note:"Porcentaje de acuerdo total (\"totalmente\" + \"parcialmente de acuerdo\") por criterio evaluado. Promedio general de validación: 76,95%.", gold:true, items:[
      {label:"Definición del problema", value:84.7, max:100},
      {label:"Estructuración", value:78.6, max:100},
      {label:"Causalidad", value:77.8, max:100},
      {label:"Uso de la evidencia", value:66.7, max:100},
    ]},
  ],
  quiz:[
    { q:"¿Cuál fue la tasa de tutelas en salud en Colombia en 2024?", options:["1,20 por cada 1.000 habitantes","4,50 por cada 1.000 habitantes","10,00 por cada 1.000 habitantes","0,50 por cada 1.000 habitantes"], correct:1, explain:"Con un total de 237.210 tutelas únicas en 2024." },
    { q:"¿Qué porcentaje de las PQRD de 2024 estuvo asociado a barreras de acceso a tecnologías y servicios de salud?", options:["25%","50%","90,8%","10%"], correct:2, explain:"De 1.728.069 reclamos con motivo definido en 2024." },
    { q:"Según el diagnóstico, ¿cuál fue la problemática con mayor porcentaje priorizado por los actores en la fase de identificación de necesidades 2024, en cuanto al talento humano en salud?", options:["Exceso de personal en zonas rurales","Alta rotación o falta de competencia del talento humano en salud (26,26%)","Salarios excesivamente altos","Falta de universidades de medicina"], correct:1, explain:"Fue la problemática más priorizada en ese levantamiento de necesidades." },
    { q:"¿Cuál de las siguientes NO es una de las deficiencias mencionadas en la formulación del problema público de la PNCS?", options:["Fragmentación de la atención","Desigualdades en la calidad de los servicios","Exceso de mecanismos de evaluación y auditoría","Limitaciones en la humanización del cuidado"], correct:2, explain:"El problema público señala, al contrario, INSUFICIENCIA de mecanismos sistemáticos de evaluación y mejora continua, no exceso." },
  ]
},

/* ================= 5. PRINCIPIOS Y ENFOQUES ================= */
{
  id:"principios-enfoques", num:5, icon:"🧭",
  title:"Principios y enfoques de la PNCS",
  subtitle:"Las normas universales y las formas de interpretar la realidad que orientan la Política",
  tags:["Fundamentos","15 min"],
  sections:[
    { type:"html", heading:"¿Qué son los principios y los enfoques?", body:`
      <p>Los <b>principios</b> son &ldquo;normas universales y fundamentales que rigen los comportamientos de las personas en sus entornos institucionales y sociales&rdquo;. Orientan las decisiones institucionales y los procesos de gestión del cuidado, fundamentando toda intervención en salud en la equidad, la dignidad humana, la integralidad del cuidado y la mejora continua.</p>
      <p>Los <b>enfoques</b> son &ldquo;maneras de mirar el mundo para analizar y orientar la acción&rdquo; (Acosta Faneite, 2023): permiten situar a la persona, la familia, la comunidad y el territorio en el centro de las decisiones sobre la calidad del cuidado integral.</p>`
    },
    { type:"accordion", heading:"Los 3 principios (Artículo 4, Resolución 1058 de 2026)", items:[
      { eyebrow:"Principio 1", title:"Equidad para el cuidado integral de la salud", body:`<p>&ldquo;La equidad en salud significa brindar cuidados integrales sin discriminación ni privilegios, garantizando que las personas, familias y comunidades reciban la atención necesaria con criterios de pertinencia, conveniencia y suficiencia, para alcanzar una vida saludable. Supone reconocer y responder a las diferencias poblacionales, territoriales, culturales, étnicas, de género, sociales y económicas, de manera que los recursos y acciones en salud se orienten preferentemente hacia quienes enfrentan mayores desventajas o vulnerabilidades.&rdquo;</p>` },
      { eyebrow:"Principio 2", title:"Atención Humanizada en Salud", body:`<p>&ldquo;Es la disposición y la práctica del talento humano en salud, de actitudes y habilidades morales que, de manera solidaria, constructiva y con profesionalismo, promueven y guían el relacionamiento entre los diferentes actores en salud, con el fin de garantizar los cuidados integrales necesarios para que todas las personas, en sus entornos naturales, familiares y sociales, puedan alcanzar y mantener una vida saludable.&rdquo;</p><p>Busca que las modalidades de atención &mdash;intramural, extramural y mediada por TIC (telemedicina, telesalud)&mdash; sean espacios protectores, empáticos y seguros, que fomenten la autonomía, la esperanza y el bienestar integral.</p>` },
      { eyebrow:"Principio 3", title:"Progresividad", body:`<p>&ldquo;La progresividad implica que el Estado y los actores del sistema de salud avancen de manera constante en la garantía del derecho fundamental a la salud, ampliando el acceso, la cobertura y la calidad de los servicios. Este principio exige la mejora continua, orientando las políticas y acciones hacia la reducción de barreras, el fortalecimiento del cuidado de la salud y la consolidación de sistemas de gestión de calidad cada vez más maduros y efectivos.&rdquo;</p>` },
    ]},
    { type:"accordion", heading:"Los 3 enfoques (Artículo 5, Resolución 1058 de 2026)", items:[
      { eyebrow:"Enfoque 1", title:"Derecho fundamental a la salud", body:`<p>&ldquo;Derecho universal, inherente a la persona, de carácter irrevocable, inalienable e irrenunciable. Comprende el acceso a los servicios de salud de manera oportuna, eficaz y con calidad para la preservación, el mejoramiento y la promoción de la salud.&rdquo; El Estado tiene la obligación de adoptar políticas públicas, programas y mecanismos de regulación y financiamiento que aseguren igualdad de trato y de oportunidades, sin ningún tipo de discriminación.</p>` },
      { eyebrow:"Enfoque 2", title:"Persona, familia y comunidad", body:`<p>Reconocimiento de la persona, la familia y la comunidad como sujetos de cuidado. Las acciones en salud estarán determinadas por sus necesidades &mdash;físicas, emocionales, sociales y espirituales&mdash; e incorporarán sus preferencias, modos y condiciones de vida, así como su corresponsabilidad sobre su propio cuidado. La familia se reconoce como núcleo protector y la comunidad como actor social protagónico.</p>` },
      { eyebrow:"Enfoque 3", title:"Poblacional, territorial e intercultural", body:`<p>Reconocimiento de las necesidades, identidades y relaciones que emergen de aspectos culturales, demográficos, ambientales, geográficos, sociales y económicos de los diferentes grupos poblacionales en cada territorio: curso de vida, género, orientación sexual, identidad de género, pertenencia étnica, discapacidad, creencias religiosas, habitanza en calle, movilidad humana, condición de víctima del conflicto armado, entre otras condiciones de vulnerabilidad. Reconoce también las especificidades territoriales &mdash;urbanas, rurales, insulares o dispersas&mdash; como determinantes de la calidad del cuidado.</p>` },
    ]},
    { type:"matching", heading:"🎯 Ejercicio: relacione cada principio/enfoque con su idea central", instructions:"Haga clic en un elemento de la izquierda y luego en su pareja correcta a la derecha.", pairs:[
      { left:"Equidad", right:"Orientar recursos y acciones preferentemente hacia quienes enfrentan mayores desventajas o vulnerabilidades" },
      { left:"Atención humanizada en salud", right:"Actitudes y habilidades morales del talento humano para relacionamiento solidario y constructivo" },
      { left:"Progresividad", right:"Avance constante y sostenido hacia mejores estándares de desempeño institucional" },
      { left:"Derecho fundamental a la salud", right:"Acceso oportuno, eficaz y con calidad, sin discriminación, de carácter irrenunciable" },
      { left:"Persona, familia y comunidad", right:"La familia como núcleo protector y la comunidad como actor social protagónico del cuidado" },
      { left:"Poblacional, territorial e intercultural", right:"Reconoce diferencias étnicas, de género, geográficas y de movilidad humana en el territorio" },
    ]}
  ],
  quiz:[
    { q:"¿Cuál principio de la PNCS establece que los recursos y acciones en salud deben orientarse preferentemente hacia quienes enfrentan mayores desventajas o vulnerabilidades?", options:["Progresividad","Equidad para el cuidado integral de la salud","Atención humanizada en salud","Ninguno de los anteriores"], correct:1, explain:"Es la definición literal del principio de Equidad." },
    { q:"¿Qué enfoque reconoce a la familia como 'núcleo protector y acompañante del proceso de cuidado'?", options:["Derecho fundamental a la salud","Poblacional, territorial e intercultural","Persona, familia y comunidad","Progresividad"], correct:2, explain:"Es parte de la definición del enfoque de Persona, familia y comunidad." },
    { q:"¿Cuál de estas NO es una modalidad de atención mencionada en el principio de Atención Humanizada en Salud?", options:["Intramural","Extramural","Mediada por TIC (telemedicina, telesalud)","Exclusivamente privada"], correct:3, explain:"El principio no distingue por naturaleza jurídica del prestador, sino por modalidad de atención." },
  ]
},

/* ================= 6. OBJETIVOS, ALCANCE Y META ================= */
{
  id:"objetivos", num:6, icon:"🎯",
  title:"Objetivos, alcance y meta",
  subtitle:"Hacia dónde apunta la Política Nacional de Calidad en Salud",
  tags:["Fundamentos","10 min"],
  sections:[
    { type:"html", heading:"Objetivo general", body:`<blockquote class="legal">&ldquo;Mejorar la calidad de la atención y del cuidado integral de la salud de las personas, familias y comunidades residentes en Colombia en el marco del modelo de atención, para contribuir al bienestar y al logro de una vida saludable.&rdquo;</blockquote>` },
    { type:"accordion", heading:"Objetivos específicos", items:[
      { eyebrow:"Objetivo específico 1", title:"RIIS y Atención Primaria en Salud", body:`<p>&ldquo;Orientar la atención y el cuidado integral de la salud hacia la resolución efectiva de las necesidades en salud de las personas, familias y comunidades mediante las Redes Integrales e Integradas de Salud y el fortalecimiento de la Atención Primaria en Salud como eje articulador del modelo de salud.&rdquo;</p>` },
      { eyebrow:"Objetivo específico 2", title:"Mejora continua basada en analítica de información", body:`<p>&ldquo;Fortalecer los mecanismos de mejora continua mediante el uso de la analítica de la información y la gestión basada en resultados, que permitan monitorear, medir y ajustar las acciones en salud con enfoque diferencial desde el territorio, la población y la interculturalidad, garantizando calidad, oportunidad y pertinencia.&rdquo;</p>` },
      { eyebrow:"Objetivo específico 3", title:"Innovación y gestión del conocimiento", body:`<p>&ldquo;Promover la innovación, la investigación y la gestión del conocimiento en materia de calidad en salud, impulsando la adopción de tecnologías, instrumentos y metodologías que optimicen los procesos institucionales, fortalezcan la cultura organizacional de la calidad y aumenten la satisfacción y confianza de las personas, familias y comunidades.&rdquo;</p>` },
    ]},
    { type:"html", heading:"Alcance", body:`<blockquote class="legal">&ldquo;La Política Nacional de Calidad en Salud (PNCS) establece el marco de actuación para garantizar la calidad como condición inherente al goce efectivo del derecho fundamental a la salud, a lo largo de todo el continuo de la atención en el Sistema General de Seguridad Social en Salud (SGSSS). Su alcance comprende a todas las personas, familias y comunidades en el territorio nacional, así como a los actores responsables de la prestación de servicios de salud, aseguramiento, dirección y regulación del sistema.&rdquo;</blockquote>` },
    { type:"html", heading:"Meta al 2035", body:`<blockquote class="legal">&ldquo;Al 2035, lograr la implementación efectiva de la Política Nacional de Calidad en Salud (PNCS) garantizando que los integrantes del Sistema de Salud incorporen en sus procesos institucionales proyectos, programas, planes, políticas, y estrategias para el mejoramiento de la calidad de la atención y del cuidado integral de la salud y así brindar una atención segura, oportuna, continua, efectiva y humanizada en salud, centrada en las personas, sus familias y su comunidad, con mecanismos de seguimiento, evaluación y mejora continua liderados por el Ministerio de Salud y Protección Social.&rdquo;</blockquote>
      <div class="eje-diagram" style="grid-template-columns:1fr;">
        <div class="eje-card" style="background:linear-gradient(160deg,var(--verde-800),var(--verde-600));">
          <h4>De la norma a la práctica territorial</h4>
          <p style="font-size:.9rem;">Para un ente territorial como la Secretaría de Salud de Antioquia, esta meta significa: incorporar la PNCS en el Plan Territorial de Salud, verificar su aplicación en cada IPS y EPS del departamento, y reportar avances con los mecanismos de seguimiento que defina el MSPS.</p>
        </div>
      </div>`
    },
  ],
  quiz:[
    { q:"¿Cuál es el objetivo general de la PNCS?", options:["Aumentar el número de EPS en el país","Mejorar la calidad de la atención y del cuidado integral de la salud de las personas, familias y comunidades residentes en Colombia","Reducir el gasto público en salud","Eliminar el régimen subsidiado"], correct:1, explain:"Es el objetivo general textual de la PNCS." },
    { q:"¿Qué objetivo específico de la PNCS se enfoca en las Redes Integrales e Integradas de Salud y la APS?", options:["Objetivo específico 1","Objetivo específico 2","Objetivo específico 3","No hay un objetivo específico sobre esto"], correct:0, explain:"El objetivo específico 1 orienta la atención hacia la resolución efectiva de necesidades mediante las RIIS y la APS." },
    { q:"¿A quiénes comprende el alcance de la PNCS?", options:["Solo a las EPS del régimen contributivo","Solo a las IPS de alta complejidad","A todas las personas, familias y comunidades del territorio nacional, y a los actores responsables de prestación, aseguramiento, dirección y regulación","Únicamente a las entidades territoriales"], correct:2, explain:"El alcance es universal, conforme al Artículo 3 de la Resolución 1058 de 2026." },
  ]
},
];

/* ---- Los tres ejes se generan dinámicamente a partir de EJES en content.js ---- */
EJES.forEach((eje, idx) => {
  CHAPTERS.push({
    id: eje.id, num: 7+idx, icon: idx===0?"🧩":(idx===1?"🔄":"💡"),
    title: `Eje ${eje.numero}: ${eje.titulo}`,
    subtitle: "Líneas operativas y acciones específicas de la Política",
    tags:["Eje estratégico","15-20 min"],
    sections:[
      { type:"html", heading:"Presentación del eje", body:`<p>${eje.intro}</p>` },
      { type:"eje-lineas", eje: eje }
    ],
    quiz: (
      idx===0 ? [
        { q:"¿Cuál es el propósito del Eje 1: Integralidad de la atención en salud?", options:["Reducir el número de IPS habilitadas","Garantizar una respuesta integral, continua, oportuna y coordinada a las necesidades de las personas a lo largo del curso de vida","Eliminar la atención extramural","Centralizar toda la atención en Bogotá"], correct:1, explain:"Ese es el propósito textual del Eje 1." },
        { q:"¿Qué acción de la línea 'Gobernanza de la calidad y la humanización' busca crear una plataforma de referenciación de buenas prácticas?", options:["Renovar el Observatorio Nacional de Calidad de la Atención (ONCAS)","Crear un Programa Nacional de Incentivos a la Calidad","Actualizar la batería de indicadores del SIC","Actualizar las Guías de Práctica Clínica"], correct:0, explain:"Es la acción (d) de la línea 1.1." },
        { q:"¿Quién lidera, según la línea operativa 1.2, los mecanismos de coordinación y articulación de las RIIS en el territorio?", options:["El Ministerio de Salud exclusivamente","Las secretarías de salud departamentales y distritales","Las EPS únicamente","Las asociaciones de pacientes"], correct:1, explain:"La acción (a) de la línea 1.2 asigna esa responsabilidad a las secretarías de salud departamentales y distritales." },
      ] : idx===1 ? [
        { q:"¿Cuántas líneas operativas tiene el Eje 2?", options:["2","3","4"], correct:1, explain:"Marco Regulatorio y Estándares de Calidad; Procesos y prácticas seguras; Incentivos no pecuniarios a la mejora." },
        { q:"¿Qué acción de la línea 'Procesos y prácticas seguras' se refiere a los eventos adversos, la atención domiciliaria y la telemedicina?", options:["Crear un Programa Nacional de Incentivos a la Calidad","Actualizar la Guía Técnica de Buenas Prácticas en Seguridad del Paciente","Renovar el ONCAS","Definir indicadores trazadores de las RIIS"], correct:1, explain:"Es la acción (b) de la línea 2.2." },
        { q:"¿Con qué fin se crea el Programa Nacional de Incentivos a la Calidad (línea 2.3)?", options:["Sancionar económicamente a las IPS de bajo desempeño","Promover el reconocimiento social e institucional para quienes demuestren avances verificables en seguridad, inclusión, calidad y humanización","Reemplazar el Sistema Único de Acreditación","Financiar directamente a las EPS"], correct:1, explain:"Es un incentivo NO pecuniario de reconocimiento, no una sanción ni un subsidio." },
      ] : [
        { q:"¿Cuántas líneas operativas tiene el Eje 3?", options:["1","2","3"], correct:1, explain:"Gestión y analítica de datos; y Gestión del conocimiento e innovación." },
        { q:"¿Qué línea operativa promueve el uso de inteligencia artificial y analítica de datos en los servicios de salud?", options:["Gestión y analítica de datos","Gestión del conocimiento e innovación","Marco regulatorio y estándares de calidad","Incentivos no pecuniarios a la mejora"], correct:0, explain:"Es la línea 3.1, con acciones específicas sobre IA y metodologías predictivas/prescriptivas." },
        { q:"¿Con qué política pública se articula la acción sobre atracción, captación y permanencia del talento humano en salud (línea 3.2)?", options:["Política Nacional de Humanización en Salud (PNHS)","Política Pública de Talento Humano en Salud (PPTHS)","Política de Atención Integral en Salud (PAIS)","Plan Decenal de Salud Pública (PDSP)"], correct:1, explain:"Es la acción (d) de la línea 3.2, articulada con la PPTHS." },
      ]
    )
  });
});

/* ================= 10. SEGUIMIENTO ================= */
CHAPTERS.push({
  id:"seguimiento", num:10, icon:"📈",
  title:"Mecanismo de seguimiento, monitoreo y evaluación",
  subtitle:"Cómo se medirá el cumplimiento de la Política, año a año y hasta el 2035",
  tags:["Gestión","15 min"],
  sections:[
    { type:"html", heading:"Tres conceptos que no se deben confundir", body:`
      <div class="grid cols-3">
        <div class="card"><h3>Seguimiento</h3><p>&ldquo;Instrumento de gestión y de política que permite revisar en forma periódica los aspectos sustantivos de las políticas, programas y proyectos para optimizar sus procesos, resultados e impactos&rdquo; (Di Virgilio &amp; Solano, 2012).</p></div>
        <div class="card"><h3>Monitoreo</h3><p>&ldquo;Recopilación sistemática de datos sobre indicadores especificados u otros tipos de información&rdquo;, que da indicaciones sobre avance de ejecución y logro de resultados previstos (OECD, 2023).</p></div>
        <div class="card"><h3>Evaluación</h3><p>&ldquo;Valoración sistemática y objetiva de una intervención planificada, en curso o concluida, su diseño, puesta en práctica y resultados&rdquo;, para determinar pertinencia, coherencia, eficacia, eficiencia, impacto y sostenibilidad (OECD, 2023).</p></div>
      </div>`
    },
    { type:"html", heading:"El mecanismo, según el Artículo 9 de la Resolución 1058 de 2026", body:`
      <div class="callout">
        <p>La <b>Oficina de Calidad del MSPS</b> lidera todo el proceso. La Política contará con un <b>Plan de Acción</b>, ejecutado a través del <b>Plan Nacional de Mejoramiento de la Calidad en Salud (PNMCS)</b>, asignando responsabilidades según las competencias de los actores, con metas e indicadores de resultado.</p>
      </div>
      <div class="eje-diagram">
        <div class="eje-card" style="background:linear-gradient(160deg,#065c2f,#12b358);"><h4>⏱ 6 meses</h4><p>Plazo para que el MSPS defina el mecanismo: instrumentos, fuentes de información, indicadores y responsabilidades de reporte de cada actor.</p></div>
        <div class="eje-card" style="background:linear-gradient(160deg,#0a5c78,#1f8caf);"><h4>📅 Cada año</h4><p>Informes anuales de avances, resultados y desafíos en la implementación, con la desagregación que determine el MSPS.</p></div>
        <div class="eje-card" style="background:linear-gradient(160deg,#8a5a06,#e0a730);"><h4>🎯 5 y 10 años</h4><p>Evaluación de medio término (año 5) y evaluación final al término de la vigencia (2035), analizando pertinencia, eficacia, impacto y sostenibilidad.</p></div>
      </div>
      <p>Las fuentes de indicadores incluyen el <b>Sistema de Información para la Calidad</b>, el <b>Observatorio de Talento Humano en Salud</b>, el <b>ONCAS</b>, el <b>SISPRO</b> y otros repositorios oficiales del MSPS, combinando mediciones de estructura, proceso y resultado.</p>
      <p><b>Participación garantizada (parágrafo del Art. 9):</b> entidades territoriales departamentales, distritales y municipales; EPS; prestadores de servicios de salud; asociaciones científicas; organizaciones de talento humano; veedurías ciudadanas; y asociaciones de pacientes, conforme a la Política de Participación Social en Salud.</p>
      <p>Todos los resultados del seguimiento y las evaluaciones serán <b>publicados y divulgados</b> a través de los medios institucionales del MSPS, garantizando transparencia, trazabilidad y rendición de cuentas.</p>`
    },
    { type:"html", heading:"Ciclo completo de gestión", body:`
      <div class="callout info" style="text-align:center;font-weight:700;font-size:1.05rem;">Monitoreo → Evaluación → Decisión → Ajuste → Mejora continua</div>
      <p>Desarrollado bajo los principios de calidad de la información: <b>pertinencia, sensibilidad, confiabilidad, comparabilidad, desagregabilidad, oportunidad y trazabilidad</b>, contribuyendo a la sostenibilidad cultural, institucional y operativa de la PNCS.</p>`
    }
  ],
  quiz:[
    { q:"¿Qué área del MSPS lidera el proceso de seguimiento, monitoreo y evaluación de la PNCS?", options:["La Superintendencia Nacional de Salud","La Oficina de Calidad","El Departamento Nacional de Planeación","La Procuraduría General de la Nación"], correct:1, explain:"Así lo establece el Artículo 9 de la Resolución 1058 de 2026." },
    { q:"¿Cuál es la diferencia clave entre 'monitoreo' y 'evaluación' según las definiciones oficiales del documento?", options:["Son exactamente lo mismo","El monitoreo es la recopilación sistemática de datos sobre el avance; la evaluación es una valoración sistemática y objetiva del diseño, puesta en práctica y resultados","El monitoreo solo lo hace la Superintendencia; la evaluación solo el Congreso","La evaluación se hace cada mes y el monitoreo cada 10 años"], correct:1, explain:"Son conceptos complementarios pero distintos, según OECD (2023)." },
    { q:"¿A través de qué instrumento se ejecuta el Plan de Acción de la PNCS?", options:["El Plan Nacional de Mejoramiento de la Calidad en Salud (PNMCS)","El Plan Decenal de Salud Pública","El Plan Nacional de Desarrollo","El Plan de Beneficios en Salud"], correct:0, explain:"Así lo establece el Artículo 8 de la Resolución 1058 de 2026." },
  ]
});

/* ================= 11. APLICACIÓN PRÁCTICA ================= */
CHAPTERS.push({
  id:"aplicacion", num:11, icon:"🛠️",
  title:"Aplicación práctica por actor del sistema",
  subtitle:"Casos para entidades territoriales, IPS, EPS y talento humano en salud",
  tags:["Práctica","30 min"],
  sections:[
    { type:"html", heading:"De la norma a la acción cotidiana", body:`<p>Esta Política solo se hace realidad cuando cada actor del sistema reconoce qué le corresponde. A continuación encontrará situaciones cercanas a la labor diaria de un ente territorial, una IPS, una EPS y el talento humano en salud. Reflexione primero con sus propias palabras y luego compare con la orientación basada en las líneas operativas y acciones ya estudiadas.</p>` },
    { type:"scenario", role:"Ente territorial — Secretaría de Salud departamental", icon:"🏛️",
      prompt:"Un municipio rural y disperso de su departamento reporta tiempos de espera muy superiores al promedio nacional y baja capacidad institucional para responder a las necesidades poblacionales (una de las problemáticas priorizadas en el diagnóstico, junto con la alta rotación del talento humano en salud). Como Secretaría de Salud departamental, ¿qué acciones de la PNCS le permiten intervenir esta situación?",
      guide:"Piense en al menos dos líneas operativas distintas (por ejemplo, gobernanza/RIIS del Eje 1 y estándares/procesos seguros del Eje 2).",
      model:"Con base en la línea operativa 1.2 (RIIS), la Secretaría debe establecer mecanismos de coordinación y articulación entre los integrantes del sistema para garantizar el cumplimiento de los atributos de calidad, y evaluar periódicamente el desempeño de la RIIS con énfasis en APS y coherencia entre planeación territorial y necesidades poblacionales. Con base en la línea 2.1 (Marco regulatorio y estándares), puede incorporar criterios diferenciales territoriales para zonas rurales o dispersas al verificar estándares. Y con la línea 1.1 (Gobernanza), puede incluir estos resultados en los espacios de rendición de cuentas del territorio."
    },
    { type:"scenario", role:"IPS de baja complejidad", icon:"🏥",
      prompt:"El diagnóstico nacional muestra que 970 IPS de baja complejidad quedaron en categoría de 'alarma' y 153 en 'crítico' en el ranking de vulneración del derecho a la salud 2024. Si usted dirige la calidad en una IPS de baja complejidad, ¿qué línea(s) operativa(s) y acciones aplicaría primero para salir de una eventual categoría de riesgo?",
      guide:"Revise las acciones de procesos y prácticas seguras (Eje 2) y de atención centrada en las personas (Eje 1).",
      model:"De la línea 1.3 (Atención centrada en las necesidades de las personas): incorporar estándares básicos de calidad y humanización adaptados al contexto, y fortalecer la comunicación efectiva y la empatía del talento humano. De la línea 2.2 (Procesos y prácticas seguras): fortalecer la prevención de eventos adversos y el aprendizaje organizacional mediante analítica de datos, y aplicar las Guías de Práctica Clínica vigentes del MSPS. Estas acciones son, además, verificables por la entidad territorial y la Superintendencia Nacional de Salud."
    },
    { type:"scenario", role:"EPS o entidad responsable del aseguramiento", icon:"💳",
      prompt:"El 40,9% de los problemas jurídicos identificados en las tutelas de 2024 correspondió a falta de oportunidad en los servicios, y el 87,46% de las tutelas en salud se dirigieron contra EPS. ¿Qué acciones de la PNCS son corresponsabilidad directa de las EPS para reducir este tipo de reclamaciones?",
      guide:"Busque acciones donde 'EPS' aparezca explícitamente como corresponsable.",
      model:"En la línea 1.2 (RIIS): promover acuerdos de corresponsabilidad orientados a garantizar la continuidad del cuidado integral y la gestión del riesgo. En la línea 2.2 (Procesos y prácticas seguras): fortalecer la prevención de eventos adversos implementando analítica de datos. En la línea 3.1 (Gestión y analítica de datos): implementar estrategias de mejoramiento de la atención basadas en analítica descriptiva, predictiva y prescriptiva, y desarrollar capacidades técnicas del talento humano en el uso responsable de la información."
    },
    { type:"scenario", role:"Talento humano en salud (personal asistencial)", icon:"🩺",
      prompt:"Una de las causas priorizadas del problema público es la 'desconfianza entre prestadores y aseguradores' y las 'limitaciones en la humanización del cuidado' (fallas de comunicación, trato impersonal). Como profesional de salud en contacto directo con las personas, ¿qué acciones de la PNCS le dan un marco concreto para mejorar esto en su práctica diaria?",
      guide:"Piense en las líneas operativas centradas en humanización y en gestión del conocimiento/formación continua.",
      model:"De la línea 1.1 (Gobernanza de la calidad y humanización) y 1.3 (Atención centrada en las personas): implementar estrategias institucionales que fortalezcan la comunicación efectiva, la empatía y la corresponsabilidad, mejorando la experiencia de atención. De la línea 3.2 (Gestión del conocimiento e innovación): participar en formación continua en habilidades intrapersonales, interpersonales, conversacionales, espirituales y de profesionalismo, en el marco de la Política Pública de Talento Humano en Salud (PPTHS), que busca además su atracción, captación y permanencia."
    },
    { type:"scenario", role:"Verificador(a) de calidad — Secretaría de Salud", icon:"🔍",
      prompt:"Su equipo debe diseñar el plan de visitas de verificación del próximo semestre. Con lo aprendido en este curso, ¿qué tres preguntas incluiría en una lista de verificación para constatar que una IPS o EPS está aplicando la PNCS y no solo cumpliendo el mínimo de habilitación?",
      guide:"Relacione atributos de calidad (accesibilidad, oportunidad, seguridad, pertinencia, continuidad), humanización, y uso de indicadores/analítica de datos.",
      model:"Ejemplos de preguntas de verificación ancladas en la PNCS: (1) ¿La institución tiene mecanismos activos de gestión del riesgo y prevención de eventos adversos, con seguimiento a indicadores de eficiencia (línea 2.2)? (2) ¿Existen estrategias documentadas de comunicación efectiva y humanización con las personas, familias y comunidades, adaptadas a la diversidad cultural y territorial (línea 1.3)? (3) ¿La institución reporta y usa la información del Sistema de Información para la Calidad para tomar decisiones de mejora, y participa en espacios de rendición de cuentas sobre calidad y humanización (líneas 1.1 y 3.1)?"
    },
  ]
});

/* ================= 12. EVALUACIÓN FINAL ================= */
CHAPTERS.push({
  id:"evaluacion-final", num:12, icon:"🏅",
  title:"Evaluación final y certificado",
  subtitle:"Ponga a prueba su apropiación de la Política Nacional de Calidad en Salud 2026-2035",
  tags:["Evaluación","20 min"],
  sections:[
    { type:"html", heading:"Antes de comenzar", body:`<p>Este examen final integra preguntas de todos los capítulos del curso: marco legal, glosario, marco teórico, diagnóstico, principios y enfoques, objetivos, los tres ejes estratégicos y el mecanismo de seguimiento. Al obtener el 70% o más de respuestas correctas, podrá generar su certificado de apropiación del conocimiento.</p>` },
    { type:"final-quiz", items:"FINAL_EXAM" },
    { type:"certificate" }
  ]
});

window.CHAPTERS = CHAPTERS;
