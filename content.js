/* Bilingual portfolio content: [Spanish, English]. */
window.PORTFOLIO = {
  ui: {
    es: {
      "platform.rowsShort": "Filas",
      "platform.objectsShort": "Costo unitario",
      "platform.pagesShort": "Menú",
      "platform.title": "Una plataforma de datos, acceso según la responsabilidad",
      "platform.lead": "En un cierre de mes, Dirección necesita el margen del grupo y cada gerente necesita explicar el de su región. Diseño plataformas en Microsoft Fabric para que ambos partan de las mismas ventas y de una definición de margen acordada con Finanzas.",
      "platform.connect": "Conectar",
      "platform.connectBody": "Programo las cargas con pipelines. Para fuentes compatibles, uso Mirroring para replicar cambios o streaming cuando la operación necesita seguir eventos al momento.",
      "platform.prepare": "Preparar y almacenar",
      "platform.prepareBody": "OneLake reúne los datos. Con notebooks transformo las transacciones y en el warehouse concilio los totales antes del cierre.",
      "platform.use": "Analizar y consultar",
      "platform.useBody": "Un modelo semántico comparte las medidas entre reportes de Power BI. Una ontología puede relacionar hoteles, reservas e ingresos y dar contexto a un agente de IA que consulta fuentes autorizadas.",
      "platform.legacy": "Cómo modernizo SSIS, Analysis Services y Reporting Services",
      "platform.legacyBody": "Identifico qué paquetes de integración, modelos y reportes dependen unos de otros. Migro por etapas y comparo los resultados con la plataforma anterior antes de cambiar la fuente que usa el equipo.",
      "platform.case": "Ver cómo reduje la ingesta de 3 horas a 1",
      "platform.image": "De la transacción al reporte",
      "platform.security": "Un reporte de diez páginas. ¿Qué puede ver cada persona?",
      "platform.identity": "Asigno permisos a grupos de Microsoft Entra ID. La seguridad por fila (RLS) limita qué registros puede consultar cada perfil. La seguridad por objeto (OLS) protege tablas o columnas sensibles, como el costo unitario.",
      "platform.caption": "Matriz de acceso de ejemplo",
      "platform.profile": "Perfil de lectura",
      "platform.rows": "Filas permitidas · RLS",
      "platform.objects": "Acceso al costo unitario · OLS",
      "platform.pages": "Páginas desde el menú",
      "platform.board": "Dirección",
      "platform.finance": "Finanzas",
      "platform.ops": "Operaciones regionales",
      "platform.group": "Todo el grupo",
      "platform.assigned": "Unidades asignadas",
      "platform.region": "Su región",
      "platform.allowed": "Permitido",
      "platform.restricted": "Restringido",
      "platform.allPages": "10 de 10",
      "platform.financePages": "6 de 10",
      "platform.opsPages": "3 de 10",
      "platform.appTitle": "Navegación por rol",
      "platform.appBody": "Desarrollé una aplicación en Fabric que valida cada destino del menú según quién entra. Puedo adaptarla a tus equipos. Cuando un análisis completo es confidencial, lo distribuyo como un reporte con permisos propios sobre el mismo modelo.",
      "platform.deliveryTitle": "Qué recibe tu equipo",
      "platform.deliveryBody": "Entrego la matriz de acceso validada con usuarios de prueba. Comprobamos juntos qué total ve cada perfil, qué campos puede consultar y qué análisis puede abrir desde el menú.",
      "platform.lineage": "Ver un modelo que alimenta siete reportes",
      "platform.cta": "Revisar mi plataforma y sus permisos",
      "platform.cases": "Migraciones y automatizaciones en la práctica",
      "meta.imageAlt": "Richard Ampié, Data & AI Consulting. Menos trabajo manual. Más capacidad para decidir.",
      "tech.fabric": "Integro la ingesta, el almacenamiento y el análisis en Microsoft Fabric. Un pipeline carga las ventas al almacén y deja los datos listos para Finanzas y Operaciones.",
      "tech.power-bi": "Migro reportes de Excel y Tableau a Power BI. Diseño modelos con medidas compartidas para que dirección y analistas exploren las mismas cifras a distinto nivel de detalle.",
      "tech.azure": "En Azure aprovisiono bases de datos y almacenamiento en la nube. Configuro el acceso y monitoreo el uso para ajustar los recursos a la carga de trabajo.",
      "tech.sql-server": "En SQL Server diseño tablas e índices, optimizo consultas y concilio transacciones con los totales que llegan al reporte.",
      "tech.python": "Con Python conecto APIs, transformo archivos y automatizo pruebas de calidad para detectar registros incompletos antes de que lleguen al reporte.",
      "tech.agents": "Implemento agentes de IA dentro de Microsoft Fabric y Power BI, incluidas conexiones MCP a modelos y fuentes gobernadas. Trabajan bajo mi arquitectura, las reglas de negocio y mi revisión, desde los pipelines hasta el reporte publicado.",
      "tech.agentLabel": "Agentes de IA",
      "practice.value": "Acuerdo con Finanzas cómo se calcula el margen y quién mantiene esa definición. Una carga actualiza la tabla de ventas y los reportes reutilizan las mismas medidas. El linaje muestra qué reportes probar antes de cambiar una regla.",
      "lineage.title": "Linaje del modelo · Pillow & Key",
      "lineage.model": "Modelo semántico compartido",
      "lineage.measures": "Ventas, costos y margen",
      "lineage.caption": "Siete reportes usan el mismo modelo del grupo hotelero ficticio. Elegí uno para ver qué decisión apoya.",
      "design.title": "Las decisiones detrás de mis reportes",
      "design.intro": "Antes de elegir un gráfico, pregunto quién usará el reporte, qué decisión tiene que tomar y cuánto tiempo tiene para hacerlo.",
      "design.board": "Para dirección",
      "design.boardQuestion": "¿Qué marca necesita atención?",
      "design.boardBody": "Abro con el margen del grupo y una frase que explica el cambio. Un gráfico compara ingresos y utilidad por marca. Así, el directorio sabe dónde enfocar la conversación.",
      "design.boardLink": "Ver el caso de dirección",
      "design.ops": "Para analistas y operaciones",
      "design.opsQuestion": "¿Qué hoteles debemos revisar primero?",
      "design.opsBody": "Dejo que el equipo filtre por marca y hotel, compare periodos y explore las quejas por cada 1.000 noches ocupadas. Así puede priorizar una intervención incluso cuando dos hoteles tienen tamaños distintos.",
      "design.opsLink": "Ver el caso de operaciones",
      "design.access": "Cómo facilito la lectura",
      "design.accessBody": "Uso títulos que explican la medida y el periodo. Acompaño el color con etiquetas o símbolos y reviso un contraste mínimo de 4,5:1 para texto normal. Ordeno la navegación con Tab según el recorrido de lectura y añado texto alternativo a los visuales informativos.",
      "design.source": "Guía de accesibilidad de Microsoft para Power BI ↗",
      "solo.tag": "TRABAJO DIRECTO",
      "solo.title": "Trabajás directamente conmigo.",
      "solo.body": "Soy un consultor sénior que diseña y construye el trabajo. No hay intermediarios ni pases a perfiles junior.",
      "solo.contact": "Trabajás directamente conmigo. Yo diseño y construyo el trabajo.",
      "ladder.1": "Auditoría / Health Check",
      "ladder.2": "Base de datos confiable",
      "ladder.3": "Soporte continuo de BI",
      "ladder.4": "Integraciones de IA opcionales",
      "ladder.step2": "02 · Después",
      "ladder.step3": "03 · Luego",
      "ladder.step4": "04 · Opcional",
      "flagship.tag": "OFERTA DE ENTRADA · 2–4 SEMANAS",
      "flagship.cta": "Empezar con la auditoría",
      "flagship.next": "Siguiente paso",
      "flagship.nextBody": "Escribime por correo o WhatsApp. Después de una llamada de 30 minutos te envío una propuesta con alcance.",
      "triggers.tag": "CUÁNDO ME LLAMAN",
      "triggers.title": "Los problemas que suelen abrir la conversación.",
      "triggers.1": "Procesos de reportería manual",
      "triggers.2": "Cifras que no coinciden entre áreas",
      "triggers.3": "Actualizaciones lentas en Power BI",
      "triggers.4": "Costos altos de capacidad Fabric",
      "triggers.5": "Migración desde Excel o Tableau",
      "magnet.tag": "CHECKLIST GRATUITO",
      "magnet.title": "Checklist de auditoría de Power BI y Microsoft Fabric",
      "magnet.body": "Una revisión práctica de 1–2 páginas: rendimiento, modelo semántico, actualización e ingesta, gobierno PBIP y costo de capacidad Fabric.",
      "magnet.cta": "Descargar el checklist",
      "psr.tag": "CASOS PROFESIONALES",
      "psr.title": "Problema, solución y resultado, por industria.",
      "psr.body": "Trabajo profesional anonimizado. Cada caso usa solo resultados verificados de mi trayectoria.",
      "psr.problem": "Problema",
      "psr.solution": "Solución",
      "psr.result": "Resultado",
      "psr.retail.industry": "Retail",
      "psr.retail.title": "Reportería en la que dirección puede confiar",
      "psr.retail.problem": "Los equipos necesitaban un volumen alto de reportes, y los cambios posteriores eran difíciles de revisar antes de llegar a producción.",
      "psr.retail.solution": "Desarrollé y supervisé reportes de Power BI, y puse las publicaciones bajo control de versiones con espacios Dev/Test/Prod.",
      "psr.retail.result": "130+ reportes desarrollados y 300+ auditados y supervisados. El ciclo de liberación bajó de 72 horas a 30 horas.",
      "psr.distribution.industry": "Distribución",
      "psr.distribution.title": "Cargas de datos más rápidas y confiables",
      "psr.distribution.problem": "Las cargas del almacén eran inestables y tardaban demasiado, así que los reportes esperaban los datos.",
      "psr.distribution.solution": "Sustituí el almacén inestable de SSIS por un lakehouse en Microsoft Fabric con cargas incrementales, y concilié las cifras antes del cambio.",
      "psr.distribution.result": "La ingesta de datos bajó de 3 horas a 1 hora.",
      "psr.manufacturing.industry": "Manufactura",
      "psr.manufacturing.title": "Capacidad Fabric bajo control",
      "psr.manufacturing.problem": "Cargas concurrentes y consultas pesadas consumían más capacidad Fabric de la que la operación necesitaba.",
      "psr.manufacturing.solution": "Medí el consumo y ajusté particionamiento, programación y consultas, con controles antes y después de cada carga.",
      "psr.manufacturing.result": "Aproximadamente 50 % menos uso de cómputo y capacidad Fabric.",
      "faq.tag": "PREGUNTAS FRECUENTES",
      "faq.title": "Algunas respuestas antes de conversar.",
      "faq.body": "Plazos, licencias, accesos y cómo empieza un trabajo. Cuando quieras, escribime directamente.",
      "faq.q1": "¿Cuánto dura un trabajo?",
      "faq.a1": "La Auditoría de Reportes y Datos toma 2–4 semanas. Una base en Fabric y Power BI suele tomar 4–12 semanas, por etapas. El soporte continuo es mensual. El trabajo opcional de IA se define cuando la plataforma ya es estable.",
      "faq.q2": "¿Necesitamos licencias de Power BI o Fabric?",
      "faq.a2": "Sí. Los reportes y modelos corren en su tenant de Microsoft. Trabajo con las licencias y la capacidad de Power BI y Fabric que ya tienen, o ayudo a dimensionar lo que la carga necesita. No revendo licencias.",
      "faq.q3": "¿Cómo manejan el acceso a los datos y la seguridad?",
      "faq.a3": "Empiezo con acceso de solo lectura siempre que se pueda. Los permisos se quedan en Microsoft Entra ID, con seguridad por fila y por objeto cuando los datos lo requieren. No copio datos de producción a herramientas personales.",
      "faq.q4": "¿Cómo empieza un trabajo?",
      "faq.a4": "Escribime por correo o WhatsApp. Conversamos 30 minutos y después te envío una propuesta con alcance, plazo y lo que necesito de tu equipo.",
      "services.auditRecord": "He auditado y supervisado 300+ reportes a lo largo de mi trayectoria. Ayudé a sus equipos a identificar y corregir problemas de rendimiento.",
      "services.engineeringRecord": "Ingesta de datos de 3 horas a 1 hora.",
      "services.supportRecord": "Llevo los cambios de BI a producción con control de versiones y despliegue por ambientes (Dev/Test/Prod).",
      "services.aiRecord": "Los pipelines, las migraciones y el liderazgo de BI de este sitio son trabajo de producción que entregué. La IA amplía esa base de ingeniería y finanzas.",
      "services.start": "Todo empieza con una llamada de 30 min sin costo. Después te envío una propuesta con alcance y plazos.",
      "services.for": "Para quién",
      "services.timeline": "Duración típica",
      "services.starts": "Cómo empieza",
      "services.needs": "Qué necesito de vos",
      "services.auditFor": "equipos de finanzas, operaciones o TI cuyos reportes no coinciden, cargan tarde o cuestan demasiada capacidad.",
      "services.auditTimeline": "2 a 4 semanas.",
      "services.auditStarts": "llamada de descubrimiento de 30 min y acceso de solo lectura a los reportes y fuentes.",
      "services.auditNeeds": "un reporte o cifra clave en disputa, acceso de lectura y una persona que conozca el proceso.",
      "services.fabricFor": "equipos que cierran con archivos consolidados a mano o que necesitan mover su DWH a Fabric sin cortar los reportes.",
      "services.fabricTimeline": "4 a 12 semanas, según el número de cargas y fuentes, por etapas.",
      "services.fabricStarts": "llamada de descubrimiento y revisión del inventario de fuentes y cargas, que define el alcance.",
      "services.fabricNeeds": "acceso al entorno (dev primero), lista de fuentes y reportes críticos, y una persona de Finanzas para conciliar totales.",
      "services.supportFor": "equipos con la plataforma ya en producción y sin capacidad interna para atender fallas, cambios y automatizaciones pendientes.",
      "services.supportTimeline": "contrato mensual renovable; primer ciclo sugerido de 3 meses.",
      "services.supportStarts": "llamada de descubrimiento y una primera semana de revisión de la plataforma para armar la lista inicial.",
      "services.supportNeeds": "acceso al espacio de trabajo y a Azure DevOps o equivalente, una persona que priorice cada mes y un canal para avisos de fallas.",
      "services.aiFor": "equipos que ya operan Fabric o Power BI y quieren implementar IA como parte de esa plataforma, con gobernanza y una entrega que se pueda mantener.",
      "services.aiTimeline": "4 a 8 semanas, según las fuentes, los modelos y el alcance de la automatización, por etapas.",
      "services.aiStarts": "llamada de descubrimiento de 30 min y revisión de la plataforma actual, el modelo de acceso y los procesos que querés automatizar.",
      "services.aiNeeds": "acceso al entorno (dev primero), lista de fuentes y reportes críticos, y una persona que confirme reglas de negocio y permisos.",
      "services.details": "Ver detalles",
      "services.examples": "Casos relacionados",
      "services.close": "Cerrar detalles del servicio",
      "cv.download": "Descargar CV",
      "gallery.eyebrow": "Portafolio",
      "gallery.title": "Proyectos por tema",
      "gallery.body": "Explorá una selección de casos de negocio, reportes de la comunidad y laboratorios. Abrí el ecosistema completo para filtrar por tema o colección.",
      "gallery.craft": "Concursos y exploraciones ↓",
      "gallery.all": "Todos los temas",
      "gallery.strategy": "Dirección",
      "gallery.hr": "Recursos humanos",
      "gallery.finance": "Finanzas",
      "gallery.commercial": "Comercial",
      "gallery.operations": "Operaciones y experiencia del cliente",
      "gallery.logistics": "Logística",
      "gallery.service": "Mesa de servicio",
      "gallery.count": "proyectos",
      "gallery.single": "proyecto",
      "project.single": "proyecto público",
      "gallery.filter": "Filtrar por área de negocio",
      "gallery.more": "Ver más",
      "gallery.moreCue": "{n} reportes por explorar",
      "gallery.moreCueSingle": "{n} reporte por explorar",
      "gallery.less": "Volver a la selección",
      "gallery.dialogEyebrow": "Ecosistema de reportes",
      "gallery.dialogTitle": "Todos los reportes",
      "gallery.dialogBody": "Filtrá por tema o colección. La lista crece con el portafolio.",
      "gallery.close": "Cerrar galería",
      "gallery.preview": "Ver captura ↗",
      "gallery.soon": "Demo próximamente",
      "gallery.source": "Caso de portafolio con datos ficticios del reto Pillow & Key.",
      "practice.label": "Buena práctica · Modelos semánticos",
      "practice.title": "Una sola definición de margen para toda la empresa",
      "practice.body": "En varias empresas vi a analistas cargar las mismas ventas en modelos distintos. Al cambiar una regla, cada equipo corregía su copia. Dos reportes podían dar márgenes distintos para el mismo mes.",
      "practice.detail": "Cómo mantengo comparables las cifras",
      "practice.example": "En Group Performance y Finance & Cost, el margen del grupo en 2025 es 32,2 %. Al filtrar Pebble & Pine, la misma definición da 28,2 %. Calculo la utilidad total sobre los ingresos totales del conjunto seleccionado y consolido los costos de distribución por hotel y mes antes de sumarlos.",
      "practice.takeaway": "En una auditoría, empiezo por localizar las copias de la tabla de ventas, comparar sus reglas y acordar con Finanzas quién mantiene la definición compartida. Así, una corrección tiene un lugar claro y se puede validar en cada reporte que la usa.",
      "practice.origin": "Ver el caso original de ATL 2027 ↗",
      "case.inquire": "Consultar un problema parecido",
      "contact.contextGreeting": "Hola Richard,",
      "contact.contextPrompt": "Proceso y fuentes actuales:\nQué queremos mejorar:\nPlazo aproximado:",
      "contact.related": "Me interesa aplicar un enfoque parecido en mi equipo.",
      "gallery.topic": "Tema",
      "gallery.collection": "Colección",
      "gallery.allCollections": "Todas las colecciones",
      "gallery.business": "Casos de negocio",
      "gallery.community": "Comunidad Microsoft",
      "gallery.labs": "Laboratorios",
      "gallery.story": "Narrativa de datos",
      "gallery.sports": "Deportes",
      "gallery.environment": "Ciudades y medioambiente",
      "gallery.engineering": "Ingeniería de datos",
      "gallery.empty": "Ningún proyecto coincide con esas etiquetas.",
      "gallery.reset": "Quitar filtros",
      skip: "Ir al contenido",
      "nav.services": "Servicios",
      "nav.impact": "Resultados",
      "nav.work": "Casos y proyectos",
      "nav.about": "Perfil",
      "nav.contact": "Conversemos",
      menu: "Abrir menú",
      "hero.eyebrow": "FINANZAS, DATOS E INTELIGENCIA DE NEGOCIO",
      "hero.title": "Menos trabajo manual.\nMás capacidad\npara decidir.",
      "hero.body":
        "Llevo cinco años trabajando entre finanzas, ingeniería de datos e inteligencia de negocio. Como líder de BI y desarrollo de datos, ayudo a Finanzas y Operaciones a confiar en sus cifras. Migro almacenes de datos, automatizo cargas e implemento IA dentro de Fabric y Power BI sobre esa misma base de producción.",
      "hero.primary": "Hablemos de tu proyecto",
      "hero.secondary": "Explorar mi trabajo",
      "hero.signature":
        "Richard Ampié · Finanzas, ingeniería y liderazgo de BI",
      "hero.visual.label": "DE LOS DATOS A LA OPERACIÓN",
      "hero.visual.title": "De datos dispersos\na mejores decisiones.",
      "hero.visual.source": "Fuentes de negocio",
      "hero.visual.model": "Una base confiable",
      "hero.visual.auto": "Automatización + IA",
      "hero.visual.decision": "Decisiones informadas",
      "hero.visual.footer": "Diseño técnico con una visión de negocio.",
      "trust.label": "TECNOLOGÍA AL SERVICIO DE LA OPERACIÓN",
      "impact.tag": "EXPERIENCIA QUE SE TRADUCE EN RESULTADOS",
      "impact.title": "La mejora se mide\nen la operación.",
      "impact.body":
        "Experiencia en finanzas, ingeniería de datos y liderazgo de BI. Estos son algunos resultados de mi trayectoria profesional.",
      "impact.metric1": "reportes desarrollados",
      "impact.metric1sub": "300+ reportes auditados y supervisados.",
      "impact.metric2": "en tiempo de ingesta de datos",
      "impact.metric2sub": "De 3 horas a 1 hora.",
      "impact.metric3": "menos uso de cómputo / capacidad Fabric",
      "impact.metric3sub": "Optimización de cargas y consultas.",
      "impact.metric4": "en el ciclo de liberación de BI",
      "impact.metric4sub": "Control de versiones y despliegues gobernados.",
      "impact.note":
        "Las cifras de desarrollo y auditoría son acumuladas de mi trayectoria. Los cambios en tiempos y capacidad corresponden a proyectos concretos.",
      "services.tag": "CÓMO PUEDO AYUDARTE",
      "services.title":
        "¿Qué necesita hoy tu plataforma de datos?",
      "services.body":
        "Partimos de la decisión que tu equipo necesita tomar y acordamos cómo medir la mejora. El trabajo se mantiene en Power BI y Microsoft Fabric.",
      "services.deliver": "Qué recibís",
      "services.cta": "Consultar por este servicio",
      "method.tag": "MI FORMA DE TRABAJAR",
      "method.title":
        "La IA acelera la ejecución.\nEl criterio dirige el resultado.",
      "method.body":
        "Implemento IA dentro de la plataforma de Fabric y Power BI, desde los pipelines y el modelo semántico hasta el desarrollo del reporte. MCP y la automatización gobernada aceleran la ejecución. Mantengo la dirección de arquitectura, la lógica del negocio y la revisión de cada entrega.",
      "method.before": "Antes",
      "method.after": "En mi flujo actual",
      "method.days": "Días",
      "method.halfday": "~½ día",
      "method.beforebody": "de construcción manual de un reporte",
      "method.afterbody":
        "para ejecutar y publicar reportes con requisitos definidos",
      "method.note":
        "Experiencia propia en reportes con BRD y reglas de negocio definidos. El plazo depende del alcance, la preparación de los datos y la validación requerida.",
      "method.step1": "Entender",
      "method.step1body":
        "Objetivo, BRD, reglas de negocio y criterios de aceptación.",
      "method.step2": "Estructurar",
      "method.step2body":
        "Datos, modelo semántico y guías reutilizables de desarrollo.",
      "method.step3": "Construir",
      "method.step3body":
        "Agentes de IA ejecutan tareas gobernadas en la plataforma, bajo mi dirección técnica.",
      "method.step4": "Validar y entregar",
      "method.step4body":
        "Revisión de lógica, visuales, publicación y documentación.",
      "work.tag": "TRABAJO SELECCIONADO",
      "work.title": "Rigor en los datos.\nIntención en cada visual.",
      "work.body":
        "Una selección de reportes públicos creados para explorar, explicar y llevar Power BI más lejos. La misma atención al detalle que llevo a una solución de negocio.",
      "work.recognition": "RECONOCIMIENTO DE MICROSOFT",
      "work.recognitiontitle": "Entre los favoritos del jurado.",
      "work.recognitionbody":
        "Microsoft me incluyó en los Judges’ Favorites de la ronda 1 del Power BI Dataviz World Champs 2026, destacando las interacciones intuitivas, la navegación por tarjetas y la exploración de datos.",
      "work.source": "Leer reconocimiento en Microsoft ↗",
      "work.passion":
        "Power BI también es una elección personal: participo en concursos, experimento y construyo por el gusto de hacerlo mejor.",
      "filter.all": "Todos los proyectos",
      "filter.champs": "World Champs",
      "filter.explore": "Exploración",
      "project.open": "Explorar reporte ↗",
      "project.details": "Sobre el proyecto",
      "project.community": "Ver en Microsoft Community ↗",
      "project.challenge": "La pregunta",
      "project.approach": "El enfoque",
      "project.value": "Qué demuestra",
      "project.close": "Cerrar proyecto",
      "project.count": "proyectos públicos",
      "about.tag": "EL CONSULTOR DETRÁS DEL TRABAJO",
      "about.title": "Richard Ampié",
      "about.lead":
        "Liderazgo de BI. Mentalidad de ingeniería. Visión financiera.",
      "about.body":
        "Mi trayectoria reúne cinco años de experiencia en contabilidad y finanzas, ingeniería de datos e inteligencia de negocio. Esa combinación me permite entender el negocio detrás de los números, plantear las preguntas correctas y convertir necesidades financieras y operativas en prioridades técnicas claras.",
      "about.body2":
        "Actualmente lidero la inteligencia de negocio y el desarrollo de datos, conectando las prioridades del negocio con la arquitectura, el trabajo del equipo y la entrega. He dirigido migraciones de Tableau a Power BI en distintas empresas, construido plataformas en Microsoft Fabric y establecido procesos de desarrollo, automatización y entrega que el equipo pueda mantener.",
      "about.owner":
        "Trabajás directamente conmigo. Diseño y construyo la solución, sin intermediarios ni pases a perfiles junior, hasta la puesta en marcha, con documentación y transferencia de conocimiento.",
      "about.experience": "Experiencia profesional",
      "about.nowDates": "Abril de 2025 – actualidad",
      "about.nowRole": "Supervisor de inteligencia de negocio y desarrollo de datos",
      "about.nowScope": "Entré como líder de desarrollo SQL y BI. Hoy dirijo el equipo que trabaja con finanzas, ventas y operaciones para que las tres empresas del grupo usen las mismas definiciones de sus indicadores.",
      "about.previousDates": "Junio de 2021 – marzo de 2025",
      "about.previousRole": "Grupo E. Chamorro-Monisa",
      "about.previousScope": "Empecé en contabilidad y análisis financiero en E. Chamorro Industrial. Como analista sénior de datos, también di consultoría interna y soporte a Droguería Rocha, Farmacity, WAPI Industrial y Molinos de Nicaragua (MONISA).",
      "about.previousDelivery": "En las cinco empresas lideré la migración de Tableau a Power BI y la implementación de Microsoft Fabric. En conjunto, migramos cerca de 50 reportes para 60 usuarios.",
      "about.location": "Nicaragua · Colaboración remota · Español / English",
      "about.education": "Licenciatura en Contaduría Pública y Finanzas, Universidad Multidisciplinaria Ricardo Avilés (UNMRMA), 2025",
      "cert.tag": "FORMACIÓN Y CREDENCIALES",
      "cert.title": "Conocimiento que sigo\nponiendo a prueba.",
      "cert.summary": "4 certificaciones de Microsoft obtenidas · 2 en preparación",
      "cert.earned": "Obtenida",
      "cert.progress": "En preparación",
      "cert.verify": "Ver credencial ↗",
      "cert.syllabus": "Ver programa del examen ↗",
      "cert.dp700": "Crear y supervisar procesos que reúnen datos de distintos sistemas en Fabric y los preparan para el análisis.",
      "cert.dp600": "Preparar datos en Fabric con SQL y crear modelos compartidos para que los reportes de Power BI calculen las ventas y los márgenes de la misma manera.",
      "cert.pl300": "Convertir una pregunta de negocio en un reporte interactivo al depurar los datos, definir indicadores y elegir gráficos que expliquen el resultado.",
      "cert.ai900": "Cubre aprendizaje automático, IA generativa y uso responsable en Azure. Aplico esos principios al implementar IA dentro de Fabric y Power BI, con revisión antes de que algo llegue a producción.",
      "cert.dp800": "Diseñar bases de datos para aplicaciones de IA con búsquedas que encuentran registros por su significado, incluso cuando se usan otras palabras.",
      "cert.dp300": "Mantener las bases de datos disponibles, optimizar consultas lentas y restaurar los datos desde copias de seguridad ante una falla.",
      "cert.additionalTitle": "Certificaciones de otras plataformas",
      "cert.additionalBody": "También obtuve certificaciones en desarrollo web, Excel avanzado, Power Query, Power BI, Power Pivot, SQL, MySQL, Python, Git y GitHub.",
      "contact.tag": "EL SIGUIENTE PASO",
      "contact.title":
        "Tu equipo tiene\nmejores cosas que hacer\nque repetir tareas.",
      "contact.body":
        "Contame qué proceso consume tiempo, qué reporte dejó de responder o qué querés automatizar. Podemos empezar por definir el problema y el alcance de una primera intervención.",
      "contact.mail": "Escribirme por correo ↗",
      "contact.whatsapp": "Conversar por WhatsApp ↗",
      "contact.brief": "Preparemos tu consulta",
      "contact.briefbody":
        "Editá el asunto y contame qué querés mejorar. Te dejo una guía para comenzar.",
      "contact.prompt":
        "Hola Richard, quiero mejorar este proceso:\n\nObjetivo:\nHerramientas y fuentes actuales:\nPrincipal dificultad:\nResultado esperado:\nPlazo aproximado:",
      "contact.direct": "Escribime para definir el alcance de tu proyecto.",
      "footer.line": "Consultoría independiente en datos, BI e IA aplicada.",
      "footer.top": "Volver arriba ↑",
      "meta.title": "Portafolio | Richard Ampié",
      "meta.description":
        "Consultoría en inteligencia de negocio, ingeniería de datos y automatización. Richard Ampié combina cinco años de experiencia, criterio financiero y liderazgo de BI.",
      "nav.engineering": "Ingeniería",
      "theme.light": "Cambiar a modo claro",
      "theme.dark": "Cambiar a modo oscuro",
      "engineering.tag": "INGENIERÍA Y AUTOMATIZACIÓN",
      "engineering.title": "Del sistema de origen al reporte de negocio",
      "engineering.body":
        "Estos casos muestran cómo migré cargas de SSIS a Fabric, automaticé la ingesta y reduje el tiempo que pasa entre una transacción y el reporte que la usa. Podés abrir cada caso para ver el método y el resultado.",
      "engineering.all": "Todos",
      "engineering.corporate": "Experiencia profesional",
      "engineering.labs": "Laboratorios",
      "engineering.details": "Ver enfoque y resultado",
      "engineering.problem": "El problema",
      "engineering.approach": "La solución",
      "engineering.result": "Resultado / alcance",
      "engineering.code": "Explorar código en GitHub ↗",
      "engineering.note":
        "Casos de experiencia profesional y laboratorios personales, presentados con su contexto técnico.",
      "hero.visual.connect": "Conectar",
      "hero.visual.modelstep": "Modelar",
      "hero.visual.automate": "Automatizar",
      "hero.visual.decide": "Decidir",
      "hero.visual.alt":
        "Ilustración de fuentes de datos que se organizan en una plataforma y alimentan un panel de análisis.",
      "engineering.visual.title": "La base detrás\nde cada reporte.",
      "engineering.visual.caption":
        "Fuentes conectadas, modelos confiables y una entrega que se puede mantener.",
      "engineering.visual.link": "Explorar el proyecto de Fórmula 1",
      "engineering.visual.alt":
        "Ilustración arquitectónica de una plataforma de datos de tres capas conectadas.",
      "contact.subject": "Asunto",
      "contact.subjectDefault": "Consulta sobre un proyecto de datos",
      "contact.message": "Mensaje",
      "contact.openDraft": "Abrir borrador en mi correo ↗",
      "contact.draftHint":
        "Se abrirá tu aplicación de correo con este borrador para que lo revisés y enviés.",
    },
    en: {
      "platform.rowsShort": "Rows",
      "platform.objectsShort": "Unit cost",
      "platform.pagesShort": "Menu",
      "platform.title": "One data platform, access by role",
      "platform.lead": "At month-end, the board needs the group margin and regional managers need to explain their own. I design Microsoft Fabric platforms so both start with the same sales and a definition of margin agreed with Finance.",
      "platform.connect": "Connect",
      "platform.connectBody": "I schedule loads with pipelines, use Mirroring to replicate changes from supported sources and bring in streaming events where the operation needs live updates.",
      "platform.prepare": "Prepare and store",
      "platform.prepareBody": "OneLake brings the data together. I transform transactions in notebooks and reconcile totals in the warehouse before the close.",
      "platform.use": "Analyze and query",
      "platform.useBody": "A semantic model shares measures across Power BI reports. An ontology can connect hotels, bookings and revenue, giving an AI agent business context when it queries authorized sources.",
      "platform.legacy": "How I modernize SSIS, Analysis Services and Reporting Services",
      "platform.legacyBody": "I map dependencies between integration packages, models and reports. I migrate in stages and reconcile results against the existing platform before switching the team to the new source.",
      "platform.case": "See how I cut ingestion from 3 hours to 1",
      "platform.image": "From transaction to report",
      "platform.security": "A ten-page report. What can each person see?",
      "platform.identity": "I assign permissions to Microsoft Entra ID groups. Row-level security (RLS) limits the records each role can read. Object-level security (OLS) protects sensitive tables or columns, such as unit cost.",
      "platform.caption": "Example access matrix",
      "platform.profile": "Reader role",
      "platform.rows": "Allowed rows · RLS",
      "platform.objects": "Unit cost access · OLS",
      "platform.pages": "Pages in the menu",
      "platform.board": "Executive team",
      "platform.finance": "Finance",
      "platform.ops": "Regional operations",
      "platform.group": "Entire group",
      "platform.assigned": "Assigned units",
      "platform.region": "Own region",
      "platform.allowed": "Allowed",
      "platform.restricted": "Restricted",
      "platform.allPages": "10 of 10",
      "platform.financePages": "6 of 10",
      "platform.opsPages": "3 of 10",
      "platform.appTitle": "Role-based navigation",
      "platform.appBody": "I built a Fabric app that checks each menu destination against the signed-in user’s role. I can adapt it to your teams. When an entire analysis is confidential, I distribute it as a separately permissioned report on the same model.",
      "platform.deliveryTitle": "What your team receives",
      "platform.deliveryBody": "I deliver an access matrix validated with test users. Together we check the total each role sees, the fields it can read and the analyses it can open from the menu.",
      "platform.lineage": "See one model behind seven reports",
      "platform.cta": "Review my platform and its permissions",
      "platform.cases": "Migration and automation cases",
      "meta.imageAlt": "Richard Ampié, Data & AI Consulting. Less manual work. More room to make decisions.",
      "tech.fabric": "I use Microsoft Fabric to bring ingestion, storage and analytics together. A pipeline loads sales into the warehouse and prepares them for Finance and Operations.",
      "tech.power-bi": "I migrate Excel and Tableau reports to Power BI and build models with shared measures so executives and analysts can explore the same figures at different levels of detail.",
      "tech.azure": "I use Azure to provision cloud databases and storage, manage access and monitor usage so resources match the workload.",
      "tech.sql-server": "I use SQL Server to design tables and indexes, tune queries and reconcile transactions against the totals in a report.",
      "tech.python": "I use Python to connect APIs, transform files and automate quality checks that catch incomplete records before they reach a report.",
      "tech.agents": "I implement AI agents inside Microsoft Fabric and Power BI, including MCP connections to governed models and sources. They work under my architecture, business rules and review, from pipelines through the published report.",
      "tech.agentLabel": "AI agents",
      "practice.value": "I agree with Finance on how to calculate margin and who owns the definition. One refresh updates the sales table, and the reports reuse the same measures. Lineage shows which reports to test before a rule changes.",
      "lineage.title": "Model lineage · Pillow & Key",
      "lineage.model": "Shared semantic model",
      "lineage.measures": "Sales, costs and margin",
      "lineage.caption": "Seven reports use the fictional hotel group’s model. Select one to see the decision it supports.",
      "design.title": "The decisions behind my reports",
      "design.intro": "Before I choose a chart, I ask who will use the report, what decision they need to make and how much time they have.",
      "design.board": "For executives",
      "design.boardQuestion": "Which brand needs attention?",
      "design.boardBody": "I lead with the group margin and one sentence explaining the change. A chart compares each brand’s share of revenue and profit so the board can see where to focus the discussion.",
      "design.boardLink": "Explore the board report",
      "design.ops": "For analysts and operations",
      "design.opsQuestion": "Which hotels should we review first?",
      "design.opsBody": "I let the team filter by brand and hotel, compare periods and explore complaints per 1,000 occupied room nights. They can prioritize an intervention even when two hotels differ in size.",
      "design.opsLink": "Explore the operations report",
      "design.access": "How I make reports easier to read",
      "design.accessBody": "I use titles that name the measure and period. I pair color with labels or symbols and check for at least 4.5:1 contrast on normal text. I set the tab order to follow the reading sequence and add alt text to informative visuals.",
      "design.source": "Microsoft’s guide to accessible Power BI reports ↗",
      "solo.tag": "DIRECT ENGAGEMENT",
      "solo.title": "You work directly with me.",
      "solo.body": "I am a senior consultant who designs and builds the work myself. There are no intermediaries and no junior handoffs.",
      "solo.contact": "You work directly with me. I design and build the work myself.",
      "ladder.1": "Audit / Health Check",
      "ladder.2": "Reliable Data Foundation",
      "ladder.3": "Ongoing BI Support",
      "ladder.4": "Optional AI integrations",
      "ladder.step2": "02 · Next",
      "ladder.step3": "03 · Then",
      "ladder.step4": "04 · Optional",
      "flagship.tag": "ENTRY ENGAGEMENT · 2–4 WEEKS",
      "flagship.cta": "Start with the Health Check",
      "flagship.next": "Next step",
      "flagship.nextBody": "Email me or write on WhatsApp. After a 30-minute call I send a scoped proposal.",
      "triggers.tag": "WHEN COMPANIES CALL ME",
      "triggers.title": "The problems that usually start the conversation.",
      "triggers.1": "Manual reporting processes",
      "triggers.2": "Numbers that don’t match across areas",
      "triggers.3": "Slow Power BI refreshes",
      "triggers.4": "High Fabric capacity costs",
      "triggers.5": "Migrating from Excel or Tableau",
      "magnet.tag": "FREE CHECKLIST",
      "magnet.title": "Power BI & Microsoft Fabric Audit Checklist",
      "magnet.body": "A practical 1–2 page review of performance, the semantic model, refresh and ingestion, PBIP governance and Fabric capacity cost.",
      "magnet.cta": "Download the checklist",
      "psr.tag": "PROFESSIONAL CASES",
      "psr.title": "Problem, solution and result, by industry.",
      "psr.body": "Anonymized professional work. Each case uses only verified outcomes from my career.",
      "psr.problem": "Problem",
      "psr.solution": "Solution",
      "psr.result": "Result",
      "psr.retail.industry": "Retail",
      "psr.retail.title": "Reporting that leadership can trust",
      "psr.retail.problem": "Teams needed a large set of reports, and later changes were hard to review before they reached production.",
      "psr.retail.solution": "I developed and supervised Power BI reports, then put releases under version control with Dev/Test/Prod workspaces.",
      "psr.retail.result": "130+ reports developed and 300+ audited and supervised. Release cycle reduced from 72 hours to 30 hours.",
      "psr.distribution.industry": "Distribution",
      "psr.distribution.title": "Faster, more reliable data loads",
      "psr.distribution.problem": "Warehouse loads were unstable and took too long, so reports waited on the data.",
      "psr.distribution.solution": "I replaced the unstable SSIS warehouse with a Microsoft Fabric lakehouse and incremental loads, then reconciled the figures before cutover.",
      "psr.distribution.result": "Data ingestion reduced from 3 hours to 1 hour.",
      "psr.manufacturing.industry": "Manufacturing",
      "psr.manufacturing.title": "Fabric capacity under control",
      "psr.manufacturing.problem": "Concurrent loads and heavy queries consumed more Fabric capacity than the operation needed.",
      "psr.manufacturing.solution": "I measured consumption, then tuned partitioning, scheduling and queries with checks before and after each load.",
      "psr.manufacturing.result": "Approximately 50% less Fabric compute and capacity usage.",
      "faq.tag": "FAQ",
      "faq.title": "A few answers before we talk.",
      "faq.body": "Timelines, licenses, access and how an engagement starts. Write to me directly when you are ready.",
      "faq.q1": "How long does an engagement take?",
      "faq.a1": "The BI & Reporting Health Check takes 2–4 weeks. A Fabric and Power BI foundation is usually 4–12 weeks, delivered in stages. Ongoing support is monthly. Optional AI work is scoped after the platform is stable.",
      "faq.q2": "Do we need Power BI or Fabric licenses?",
      "faq.a2": "Yes. Reports and models run in your Microsoft tenant. I work with the Power BI and Fabric licenses and capacity you already have, or help you size what the workload needs. I do not resell licenses.",
      "faq.q3": "How do you handle data access and security?",
      "faq.a3": "I start with read-only access wherever possible. Permissions stay in Microsoft Entra ID, with row-level and object-level security where the data requires it. I do not copy production data into personal tools.",
      "faq.q4": "How does an engagement start?",
      "faq.a4": "Email me or write on WhatsApp. We have a 30-minute conversation, then I send a proposal with scope, timeline and what I need from your team.",
      "services.auditRecord": "I’ve audited and supervised 300+ reports across my career and helped teams identify and fix performance issues.",
      "services.engineeringRecord": "Data ingestion reduced from 3 hours to 1 hour.",
      "services.supportRecord": "I move BI changes to production with version control and Dev/Test/Prod deployment.",
      "services.aiRecord": "The pipelines, migrations and BI leadership on this site are production work I delivered. AI extends that engineering and financial foundation.",
      "services.start": "Everything starts with a free 30-minute call. Then I send a proposal with scope and timeline.",
      "services.for": "Who it's for",
      "services.timeline": "Typical timeline",
      "services.starts": "How it starts",
      "services.needs": "What I need from you",
      "services.auditFor": "finance, operations or IT teams whose reports disagree, refresh late or use too much capacity.",
      "services.auditTimeline": "2-4 weeks.",
      "services.auditStarts": "a 30-minute discovery call and read-only access to reports and sources.",
      "services.auditNeeds": "one key report or disputed figure, read access, and a contact who knows the process.",
      "services.fabricFor": "teams that close on hand-merged files, or that need to move their warehouse to Fabric without interrupting reports.",
      "services.fabricTimeline": "4-12 weeks depending on the number of loads and sources, delivered in stages.",
      "services.fabricStarts": "a discovery call and a review of the source and load inventory, which sets the scope.",
      "services.fabricNeeds": "environment access (dev first), a list of critical sources and reports, and a finance contact to reconcile totals.",
      "services.supportFor": "teams whose platform is already in production but who lack internal capacity for failures, changes and pending automations.",
      "services.supportTimeline": "renewable monthly engagement; suggested first 3-month cycle.",
      "services.supportStarts": "a discovery call and a first-week platform review to build the initial backlog.",
      "services.supportNeeds": "access to the workspace and Azure DevOps or equivalent, a person who sets priorities each month, and a channel for failure alerts.",
      "services.aiFor": "teams that already run Fabric or Power BI and want AI implemented as part of that platform, with governance and a delivery they can maintain.",
      "services.aiTimeline": "4-8 weeks, depending on sources, models and the automation scope, delivered in stages.",
      "services.aiStarts": "a 30-minute discovery call and a review of the current platform, access model and the processes you want to automate.",
      "services.aiNeeds": "environment access (dev first), a list of critical sources and reports, and a contact who can confirm business rules and permissions.",
      "services.details": "View details",
      "services.examples": "Related cases",
      "services.close": "Close service details",
      "cv.download": "Download CV",
      "gallery.eyebrow": "Portfolio",
      "gallery.title": "Explore projects by topic",
      "gallery.body": "Explore a selection of business cases, community reports and independent work. Open the full ecosystem to filter by topic or collection.",
      "gallery.craft": "Competitions and explorations ↓",
      "gallery.all": "All topics",
      "gallery.strategy": "Strategy",
      "gallery.hr": "Human resources",
      "gallery.finance": "Finance",
      "gallery.commercial": "Commercial",
      "gallery.operations": "Operations & customer experience",
      "gallery.logistics": "Logistics",
      "gallery.service": "Service desk",
      "gallery.count": "projects",
      "gallery.single": "project",
      "project.single": "public project",
      "gallery.filter": "Filter by business area",
      "gallery.more": "See more",
      "gallery.moreCue": "{n} reports to explore",
      "gallery.moreCueSingle": "{n} report to explore",
      "gallery.less": "Show selected projects",
      "gallery.dialogEyebrow": "Report ecosystem",
      "gallery.dialogTitle": "All reports",
      "gallery.dialogBody": "Filter by topic or collection. The list grows with the portfolio.",
      "gallery.close": "Close gallery",
      "gallery.preview": "View screenshot ↗",
      "gallery.soon": "Demo coming soon",
      "gallery.source": "Portfolio case using fictional data from the Pillow & Key challenge.",
      "practice.label": "Field notes · Semantic models",
      "practice.title": "One definition of margin across the business",
      "practice.body": "At several companies I saw analysts load the same sales into separate models. When a rule changed, each team updated its own copy. Two reports could give management different margins for the same month.",
      "practice.detail": "How I keep the numbers comparable",
      "practice.example": "Group Performance and Finance & Cost both show a 32.2% group margin for 2025. Filter to Pebble & Pine and the same definition returns 28.2%. I divide total operating profit by total revenue for the selected hotels and aggregate distribution costs by hotel and month before adding them.",
      "practice.takeaway": "In an audit, I start by locating copies of the sales table, comparing their rules and agreeing with Finance on who owns the shared definition. That gives each correction a clear home and lets the team validate it across the reports that use it.",
      "practice.origin": "See the original ATL 2027 case ↗",
      "case.inquire": "Discuss a similar challenge",
      "contact.contextGreeting": "Hi Richard,",
      "contact.contextPrompt": "Current process and data sources:\nWhat we want to improve:\nTarget timeline:",
      "contact.related": "I’d like to discuss a similar approach for my team.",
      "gallery.topic": "Topic",
      "gallery.collection": "Collection",
      "gallery.allCollections": "All collections",
      "gallery.business": "Business cases",
      "gallery.community": "Microsoft Community",
      "gallery.labs": "Labs",
      "gallery.story": "Data storytelling",
      "gallery.sports": "Sports",
      "gallery.environment": "Cities & environment",
      "gallery.engineering": "Data engineering",
      "gallery.empty": "No projects match those tags.",
      "gallery.reset": "Clear filters",
      skip: "Skip to content",
      "nav.services": "Services",
      "nav.impact": "Impact",
      "nav.work": "Case studies & projects",
      "nav.about": "Profile",
      "nav.contact": "Let’s talk",
      menu: "Open menu",
      "hero.eyebrow": "FINANCE, DATA & BUSINESS INTELLIGENCE",
      "hero.title": "Less manual work.\nMore room\nto make decisions.",
      "hero.body":
        "I bring five years of experience across finance, data engineering and business intelligence. As a BI and Data Development leader, I help finance and operations teams trust their numbers. I migrate data warehouses, automate pipelines and implement AI inside Fabric and Power BI on that same production foundation.",
      "hero.primary": "Let’s discuss your project",
      "hero.secondary": "Explore my work",
      "hero.signature": "Richard Ampié · Finance, engineering & BI leadership",
      "hero.visual.label": "FROM DATA TO OPERATIONS",
      "hero.visual.title": "From fragmented data\nto better decisions.",
      "hero.visual.source": "Business sources",
      "hero.visual.model": "A trusted foundation",
      "hero.visual.auto": "Automation + AI",
      "hero.visual.decision": "Informed decisions",
      "hero.visual.footer": "Technical design with a business perspective.",
      "trust.label": "TECHNOLOGY IN SERVICE OF OPERATIONS",
      "impact.tag": "EXPERIENCE THAT DELIVERS RESULTS",
      "impact.title": "Improvement shows up\nin the operation.",
      "impact.body":
        "Experience across finance, data engineering and BI leadership. Selected outcomes from my professional career.",
      "impact.metric1": "reports developed",
      "impact.metric1sub": "300+ reports audited and supervised.",
      "impact.metric2": "in data ingestion time",
      "impact.metric2sub": "From 3 hours to 1 hour.",
      "impact.metric3": "less Fabric compute / capacity usage",
      "impact.metric3sub": "Workload and query optimization.",
      "impact.metric4": "in the BI release cycle",
      "impact.metric4sub": "Version control and governed deployment.",
      "impact.note":
        "Development and audit counts span my career. The changes in time and capacity come from individual projects.",
      "services.tag": "HOW I CAN HELP",
      "services.title": "What does your data platform need today?",
      "services.body":
        "We start with the decision your team needs to make and agree on how to measure the improvement. The work stays in Power BI and Microsoft Fabric.",
      "services.deliver": "What you receive",
      "services.cta": "Discuss this service",
      "method.tag": "HOW I WORK",
      "method.title": "AI accelerates execution.\nJudgment guides the outcome.",
      "method.body":
        "I implement AI inside the Fabric and Power BI platform, from pipelines and the semantic model through report development. MCP and governed automation speed execution. I retain ownership of architecture, business logic and delivery review.",
      "method.before": "Before",
      "method.after": "In my current workflow",
      "method.days": "Days",
      "method.halfday": "~½ day",
      "method.beforebody": "of manual report development",
      "method.afterbody":
        "to execute and publish reports with defined requirements",
      "method.note":
        "Personal experience with reports supported by a defined BRD and business rules. Timing depends on scope, data readiness and required validation.",
      "method.step1": "Understand",
      "method.step1body":
        "Objective, BRD, business rules and acceptance criteria.",
      "method.step2": "Structure",
      "method.step2body":
        "Data, semantic model and reusable development guides.",
      "method.step3": "Build",
      "method.step3body": "AI agents execute governed platform tasks under my technical direction.",
      "method.step4": "Validate and deliver",
      "method.step4body":
        "Review of logic, visuals, publication and documentation.",
      "work.tag": "SELECTED WORK",
      "work.title": "Rigor in the data.\nPurpose in every visual.",
      "work.body":
        "Public reports built to explore, explain and push Power BI further. The same attention to detail I bring to a business solution.",
      "work.recognition": "MICROSOFT RECOGNITION",
      "work.recognitiontitle": "Among the Judges’ Favorites.",
      "work.recognitionbody":
        "Microsoft included me among the Judges’ Favorites in round 1 of the 2026 Power BI Dataviz World Champs, highlighting intuitive interactions, card-driven navigation and data exploration.",
      "work.source": "Read the Microsoft recognition ↗",
      "work.passion":
        "Power BI is also a personal pursuit: I enter competitions, experiment and build because I enjoy getting better at it.",
      "filter.all": "All projects",
      "filter.champs": "World Champs",
      "filter.explore": "Exploration",
      "project.open": "Explore report ↗",
      "project.details": "About the project",
      "project.community": "View on Microsoft Community ↗",
      "project.challenge": "The question",
      "project.approach": "The approach",
      "project.value": "What it demonstrates",
      "project.close": "Close project",
      "project.count": "public projects",
      "about.tag": "THE CONSULTANT BEHIND THE WORK",
      "about.title": "Richard Ampié",
      "about.lead":
        "BI leadership. Engineering mindset. Financial perspective.",
      "about.body":
        "My career brings together five years of experience in accounting and finance, data engineering and business intelligence. That combination helps me understand the business behind the numbers, frame the right questions and translate financial and operational needs into clear technical priorities.",
      "about.body2":
        "Today I lead business intelligence and data development, connecting business priorities with architecture, team execution and delivery. My experience includes leading Tableau-to-Power BI migrations across companies, building Microsoft Fabric platforms and establishing development, automation and delivery processes that teams can maintain.",
      "about.owner":
        "You work directly with me. I design and build the solution myself, with no intermediaries or junior handoffs, through implementation, documentation and knowledge transfer.",
      "about.experience": "Professional experience",
      "about.nowDates": "April 2025 – present",
      "about.nowRole": "Business Intelligence & Data Development Supervisor",
      "about.nowScope": "I joined as SQL & BI Developer Lead. Today I lead the team that works with finance, sales and operations to give all three companies in the group a common set of KPI definitions.",
      "about.previousDates": "June 2021 – March 2025",
      "about.previousRole": "E. Chamorro-Monisa Group",
      "about.previousScope": "I started in accounting and financial analysis at E. Chamorro Industrial. As a senior data analyst, I also provided internal consulting and support to Droguería Rocha, Farmacity, WAPI Industrial and Molinos de Nicaragua (MONISA).",
      "about.previousDelivery": "I led the Tableau-to-Power BI migration and the implementation of Microsoft Fabric across all five companies. Together we migrated about 50 reports serving 60 users.",
      "about.location": "Nicaragua · Remote collaboration · Español / English",
      "about.education": "Bachelor's degree in Public Accounting and Finance, UNMRMA, 2025",
      "cert.tag": "TRAINING & CREDENTIALS",
      "cert.title": "Knowledge I keep\nputting to the test.",
      "cert.summary": "4 Microsoft certifications earned · 2 in preparation",
      "cert.earned": "Earned",
      "cert.progress": "In progress",
      "cert.verify": "View credential ↗",
      "cert.syllabus": "View exam details ↗",
      "cert.dp700": "Build and monitor pipelines that bring data from different systems into Fabric and prepare it for analysis.",
      "cert.dp600": "Use SQL to prepare data in Fabric and build shared models so Power BI reports calculate sales and margins consistently.",
      "cert.pl300": "Turn a business question into an interactive report by cleaning data, defining metrics and choosing visuals that explain the result.",
      "cert.ai900": "Covers machine learning, generative AI and responsible use on Azure. I apply those principles when implementing AI inside Fabric and Power BI, with review before anything reaches production.",
      "cert.dp800": "Design databases for AI applications, including searches that find records by meaning even when the wording differs.",
      "cert.dp300": "Keep databases available, tune slow queries and restore data from backups when a service fails.",
      "cert.additionalTitle": "Certifications from other platforms",
      "cert.additionalBody": "I also hold certifications in web development, advanced Excel, Power Query, Power BI, Power Pivot, SQL, MySQL, Python, Git and GitHub.",
      "contact.tag": "NEXT STEP",
      "contact.title": "Your team has\nbetter things to do\nthan repeat tasks.",
      "contact.body":
        "Tell me which process consumes time, which report has slowed down or what you want to automate. We can start by defining the problem and the scope of a first engagement.",
      "contact.mail": "Email me ↗",
      "contact.whatsapp": "Talk on WhatsApp ↗",
      "contact.brief": "Start the conversation",
      "contact.briefbody":
        "Edit the subject and tell me what you would like to improve. Here is a starting point.",
      "contact.prompt":
        "Hi Richard, I would like to improve this process:\n\nObjective:\nCurrent tools and data sources:\nMain difficulty:\nExpected outcome:\nApproximate timeline:",
      "contact.direct": "Get in touch to define the scope of your project.",
      "footer.line": "Independent consulting in data, BI and applied AI.",
      "footer.top": "Back to top ↑",
      "meta.title": "Portfolio | Richard Ampié",
      "meta.description":
        "Business intelligence, data engineering and automation consulting. Richard Ampié combines five years of experience, financial insight and BI leadership.",
      "nav.engineering": "Engineering",
      "theme.light": "Switch to light mode",
      "theme.dark": "Switch to dark mode",
      "engineering.tag": "ENGINEERING & AUTOMATION",
      "engineering.title": "From source systems to business reports",
      "engineering.body":
        "These cases show how I migrated workloads from SSIS to Fabric, automated ingestion and shortened the wait between a transaction and the report that uses it. Open a case to see the approach and outcome.",
      "engineering.all": "All",
      "engineering.corporate": "Professional experience",
      "engineering.labs": "Labs",
      "engineering.details": "View approach and outcome",
      "engineering.problem": "The problem",
      "engineering.approach": "The solution",
      "engineering.result": "Outcome / scope",
      "engineering.code": "Explore code on GitHub ↗",
      "engineering.note":
        "Professional experience and personal labs, presented with their technical context.",
      "hero.visual.connect": "Connect",
      "hero.visual.modelstep": "Model",
      "hero.visual.automate": "Automate",
      "hero.visual.decide": "Decide",
      "hero.visual.alt":
        "Illustration of data sources forming a structured platform and feeding an analytics panel.",
      "engineering.visual.title": "The foundation behind\nevery report.",
      "engineering.visual.caption":
        "Connected sources, reliable models and a delivery process you can maintain.",
      "engineering.visual.link": "Explore the Formula 1 build",
      "engineering.visual.alt":
        "Architectural illustration of three connected layers in a data platform.",
      "contact.subject": "Subject",
      "contact.subjectDefault": "Data & automation project inquiry",
      "contact.message": "Message",
      "contact.openDraft": "Open email draft ↗",
      "contact.draftHint":
        "Your email application will open with this draft for you to review and send.",
    },
  },
  platformReview: {
    id: "platform-access-review",
    title: ["Revisión de plataforma y permisos", "Data platform and access review"],
    inquiry: [
      "Quisiera revisar nuestra plataforma de datos y definir qué filas, campos y reportes debe consultar cada equipo. Necesitamos validar los permisos con usuarios de prueba.",
      "I’d like to review our data platform and define which rows, fields and reports each team should be able to access. We need to validate permissions with test users.",
    ],
  },
  services: [
    {
      "id": "bi-diagnostic",
      "n": "01",
      "title": [
        "Auditoría de Reportes y Datos",
        "BI & Reporting Health Check"
      ],
      "intro": [
        "Si dos reportes dan cifras distintas o una actualización llega tarde, sigo un número desde el reporte hasta el origen para encontrar la causa.",
        "If two reports disagree or a refresh arrives late, I trace one number from the report to its source to find the cause."
      ],
      "items": [
        [
          "Inventario de las fuentes, pipelines y modelos que alimentan el proceso.",
          "A map of the sources, pipelines and models behind the process."
        ],
        [
          "Medición de tiempos, consumo de Fabric y diferencias con la fuente.",
          "A baseline for load times, Fabric usage and discrepancies against source totals."
        ],
        [
          "Correcciones priorizadas y una prueba acordada para verificar cada mejora.",
          "Prioritized fixes with an agreed test for each improvement."
        ]
      ],
      "tech": "Microsoft Fabric · SQL · DAX · Power BI",
      "inquiry": [
        "Quiero identificar por qué los datos llegan tarde o las cifras de mis reportes difieren.",
        "I’d like to understand why our data arrives late or why our reports disagree."
      ],
      "proof": [
        {
          "id": "fabric-capacity",
          "label": [
            "Caso profesional · Optimización de capacidad Fabric",
            "Professional case · Tuning Fabric capacity"
          ]
        }
      ],
      "headline": [
        "Auditoría de Reportes y Datos",
        "BI & Reporting Health Check"
      ],
      "summary": [
        "Rastreo cifras que no coinciden y actualizaciones que llegan tarde. Recibís las causas, las correcciones prioritarias y una forma de comprobar cada mejora.",
        "I trace conflicting figures and late refreshes back to their source. You get the root causes, a prioritized fix list and a way to test each improvement."
      ]
    },
    {
      "id": "fabric-data-engineering",
      "n": "02",
      "title": [
        "Base de datos confiable en Microsoft Fabric y Power BI",
        "Reliable Data Foundation on Microsoft Fabric & Power BI"
      ],
      "intro": [
        "Si el cierre depende de archivos que alguien consolida a mano, automatizo ese flujo. Si además necesitás migrar el DWH a Fabric, traslado las cargas por etapas y concilio los totales con Finanzas antes de cambiar la fuente de los reportes.",
        "If the close depends on someone combining files by hand, I can automate that workflow. When the warehouse also needs to move to Fabric, I migrate loads in stages and reconcile totals with finance before switching the reports to the new source."
      ],
      "items": [
        [
          "Plan de migración del almacén de datos (DWH), con dependencias, orden de transición y criterios de aceptación.",
          "A data warehouse migration plan with dependencies, cutover sequence and acceptance criteria."
        ],
        [
          "Pipelines de ingesta incremental con controles de calidad, registro de fallos e instrucciones de recuperación.",
          "Incremental ingestion pipelines with data quality checks, failure logs and recovery instructions."
        ],
        [
          "Tablas conciliadas y un modelo semántico compartido para automatizar reportes o migrarlos de Tableau y Excel a Power BI.",
          "Reconciled tables and a shared semantic model for automating reports or migrating them from Tableau and Excel to Power BI."
        ]
      ],
      "tech": "SSIS · SQL Server · Microsoft Fabric · PySpark · Power BI",
      "inquiry": [
        "Quiero revisar cómo migrar nuestro DWH o automatizar un pipeline sin interrumpir los reportes que ya usa el equipo.",
        "I’d like to discuss migrating our warehouse or automating a pipeline while keeping the reports our team relies on available."
      ],
      "proof": [
        {
          "id": "dwh-migration",
          "label": [
            "Migración con SSIS y Fabric · Ingesta de 3 h a 1 h",
            "SSIS to Fabric migration · Ingestion from 3 hours to 1"
          ]
        },
        {
          "id": "f1-medallion",
          "label": [
            "Laboratorio público · Pipeline de Fórmula 1 en Fabric",
            "Public lab · Formula 1 pipeline in Fabric"
          ]
        },
        {
          "id": "finance-automation",
          "label": [
            "Reportería automatizada · Menos trabajo manual",
            "Automated reporting · Less manual work"
          ]
        }
      ],
      "headline": [
        "Base de datos confiable en Microsoft Fabric y Power BI",
        "Reliable Data Foundation on Microsoft Fabric & Power BI"
      ],
      "summary": [
        "Migro tu almacén de datos (DWH) y automatizo cargas con pipelines incrementales. Antes del cambio, concilio las cifras con tu equipo para que los reportes sigan siendo confiables.",
        "I migrate your data warehouse and automate loads with incremental pipelines. Before cutover, I reconcile the figures with your team so you can keep relying on your reports."
      ]
    },
    {
      "id": "automation-ai",
      "n": "04",
      "title": [
        "Integraciones opcionales de IA y automatización empresarial",
        "Optional Enterprise AI & Automation Integrations"
      ],
      "intro": [
        "Si tu equipo quiere IA en la plataforma analítica, la implemento donde ya viven los datos. Conecto Fabric y Power BI mediante MCP, automatizo el recorrido desde el ETL hasta el reporte publicado y mantengo la arquitectura, las reglas de negocio y la revisión bajo mi dirección. Es ingeniería de producción amplificada por IA.",
        "If your team wants AI in the analytics platform, I implement it where the data already lives. I connect Fabric and Power BI through MCP, automate the path from ETL to the published report, and keep architecture, business rules and review under my direction. This is production engineering amplified by AI."
      ],
      "items": [
        [
          "Un alcance de implementación que coloca la IA dentro de tu entorno de Fabric y Power BI, con acceso, linaje y revisión definidos antes de publicar.",
          "A scoped implementation that places AI inside your Fabric and Power BI estate, with access, lineage and review defined before publication."
        ],
        [
          "Conexiones MCP para que agentes autorizados trabajen con modelos semánticos y fuentes gobernadas, con los mismos permisos que ya usa el negocio.",
          "MCP connections so authorized agents can work with semantic models and governed sources, under the permissions the business already uses."
        ],
        [
          "Automatización de punta a punta, desde la ingesta y los pipelines hasta el modelado semántico y el desarrollo de reportes, con pruebas, documentación y una entrega que tu equipo pueda operar.",
          "End-to-end automation from ingestion and pipelines through semantic modeling and report development, with tests, documentation and a handover your team can operate."
        ]
      ],
      "tech": "Microsoft Fabric · Power BI · MCP · Python · Azure DevOps",
      "inquiry": [
        "Quiero conversar sobre implementar IA y automatización de punta a punta en nuestra plataforma de Fabric y Power BI.",
        "I’d like to discuss implementing AI and end-to-end automation in our Fabric and Power BI platform."
      ],
      "proof": [
        {
          "id": "finance-automation",
          "label": [
            "Reportería automatizada · Menos trabajo manual",
            "Automated reporting · Less manual work"
          ]
        },
        {
          "id": "dwh-migration",
          "label": [
            "Migración con SSIS y Fabric · Ingesta de 3 h a 1 h",
            "SSIS to Fabric migration · Ingestion from 3 hours to 1"
          ]
        },
        {
          "id": "bi-governance",
          "label": [
            "Caso profesional · Cómo pasaban los cambios de desarrollo a producción",
            "Professional case · How changes moved from development to production"
          ]
        }
      ],
      "headline": [
        "Integraciones de IA y automatización empresarial",
        "Enterprise AI & Automation Integrations"
      ],
      "summary": [
        "Cuando la organización lo requiere, implemento IA dentro de Microsoft Fabric y Power BI como parte de una plataforma gobernada: MCP, pipelines, modelos semánticos y reportes.",
        "When the organization requires it, I implement AI inside Microsoft Fabric and Power BI as part of a governed platform: MCP, pipelines, semantic models and reports."
      ]
    },
    {
      "id": "monthly-data-support",
      "n": "03",
      "title": [
        "Soporte continuo de BI y gobierno",
        "Ongoing BI Support & Governance"
      ],
      "intro": [
        "Cuando la plataforma ya está en producción, trabajo con tu equipo sobre las cargas que fallan, los cambios que esperan despliegue y los procesos que siguen siendo manuales.",
        "Once the platform is in production, I work with your team on failing loads, changes awaiting release and processes that still need manual intervention."
      ],
      "items": [
        [
          "Una cartera de mejoras priorizada con el equipo y un alcance acordado para cada mes.",
          "A prioritized backlog and a scope agreed with your team each month."
        ],
        [
          "Revisión de ejecuciones, calidad de datos y consumo de capacidad para decidir qué ajustar.",
          "A review of pipeline runs, data quality and capacity usage to decide what to tune."
        ],
        [
          "Cambios probados, automatizaciones documentadas y una entrega que el equipo pueda operar.",
          "Tested releases, documented automations and a handover your team can operate."
        ]
      ],
      "tech": "Microsoft Fabric · Azure DevOps · Python · Power Automate",
      "inquiry": [
        "Me interesa acordar un plan mensual para mantener nuestros pipelines y modelos, y priorizar mejoras con mi equipo.",
        "I’d like to discuss monthly support for our pipelines and models and agree on improvement priorities with my team."
      ],
      "proof": [
        {
          "id": "bi-governance",
          "label": [
            "Caso profesional · Cómo pasaban los cambios de desarrollo a producción",
            "Professional case · How changes moved from development to production"
          ]
        }
      ],
      "headline": [
        "Soporte continuo de BI y gobierno",
        "Ongoing BI Support & Governance"
      ],
      "summary": [
        "Trabajo mes a mes con tu equipo para resolver fallas y mejorar la plataforma. Acordamos prioridades y entrego cambios probados, con documentación para operarlos.",
        "I work with your team each month to resolve issues and improve the platform. We agree on priorities, and you receive tested changes with operating notes."
      ]
    }
  ],
  projects: [
    {
      id: "group-performance",
      topics: ["strategy", "finance"],
      inquiry: ["Quiero que dirección y Finanzas usen la misma definición de margen para comparar unidades de negocio.", "I’d like finance and leadership to use the same definition of margin when comparing business units."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Desempeño del grupo",
        "Group Performance"
      ],
      tag: [
        "Directorio · Pillow & Key",
        "Board of directors · Pillow & Key"
      ],
      desc: [
        "Pebble & Pine aporta el 28 % de los ingresos y el 25 % de la utilidad. ¿Qué marca necesita atención?",
        "Pebble & Pine earns 28% of revenue and 25% of profit. Which brand needs the board’s attention?"
      ],
      question: [
        "¿Qué marcas sostienen la rentabilidad del grupo y cuáles requieren una revisión?",
        "Which brands sustain group profitability, and where should the board intervene?"
      ],
      approach: [
        "Comparé cuatro marcas por margen y participación en ingresos y utilidad. Consolidé los costos de distribución por hotel y mes antes de sumarlos. El margen de cada selección divide la utilidad total entre los ingresos totales.",
        "I compared four brands by margin and by their shares of revenue and profit. I aggregated distribution costs by hotel and month before adding them. Each margin divides total profit by total revenue for the selected hotels."
      ],
      value: [
        "En 2025, el grupo facturó USD 3.830 millones con un margen operativo del 32,2 %. Pebble & Pine alcanzó el 28,2 %, frente al 34,7 % de P&K Select. La comparación histórica empieza en 2022 para separar la recuperación de 2021.",
        "In 2025 the group earned $3.83B in revenue at a 32.2% operating margin. Pebble & Pine reached 28.2%, compared with 34.7% for P&K Select. Growth comparisons start in 2022 to account for the 2021 recovery."
      ],
      img: "assets/group-performance.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZjlhMmFhOWQtOGFmOC00MTdjLTg3ZjctNzNjZWMwZGQ2YTU5IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "pebble-pine",
      collection: "pillow-key",
      topics: ["finance", "strategy"],
      title: [
        "Pebble & Pine · Estrategia de inversión",
        "Pebble & Pine · Investment strategy",
      ],
      img: "assets/project-pebble-pine.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiOWRkMDY5MWYtYWQwNS00Mjk4LThjYzQtNDRiOWVjOGZmNjJlIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/pebble--pine---strengthen-what-we-already-have/5429507",
      category: "champs",
      tag: [
        "WORLD CHAMPS ATL 2027 · RONDA 1",
        "WORLD CHAMPS ATL 2027 · ROUND 1",
      ],
      desc: [
        "Un estado de resultados y tres escenarios de inversión ayudan a decidir cómo asignar capital entre 45 resorts.",
        "A profit and loss statement and three investment scenarios help the board allocate capital across 45 resorts.",
      ],
      question: [
        "¿Cómo priorizar un presupuesto de USD 145 M cuando hay más ideas que capital disponible?",
        "How should a board prioritize a USD 145 M budget when there are more ideas than available capital?",
      ],
      approach: [
        "El estado de resultados muestra la evolución de ingresos, gastos y utilidad. Uso cinco años de desempeño para evaluar ocho iniciativas de inversión por USD 133,7 M. El diagnóstico identifica presión sobre el margen, estacionalidad, habitaciones antiguas y restricciones de capacidad; la propuesta compara escenarios bajo, esperado y alto, y explica qué no se financia.",
        "The profit and loss statement tracks revenue, expenses and profit. I use five years of financial performance to assess eight investment initiatives totaling USD 133.7M. The diagnosis identifies margin pressure, seasonality, aging rooms and capacity constraints; the proposal compares Low, Expected and High scenarios and explains what is not funded.",
      ],
      value: [
        "Una narrativa para dirección que conecta evidencia, asignación de capital y riesgos. Expone los límites del caso: el plan frena la caída del margen, pero no la revierte, y recupera el 48 % del capital para 2032. Proyecto de concurso, no una implementación de cliente.",
        "A board-level narrative connecting evidence, capital allocation and risk. It makes the limitations explicit: the plan slows the margin decline but does not reverse it, and recovers 48% of capital by 2032. A competition project, not a client implementation.",
      ],
    },
    {
      id: "commercial-revenue",
      topics: ["commercial"],
      inquiry: ["Quiero separar el efecto del precio y el volumen para entender de dónde viene el crecimiento de ingresos.", "I’d like to separate price and volume effects to understand what drives revenue growth."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Desempeño comercial e ingresos",
        "Commercial & Revenue"
      ],
      tag: [
        "Gestión de ingresos · Pillow & Key",
        "Revenue management · Pillow & Key"
      ],
      desc: [
        "El ingreso por habitación disponible llegó a USD 183. ¿Cuánto crecimiento provino de la tarifa y cuánto de la ocupación?",
        "Revenue per available room reached $183. How much growth came from pricing and how much from occupancy?"
      ],
      question: [
        "¿Qué combinación de tarifas, ocupación y canales mejora el ingreso por noche?",
        "Which mix of pricing, occupancy and distribution channels improves revenue per night?"
      ],
      approach: [
        "Separé el crecimiento del ingreso por habitación disponible en efectos de tarifa y ocupación que suman el cambio total. Estimé el costo del cambio de canal por marca para captar diferencias que el promedio oculta.",
        "I split growth in revenue per available room into rate and occupancy effects that reconcile to the total change. I estimated channel shifts by brand because the group average hides opposing movements."
      ],
      value: [
        "La tarifa explica el 24 % del crecimiento del RevPAR. El canal web deja USD 280 netos por noche, frente a USD 204 en agencias en línea. La comparación ayuda a priorizar dónde revisar la distribución.",
        "Rate accounts for 24% of RevPAR growth. The website nets $280 per room night versus $204 through online agencies, giving revenue managers a basis for reviewing their channel mix."
      ],
      img: "assets/commercial-revenue.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiYzM4YWM4NWUtNmY2ZC00MjEyLWIxOWMtOTBkOWEyZWVkMDdiIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "movies",
      topics: ["story"],
      title: "What Makes a Movie Successful?",
      img: "assets/project-movies.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZWEzM2E0NDEtZGY5NC00YzdmLWE2MWEtMWFlNGI3OWVhZDNlIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS BCN 2026 · RONDA 3",
        "WORLD CHAMPS BCN 2026 · ROUND 3",
      ],
      desc: [
        "Una historia en tres actos sobre lo que el dinero compra en el cine: audiencia, retorno y valoración.",
        "A three-act story about what money buys in film: audience, return and ratings.",
      ],
      question: [
        "¿Un mayor presupuesto compra una película más exitosa?",
        "Does a bigger budget buy a more successful movie?",
      ],
      approach: [
        "Tres definiciones de éxito, comparadas dentro del año de estreno de cada película. El recorrido explora presupuesto, secuelas, género y calendario; reúne 7,160 películas con cifras verificadas y encuentra 100 que alcanzan las tres coronas.",
        "Three definitions of success, compared within each film’s release year. The story explores budgets, sequels, genres and release calendars; it brings together 7,160 films with verified figures and identifies 100 that achieve all three crowns.",
      ],
      value: [
        "Definición de métricas, comparaciones con contexto y una experiencia narrativa que conecta la perspectiva del público con la del negocio.",
        "Metric definition, contextual comparisons and a narrative experience connecting audience and business perspectives.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/richard-ampie---world-champs-bcn-26---round-3/5355053",
    },
    {
      id: "guest-experience",
      topics: ["operations"],
      inquiry: ["Quiero identificar qué sedes necesitan atención a partir de las quejas y la satisfacción de los clientes.", "I’d like to use complaints and customer satisfaction to decide which locations need attention."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Experiencia del huésped",
        "Guest Experience"
      ],
      tag: [
        "Operaciones hoteleras · Pillow & Key",
        "Hotel operations · Pillow & Key"
      ],
      desc: [
        "Cuatro años de caída del NPS. ¿Qué hoteles y qué quejas merecen atención primero?",
        "Guest NPS has fallen four years in a row. Which hotels and complaints warrant attention first?"
      ],
      question: [
        "¿Dónde debería intervenir el equipo de operaciones para mejorar la experiencia del huésped?",
        "Where should the operations team investigate declining guest satisfaction?"
      ],
      approach: [
        "Comparé el NPS por marca y la frecuencia de quejas por cada 1.000 noches ocupadas. Así, un hotel grande y uno pequeño se pueden evaluar en condiciones comparables.",
        "I compared guest NPS across brands and complaints per 1,000 occupied room nights so that small and large hotels could be assessed on the same basis."
      ],
      value: [
        "El NPS del grupo bajó de 23,3 a 17,8. El estado de las habitaciones concentró más quejas y registró el mayor aumento desde 2021. La regla de seguimiento identifica 48 hoteles para revisión.",
        "Group NPS fell from 23.3 to 17.8. Room condition drew the most complaints and the largest increase since 2021. The watch rule identifies 48 hotels for review."
      ],
      img: "assets/guest-experience.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZTgwNjcwZTctYTkxOC00NDA2LTg0ZDItY2UzOWZiYTAxM2ZiIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "f1",
      topics: ["sports", "engineering"],
      title: ["F1 Analytics", "F1 Analytics"],
      img: "assets/Portfolio_PbiDemo_F1.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiYzY1Y2Y1YWQtNDM5NC00Y2RhLWFjZmItNmQ0NTQ0MDhkMWYxIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: ["LABORATORIO · ANALÍTICA DEPORTIVA", "LAB · SPORTS ANALYTICS"],
      desc: [
        "Un proyecto independiente de analítica de Fórmula 1 y exploración de resultados.",
        "An independent Formula 1 analytics project exploring race results.",
      ],
      question: [
        "¿Cómo explorar resultados y evolución del rendimiento en Fórmula 1?",
        "How can Formula 1 results and performance trends be explored?",
      ],
      approach: [
        "Un proyecto independiente de analítica de Fórmula 1 y exploración de resultados.",
        "An independent Formula 1 analytics project exploring race results.",
      ],
      value: [
        "Modelado, interacción y diseño de reportes en Power BI. Proyecto público de portafolio.",
        "Modeling, interaction and report design in Power BI. A public portfolio project.",
      ],
      category: "explore",
      community: null,
    },
    {
      id: "capital-allocation",
      topics: ["finance", "strategy"],
      inquiry: ["Quiero comparar proyectos de inversión y decidir cuáles financiar con un presupuesto limitado.", "I’d like to compare investment projects and decide which to fund within a fixed budget."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Asignación de capital",
        "Capital Allocation"
      ],
      tag: [
        "Comité de inversión · Pillow & Key",
        "Investment committee · Pillow & Key"
      ],
      desc: [
        "Con USD 550 millones para solicitudes por 924 millones, ¿qué proyectos conviene financiar juntos?",
        "With $550M available for $924M in requests, which projects should compete for a common budget?"
      ],
      question: [
        "¿Cuándo conviene compartir el presupuesto entre marcas y qué proyectos resisten un cambio de escenario?",
        "When does pooling capital across brands pay off, and which projects survive a change in assumptions?"
      ],
      approach: [
        "Comparé presupuestos separados y compartidos en tres escenarios. Calculé la asignación óptima y comprobé la selección con un segundo optimizador independiente.",
        "I compared separate and pooled budgets under three scenarios, solved for the optimal funding mix and checked the selection with an independent solver."
      ],
      value: [
        "En el escenario esperado, compartir el presupuesto añade USD 3,4 millones de utilidad anual a plena operación. De 40 proyectos, 22 reciben fondos en los tres escenarios. El cálculo precede la puesta en marcha y las interrupciones por obras.",
        "In the expected scenario, pooling adds $3.4M in annual profit at maturity. Of 40 projects, 22 receive funding in all three scenarios. The estimate precedes ramp-up and disruption during construction."
      ],
      img: "assets/capital-allocation.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiNTdjYmRlMGMtZWQ5YS00ZGUwLWE5YTgtNzMzN2VmNzYzZTk2IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "finance",
      topics: ["commercial", "finance"],
      title: [
        "PitchSide Pro · Análisis financiero",
        "PitchSide Pro · Financial analysis",
      ],
      img: "assets/Portfolio_PbiDemo_WC2026S2R1.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiYmJiM2EyZmMtNjI2ZC00MzJiLThjODktNGE2OGZmMWEwMWMyIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS BCN 2026 · RONDA 1",
        "WORLD CHAMPS BCN 2026 · ROUND 1",
      ],
      desc: [
        "Ingresos, margen, categorías y regiones en una experiencia de análisis del desempeño comercial.",
        "Revenue, margin, categories and regions in an experience exploring business performance.",
      ],
      question: [
        "¿Qué categorías, regiones y tendencias explican el desempeño comercial?",
        "Which categories, regions and trends explain business performance?",
      ],
      approach: [
        "Una vista ejecutiva de cinco años conecta ingresos, rentabilidad y origen del crecimiento con áreas de presión. El reporte incorpora un simulador de escenarios para 2026 y una vista operativa con granularidad temporal, métricas y detalle transaccional seleccionables.",
        "A five-year executive view connects revenue, profitability and growth sources with pressure points. The report includes a 2026 scenario simulator and an operational view with selectable time granularity, metrics and transaction detail.",
      ],
      value: [
        "Combinar una narrativa para dirección con un instrumento de análisis diario, prestando atención a la accesibilidad y la interacción.",
        "Combining a leadership narrative with a daily analytical tool, with attention to accessibility and interaction.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/week-1---world-champs-bcn-2026-richard-ampie/5241525",
    },
    {
      id: "brand-performance",
      topics: ["strategy", "operations"],
      inquiry: ["Quiero comparar el desempeño de una marca con el grupo antes de priorizar inversiones.", "I’d like to compare a brand’s performance with the group before prioritizing investments."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Pebble & Pine · Desempeño de marca",
        "Pebble & Pine Brand Performance"
      ],
      tag: [
        "Dirección de marca · Pebble & Pine",
        "Brand management · Pebble & Pine"
      ],
      desc: [
        "Una marca con menos margen que el grupo tiene USD 145 millones para invertir. ¿Qué supuestos sostienen el plan?",
        "A brand earning less margin than the group has $145M to invest. Which assumptions support the plan?"
      ],
      question: [
        "¿Qué inversiones merecen prioridad en los 45 resorts de Pebble & Pine?",
        "Which investments deserve priority across Pebble & Pine’s 45 resorts?"
      ],
      approach: [
        "Limité la demanda base a las habitaciones físicas de cada hotel e incorporé la puesta en marcha gradual y la pérdida de ingresos durante obras. Documenté la fuente, fórmula y límite de cada estimación para evitar duplicar impactos.",
        "I capped the baseline at each hotel’s physical room count and modeled project ramp-up and disruption during works. Each estimate documents its source, formula and limits, with checks against double counting."
      ],
      value: [
        "La marca opera con un margen del 28,2 % frente al 32,2 % del grupo. Su NPS cayó de 26,1 a 20,3 y la cartera solicita USD 245,3 millones. La dirección puede contrastar las inversiones con un presupuesto de USD 145 millones.",
        "The brand earns a 28.2% margin against the group’s 32.2%. NPS fell from 26.1 to 20.3, and the investment catalogue asks $245.3M. Brand leaders can weigh the proposals against a $145M budget."
      ],
      img: "assets/brand-performance.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiYzk1OWE4ZmItMTNjMy00NWMxLWJmNmMtMGI4YzgyYTk4NDk4IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "world1",
      topics: ["environment", "story"],
      title: [
        "Briarport · Calidad de vida urbana",
        "Briarport · Urban livability",
      ],
      img: "assets/Portfolio_PbiDemo_WC2026R1.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiOTU5MTc2ZmUtMjE3YS00ZWQ1LWFjYzktYWIyNGIwNjQ4ZTY2IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS ATL 2026 · RONDA 1",
        "WORLD CHAMPS ATL 2026 · ROUND 1",
      ],
      desc: [
        "Vivienda, transporte y sostenibilidad con navegación por tarjetas. Reconocido en Judges’ Favorites por Microsoft.",
        "Housing, transit and sustainability with card-driven navigation. Recognized among Microsoft’s Judges’ Favorites.",
      ],
      question: [
        "¿Cómo se conectan las condiciones de vivienda, movilidad y sostenibilidad de Briarport?",
        "How do housing, mobility and sustainability conditions connect in Briarport?",
      ],
      approach: [
        "Tres vistas conectan el panorama general, la comparación con ciudades pares y la evolución histórica. La selección de indicadores actualiza el contexto del análisis usando visuales nativos de Power BI.",
        "Three views connect the overview, peer-city comparison and historical performance. Selecting metrics updates the analytical context using native Power BI visuals.",
      ],
      value: [
        "Claridad de navegación y exploración de datos. Microsoft lo incluyó entre los Judges’ Favorites de la ronda 1.",
        "Clear navigation and data exploration. Microsoft included it among the round 1 Judges’ Favorites.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/week-1---world-champs-2026-richard-ampie/4921469",
    },
    {
      id: "finance-cost",
      topics: ["finance"],
      inquiry: ["Quiero revisar cómo calculamos el margen por unidad de negocio y qué costos explican las diferencias.", "I’d like to review how we calculate margin by business unit and which costs explain the differences."],
      category: "business",
      collection: "pillow-key",
      title: [
        "Finanzas y costos",
        "Finance & Cost"
      ],
      tag: [
        "Planeación financiera · Pillow & Key",
        "FP&A · Pillow & Key"
      ],
      desc: [
        "49 de 165 hoteles están por debajo del margen del grupo. ¿Dónde profundizar durante la revisión financiera?",
        "49 of 165 hotels fall below the group margin. Where should FP&A focus its review?"
      ],
      question: [
        "¿Qué costos explican la utilidad actual y qué riesgo aparece al proyectar el margen?",
        "Which costs explain current profit, and what margin risk emerges in the outlook?"
      ],
      approach: [
        "Una cascada reconcilia ingresos, costos y utilidad del ejercicio. Contrasté el escenario de continuidad con un cálculo previo de una marca y mostré los años proyectados por separado.",
        "A waterfall reconciles revenue, costs and operating profit for the selected year. I cross-checked the baseline scenario against an earlier brand model and distinguished projected years from historical results."
      ],
      value: [
        "El margen observado en 2025 es del 32,2 %. Bajo los supuestos de continuidad, baja al 29,0 % en 2032. La brecha anual de USD 44 millones frente al margen del grupo sirve para seleccionar hoteles que conviene investigar.",
        "The observed 2025 margin is 32.2%. Under the baseline assumptions it reaches 29.0% in 2032. The $44M annual gap to group margin helps FP&A select hotels for investigation."
      ],
      img: "assets/finance-cost.webp",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiM2E3NGMyOWQtZGUxNS00NGExLThhY2ItY2NiODI1NzgxOTNlIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      id: "lego",
      topics: ["story"],
      title: ["Museo interactivo LEGO", "Interactive LEGO museum"],
      img: "assets/Portfolio_PbiDemo_WC2026S2R2.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiYmMxY2Y0NDAtZDhkNy00Y2Y1LWIyOGItOTU1MjY3NGVjMWJlIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS BCN 2026 · RONDA 2",
        "WORLD CHAMPS BCN 2026 · ROUND 2",
      ],
      desc: [
        "Una experiencia de exploración histórica de sets, colecciones y lanzamientos.",
        "An experience exploring the history of sets, collections and releases.",
      ],
      question: [
        "¿Cómo evolucionan los sets y las colecciones LEGO a través del tiempo?",
        "How do LEGO sets and collections evolve over time?",
      ],
      approach: [
        "Un museo de datos construido sobre la base Rebrickable: cuatro salas conectan 77 años de historia, construcciones emblemáticas y cultura LEGO. La experiencia incorpora un guía y una sala de juegos dentro del reporte.",
        "A data museum built on the Rebrickable database: four halls connect 77 years of history, landmark builds and LEGO culture. The experience includes a guide and a games room inside the report.",
      ],
      value: [
        "Diseño de una experiencia completa dentro de Power BI, combinando exploración, historia e interacción.",
        "Designing a complete experience within Power BI by combining exploration, history and interaction.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/lego-data-museum---world-champs-bcn-26---round-2---richard-ampie/5307161",
    },
    {
      id: "fears",
      topics: ["story"],
      title: "The life we fear never living",
      img: "assets/project-fears.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiOGEwMjUzNWItNzM1OC00YmE4LWE3ZDUtNTQyMWIxNzI0YTc1IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "HALLOWEEN CONTEST · HISTORIA DE DATOS",
        "HALLOWEEN CONTEST · DATA STORY",
      ],
      desc: [
        "Una página sobre incertidumbre, potencial y los miedos que cambian al crecer.",
        "A one-page story about uncertainty, potential and the fears that change as we grow.",
      ],
      question: [
        "¿Cómo cambian nuestros miedos entre la infancia y la adultez?",
        "How do our fears change between childhood and adulthood?",
      ],
      approach: [
        "Una historia basada en las respuestas de las mismas 105 personas: del patrón compartido a los miedos individuales. Cierra conectando los datos con una reflexión sobre el sentido, la elección y el tiempo, a través del nihilismo existencial y el estoicismo.",
        "A story based on responses from the same 105 people, moving from a shared pattern to individual fears. It closes by connecting the data with a reflection on meaning, choice and time through existential nihilism and Stoicism.",
      ],
      value: [
        "Storytelling en una página, diseño editorial y comunicación cuidadosa de cambios en puntos porcentuales.",
        "One-page storytelling, editorial design and careful communication of percentage-point changes.",
      ],
      category: "explore",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/the-life-we-fear-never-living/5376385",
    },
    {
      id: "world2",
      topics: ["environment"],
      title: ["Global Climate Signals", "Global Climate Signals"],
      img: "assets/Portfolio_PbiDemo_WC2026R2.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiNDQ0YWQyN2UtZjI0Zi00Mzk0LTkxMGMtM2YyODk4NDEzMjVhIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS ATL 2026 · RONDA 2",
        "WORLD CHAMPS ATL 2026 · ROUND 2",
      ],
      desc: [
        "Exploración de anomalías de temperatura, emisiones y cambios del nivel del mar a lo largo del tiempo.",
        "Exploration of temperature anomalies, emissions and sea-level changes over time.",
      ],
      question: [
        "¿Qué muestran las series históricas sobre temperatura, emisiones y nivel del mar?",
        "What do historical series show about temperature, emissions and sea level?",
      ],
      approach: [
        "El recorrido empieza por las señales globales y luego profundiza en emisiones per cápita con vistas de mapa, tabla y líneas. Los visuales nativos y las paletas accesibles ayudan a mantener una lectura consistente.",
        "The story starts with global signals and then explores per-capita emissions through map, table and line views. Native visuals and accessible palettes support consistent reading.",
      ],
      value: [
        "Modelado, interacción y diseño de reportes en Power BI. Proyecto público de portafolio.",
        "Modeling, interaction and report design in Power BI. A public portfolio project.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/week-2---world-champs-2026-richard-ampie/4927764",
    },
    {
      id: "world3",
      topics: ["sports", "story"],
      title: [
        "The Olympic Games by the Numbers",
        "The Olympic Games by the Numbers",
      ],
      img: "assets/Portfolio_PbiDemo_WC2026R3.png",
      url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiNjIzYzBiNTAtMjZjMi00NGIzLTlmM2UtYjg3NzBkOGEyNjdmIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      tag: [
        "WORLD CHAMPS ATL 2026 · RONDA 3",
        "WORLD CHAMPS ATL 2026 · ROUND 3",
      ],
      desc: [
        "Una mirada a la escala, participación y evolución histórica de los Juegos Olímpicos.",
        "A view of the scale, participation and historical evolution of the Olympic Games.",
      ],
      question: [
        "¿Cómo ha cambiado la escala y la participación de los Juegos Olímpicos?",
        "How have the scale and participation of the Olympic Games changed?",
      ],
      approach: [
        "Una mirada a la escala, participación y evolución histórica de los Juegos Olímpicos.",
        "A view of the scale, participation and historical evolution of the Olympic Games.",
      ],
      value: [
        "Modelado, interacción y diseño de reportes en Power BI. Proyecto público de portafolio.",
        "Modeling, interaction and report design in Power BI. A public portfolio project.",
      ],
      category: "champs",
      community:
        "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/week-3-world-champs-26---richard-ampie/4993293",
    },
    {
      "id": "nyc-payroll",
      "category": "business",
      "topics": [
        "hr",
        "finance"
      ],
      "title": [
        "Nómina y compensación",
        "Payroll & Compensation Intelligence"
      ],
      "tag": [
        "Gestión laboral · Ciudad de Nueva York",
        "Workforce analytics · New York City"
      ],
      "desc": [
        "¿Qué explica el crecimiento de la nómina de Nueva York? En el ejercicio 2024, los pagos sumaron USD 35.680 millones, un 14,7 % más que el año anterior.",
        "What drove New York City’s payroll growth? Recorded pay reached $35.68 billion in FY2024, up 14.7% year over year."
      ],
      "question": [
        "¿Cuánto del cambio proviene del salario regular, las horas extra y otras compensaciones?",
        "How much of the change came from regular pay, overtime and other compensation?"
      ],
      "approach": [
        "Agregué Citywide Payroll Data de NYC Open Data por ejercicio, agencia y modalidad de pago para 2014–2024, sin nombres ni identificadores individuales. Ante el cambio de registro de horas de 2023, mantuve la serie en dólares y separé los períodos comparables para las tasas por hora.",
        "I aggregated NYC Open Data’s Citywide Payroll Data by fiscal year, agency and pay basis for FY2014–FY2024, excluding names and individual identifiers. When hours reporting changed in FY2023, I retained the dollar series and separated comparable periods for hourly rates."
      ],
      "value": [
        "Una cascada atribuye el cambio a cada componente. Los escenarios permiten explorar cuánto variaría el gasto bajo distintos supuestos.",
        "A waterfall attributes the change to each pay component. Scenario controls let budget planners explore how spending responds to different assumptions."
      ],
      "inquiry": [
        "¿Cuánto del cambio proviene del salario regular, las horas extra y otras compensaciones?",
        "How much of the change came from regular pay, overtime and other compensation?"
      ],
      "img": "assets/nyc-payroll.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiNjFhOGM4YTMtMjc1Ny00YmViLTkzNjItOGMwZDEyYjNjOTYxIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9",
      "sourceUrl": "https://data.cityofnewyork.us/City-Government/Citywide-Payroll-Data-Fiscal-Year/k397-673e"
    },
    {
      "id": "talent-acquisition",
      "category": "business",
      "topics": [
        "hr"
      ],
      "title": [
        "Adquisición de talento y reclutamiento",
        "Talent Acquisition & Recruitment Intelligence"
      ],
      "tag": [
        "Talento · Datos sintéticos",
        "Talent analytics · Synthetic data"
      ],
      "desc": [
        "Entre 2021 y 2025, 2.846 personas presentaron 4.999 solicitudes. El reporte sigue la demanda por vacante y la espera hasta la primera entrevista programada.",
        "From 2021 to 2025, 2,846 people submitted 4,999 applications. Explore demand per opening and the wait until the first scheduled interview."
      ],
      "question": [
        "¿Cuánto esperan los candidatos y en qué proporción de solicitudes podemos medirlo?",
        "How long do candidates wait, and for what share of applications can we measure that wait?"
      ],
      "approach": [
        "Preparé HR Sample Database v2, de datos sintéticos, en SQLite. Conservé por separado vacantes, solicitudes y tareas de incorporación, y distinguí la fecha de actividad de la cohorte de publicación. Elegí la primera cita válida de cada solicitud y medí la cobertura sobre el total.",
        "I prepared the synthetic HR Sample Database v2 in SQLite, preserving separate records for openings, applications and onboarding tasks. Filters distinguish activity dates from posting cohorts. I selected the first valid appointment per application and measured coverage across all applications."
      ],
      "value": [
        "El histograma sitúa la mediana y el percentil 90 dentro de las esperas medibles. La incorporación histórica tiene su propia página porque la fuente carece de un vínculo verificable entre candidatos y empleados.",
        "A histogram places the median and 90th percentile within the distribution of measurable waits. Historical onboarding has its own page because the source lacks a verifiable link between applicants and employees."
      ],
      "inquiry": [
        "¿Cuánto esperan los candidatos y en qué proporción de solicitudes podemos medirlo?",
        "How long do candidates wait, and for what share of applications can we measure that wait?"
      ],
      "img": "assets/talent-acquisition.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiM2NiN2NkZDYtMWFlMS00NzhlLTkzNmYtOGZiYWU0MDljNmZmIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "talent-development",
      "category": "business",
      "topics": [
        "hr"
      ],
      "title": [
        "Desempeño y desarrollo del talento",
        "Talent Performance & Development Monitor"
      ],
      "tag": [
        "Talento · Datos sintéticos",
        "Talent analytics · Synthetic data"
      ],
      "desc": [
        "Explorá evaluaciones, objetivos, capacitación y competencias por departamento. La distribución de las calificaciones da contexto al promedio.",
        "Explore reviews, goals, training and recorded skills by department. The rating distribution puts each period’s average in context."
      ],
      "question": [
        "¿Cómo se comparan las evaluaciones más cercanas al inicio y al final de un curso?",
        "How do the reviews closest to course enrollment and completion compare?"
      ],
      "approach": [
        "En SQLite preparé la edición sintética 1M de HR Sample Database v2 y conservé el detalle de evaluaciones, objetivos, inscripciones y competencias. Seleccioné una inscripción elegible por empleado, excluí cursos solapados y emparejé las evaluaciones más cercanas hasta 180 días antes de la inscripción y hasta 180 días después de completar el curso.",
        "I prepared the synthetic 1M edition of HR Sample Database v2 in SQLite, preserving the detail of reviews, goals, enrollments and skills. I selected one eligible enrollment per employee, excluded overlapping enrollments and paired the nearest reviews within 180 days before enrollment and 180 days after completion."
      ],
      "value": [
        "La comparación describe las calificaciones observadas. Las tablas por departamento permiten investigar los patrones sin atribuir los cambios al curso.",
        "The comparison describes observed ratings. Department tables let managers investigate patterns without attributing changes to training."
      ],
      "inquiry": [
        "¿Cómo se comparan las evaluaciones más cercanas al inicio y al final de un curso?",
        "How do the reviews closest to course enrollment and completion compare?"
      ],
      "img": "assets/talent-development.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiMjY2ZjNlZDAtZmI5NS00YTNhLWJlYTMtNjY4ZjlhZTE3YjJkIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "workforce-overtime",
      "category": "business",
      "topics": [
        "hr",
        "operations"
      ],
      "title": [
        "Capacidad laboral y horas extra",
        "Workforce Capacity & Overtime Monitor"
      ],
      "tag": [
        "Gestión laboral · Ciudad de Nueva York",
        "Workforce analytics · New York City"
      ],
      "desc": [
        "¿Qué agencias concentran más horas extra y qué grupos recurren a ellas año tras año? El reporte cruza volumen, dependencia y cobertura de los registros.",
        "Which agencies account for the most overtime, and which groups rely on it year after year? Explore workload alongside dependency and data coverage."
      ],
      "question": [
        "¿Dónde se repite la dependencia y cómo cambiaría el costo bajo otros supuestos?",
        "Where does overtime dependency recur, and how sensitive is cost to different assumptions?"
      ],
      "approach": [
        "Agregué la nómina pública de Nueva York de FY2014 a FY2024 por ejercicio, agencia y grupo laboral. Separé las horas observadas de las elegibles para medir dependencia. Estimé tarifas únicamente con registros que emparejan horas y pagos positivos.",
        "I aggregated New York City’s public payroll for FY2014–FY2024 by fiscal year, agency and workforce group. I separated observed hours from those eligible for measuring dependency and estimated rates only from records with paired positive hours and pay."
      ],
      "value": [
        "La dispersión compara volumen y dependencia, y la matriz anual revela señales recurrentes. Un control sincroniza campos, deslizadores y resultados para explorar el costo y la carga equivalente a tiempo completo bajo supuestos explícitos.",
        "A scatterplot compares volume and dependency, while an annual matrix highlights recurring patterns. A custom control synchronizes fields, sliders and results to explore cost sensitivity and full-time-equivalent workload under explicit assumptions."
      ],
      "inquiry": [
        "¿Dónde se repite la dependencia y cómo cambiaría el costo bajo otros supuestos?",
        "Where does overtime dependency recur, and how sensitive is cost to different assumptions?"
      ],
      "img": "assets/workforce-overtime.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiYjgyNzRkODgtZWYyYS00ZWNkLWI0MjEtMzlhZjJlYWFlMTFkIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "retail-inventory",
      "category": "business",
      "topics": [
        "operations",
        "logistics"
      ],
      "title": [
        "Retail Inventory Intelligence",
        "Retail Inventory Intelligence"
      ],
      "tag": [
        "Retail · Tablero operativo",
        "Retail · Operational dashboard"
      ],
      "desc": [
        "¿Qué tienda o producto necesita atención hoy? Pasá del inventario de la red a una excepción por tienda y SKU para comparar reposición y traslado.",
        "Which store or product needs attention today? Start with network inventory, find an exception at a specific store, then compare replenishment and transfer options."
      ],
      "question": [
        "¿Qué conviene revisar antes de hacer un pedido de compra?",
        "What should a planner check before placing a purchase order?"
      ],
      "approach": [
        "Con Python y DuckDB convertí intervalos de inventario en saldos diarios y los alineé con las ventas por fecha, tienda y producto. La muestra de Jimmy Smith en Mendeley Data cubre 40 tiendas y 2.326 productos. Separé los ceros registrados de los saldos ausentes o negativos y usé el último saldo observado de cada semana.",
        "Using Python and DuckDB, I turned inventory intervals into daily balances and matched them to sales by date, store and product. Jimmy Smith’s dataset on Mendeley Data covers 40 stores and 2,326 products. I kept recorded zeros separate from missing or negative balances and used the last observed balance each week."
      ],
      "value": [
        "Los filtros y fichas de detalle conectan cada alerta con el pronóstico semanal y la concentración de ventas. Validé el pronóstico de ventas observadas con semanas reservadas para prueba. Este tablero comparte modelo semántico con la edición editorial.",
        "Filters and detail cards connect each exception to the weekly forecast and the products driving sales. I tested the observed-sales forecast on held-out weeks. This dashboard shares its semantic model with the editorial edition."
      ],
      "inquiry": [
        "¿Qué conviene revisar antes de hacer un pedido de compra?",
        "What should a planner check before placing a purchase order?"
      ],
      "img": "assets/retail-inventory.png",
      "url": "https://app.powerbi.com/view?r=eyJrIjoiN2I1NGIxNWQtZDQ0YS00ODhmLWJmNmQtOWRhMzk5MzBjYmRkIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "retail-inventory-editorial",
      "category": "business",
      "topics": [
        "operations",
        "logistics"
      ],
      "title": [
        "Retail Inventory Intelligence Editorial",
        "Retail Inventory Intelligence Editorial"
      ],
      "tag": [
        "Retail · Narrativa visual",
        "Retail · Visual storytelling"
      ],
      "desc": [
        "En 2.497 de los 2.784 casos con saldo cero, otra tienda tenía el mismo producto. ¿Dónde conviene evaluar un traslado antes de comprar?",
        "In 2,497 of 2,784 store–product pairs with a recorded zero, another store had the item in stock. Where is a transfer worth exploring before buying more?"
      ],
      "question": [
        "¿Qué faltantes locales podrían atenderse con inventario de la red?",
        "Which local shortages could be addressed with stock already in the network?"
      ],
      "approach": [
        "Reutilicé el modelo semántico del tablero operativo de Retail Inventory Intelligence para contar la historia desde la tienda. Los puntos interactivos de las ilustraciones abren el gráfico, escenario o detalle que respalda cada hallazgo. Fuente: Jimmy Smith, Mendeley Data.",
        "I reused the operational Retail Inventory Intelligence dashboard’s semantic model to tell the story from the store’s perspective. Interactive points on the illustrations open the chart, scenario or detail behind each finding. Data by Jimmy Smith, Mendeley Data."
      ],
      "value": [
        "El recorrido ayuda a priorizar candidatos para redistribución. Como la fuente carece de plazos de entrega e historial de traslados, presenté la reposición y los movimientos entre tiendas como simulaciones configurables.",
        "The report helps planners shortlist transfer candidates. Because the source lacks lead times and historical transfers, replenishment and redistribution are presented as configurable simulations."
      ],
      "inquiry": [
        "¿Qué faltantes locales podrían atenderse con inventario de la red?",
        "Which local shortages could be addressed with stock already in the network?"
      ],
      "img": "assets/retail-inventory-editorial.png",
      "url": "https://app.powerbi.com/view?r=eyJrIjoiMzRiMDMyOGQtNzE1ZC00YWU1LTg2ODQtY2RmMDhiNzQ3YjIzIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "inside-the-warehouse",
      "category": "business",
      "topics": [
        "finance",
        "operations",
        "logistics"
      ],
      "title": [
        "Inside the Warehouse | Wide World Importers",
        "Inside the Warehouse | Wide World Importers"
      ],
      "tag": [
        "Almacén · Capital de trabajo",
        "Warehouse · Working capital"
      ],
      "desc": [
        "Una maqueta interactiva del almacén conecta el capital invertido en inventario con decisiones de compra, surtido y control.",
        "An interactive warehouse map connects the capital tied up in stock to purchasing, assortment and inventory controls."
      ],
      "question": [
        "¿Qué productos concentran las ventas y qué saldos necesitan conciliación?",
        "Which products account for most sales, and which balances need reconciliation?"
      ],
      "approach": [
        "Preparé en Python y DuckDB la base transaccional simulada de Wide World Importers, de Microsoft. Conservé el detalle de movimientos, órdenes y facturas para evitar duplicados y valoré las existencias al último costo registrado al corte. La maqueta abre cinco capítulos sobre capital de trabajo, proveedores, disponibilidad, rentabilidad por producto y controles.",
        "I prepared Microsoft’s simulated Wide World Importers transactions in Python and DuckDB, preserving the detail of movements, orders and invoices to avoid double counting. I valued stock at the last recorded cost as of the reporting date. The warehouse map opens five chapters covering working capital, suppliers, availability, product profitability and controls."
      ],
      "value": [
        "Un Pareto muestra que 71 de 227 productos concentran el 80 % de las ventas. Un puente de conciliación explica los saldos iniciales inferidos que conviene revisar, y el glosario documenta los límites de cada métrica.",
        "A Pareto chart shows that 71 of 227 products account for 80% of sales. A reconciliation bridge explains the inferred opening balances flagged for review, and an interactive glossary documents the limits of each metric."
      ],
      "inquiry": [
        "¿Qué productos concentran las ventas y qué saldos necesitan conciliación?",
        "Which products account for most sales, and which balances need reconciliation?"
      ],
      "img": "assets/inside-the-warehouse.png",
      "url": "https://app.powerbi.com/view?r=eyJrIjoiYTM0MDM2NmItMjY0ZS00ZWI1LTk0MzgtMTI2YmZkMTk2MGMwIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "the-batch-trail",
      "category": "business",
      "topics": [
        "operations",
        "logistics"
      ],
      "title": [
        "The Batch Trail | Trazabilidad e inventario farmacéutico",
        "The Batch Trail | Pharmacy Inventory and Batch Traceability"
      ],
      "tag": [
        "Farmacia · Trazabilidad por lote",
        "Pharmacy · Batch traceability"
      ],
      "desc": [
        "En 2025, 348 líneas de venta quedaron registradas después del vencimiento documentado. Desde cada alerta se puede revisar la factura, el lote y la fecha.",
        "In 2025, 348 sales lines were recorded after the documented expiry date. Each flag points reviewers to the invoice, batch and date to verify."
      ],
      "question": [
        "¿Hasta dónde se puede seguir un lote con los registros de la farmacia?",
        "How far can a pharmacy trace a batch using its existing records?"
      ],
      "approach": [
        "Analicé más de 1,4 millones de registros de ventas y movimientos de IRPD v2, de una farmacia de Java Central, Indonesia. Al cotejar archivos originales y procesados, recuperé la ubicación de cada movimiento. Reconstruir saldos por producto, unidad y ubicación redujo de 89.278 a 132 los saltos entre saldos consecutivos.",
        "I analyzed over 1.4 million sales and movement records from IRPD v2, from a pharmacy in Central Java, Indonesia. Matching the original and processed files recovered each movement’s location. Rebuilding balances by product, unit and location reduced discontinuities between consecutive balances from 89,278 to 132."
      ],
      "value": [
        "Seis capítulos conectan vencimientos, disponibilidad, movimientos, compras y demanda. Sobre una paleta verde y marfil, los acentos ámbar y terracota guían desde las tendencias mensuales hasta las colas de revisión y el registro individual. Reconstruir existencias por lote requeriría saldos iniciales y movimientos identificados por lote.",
        "Six chapters connect expiry dates, availability, movements, purchasing and demand. Amber and terracotta accents on green and ivory guide readers from monthly trends to review queues and individual records. Reconstructing stock by batch would require opening balances and movements identified at batch level."
      ],
      "inquiry": [
        "¿Hasta dónde se puede seguir un lote con los registros de la farmacia?",
        "How far can a pharmacy trace a batch using its existing records?"
      ],
      "img": "assets/the-batch-trail.png",
      "url": "https://app.powerbi.com/view?r=eyJrIjoiNmQ1Y2UwYjAtYzY3YS00ZjM3LWIzZDYtYTAyMzRmNGYxNTgyIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "logistics-delivery",
      "topics": [
        "logistics",
        "operations"
      ],
      "inquiry": [
        "Quiero identificar dónde se atrasan los pedidos.",
        "I’d like to identify where orders fall behind."
      ],
      "category": "business",
      "title": [
        "Logística y desempeño de entregas de Olist",
        "Olist Logistics and Delivery Performance"
      ],
      "tag": [
        "Olist · Tablero operativo",
        "Olist · Operational dashboard"
      ],
      "desc": [
        "El tablero operativo combina tendencias mensuales, rutas y etapas de entrega. Usa los mismos pedidos que el informe editorial de Olist.",
        "Explore monthly trends, routes and delivery stages in an operational dashboard built from the same orders as the Olist Delivery Field Report."
      ],
      "question": [
        "¿Cómo pudieron acelerarse las entregas mientras aumentaban los atrasos?",
        "How did deliveries get faster while more orders missed their promised date?"
      ],
      "approach": [
        "Preparé 99.092 pedidos del dataset público de Olist con Python, Parquet y DAX. Al combinar artículos, pagos y reseñas, conté cada pedido una sola vez. La cabecera navy y los indicadores compactos dan paso a tendencias, etapas y tablas filtrables por ruta, demanda y reseña.",
        "I prepared 99,092 orders from Olist’s public dataset using Python, Parquet and DAX. I combined items, payments and reviews while counting each order once. A navy header and compact KPIs lead into monthly trends, delivery stages and filterable detail by route, demand and customer review."
      ],
      "value": [
        "Al comparar enero–agosto de 2017 con los mismos meses de 2018, la mediana bajó de 10,4 a 9,5 días y la tasa de entregas tardías subió del 3,5 % al 7,7 %.",
        "Comparing January–August 2017 with the same months in 2018, median delivery time fell from 10.4 to 9.5 days while the late-delivery rate rose from 3.5% to 7.7%."
      ],
      "img": "assets/olist-dashboard.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiMjgwNzg3YWEtMTE4Mi00ZDFhLTg4ODEtNjY1YWQ5OTI3MGNhIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "olist-field-report",
      "topics": [
        "logistics",
        "operations"
      ],
      "inquiry": [
        "Quiero identificar dónde se atrasan los pedidos.",
        "I’d like to identify where orders fall behind."
      ],
      "category": "business",
      "title": [
        "Olist · El recorrido de una entrega",
        "Olist Delivery Field Report"
      ],
      "tag": [
        "Olist · Narrativa visual",
        "Olist · Visual storytelling"
      ],
      "desc": [
        "Los mismos datos del tablero operativo de Olist cuentan otra historia. Seguí un pedido desde la compra hasta la puerta y simulá un tránsito más corto.",
        "Follow an order from purchase to doorstep and simulate a shorter transit time. This illustrated report uses the same dataset as the Olist operational dashboard."
      ],
      "question": [
        "¿Cuántos pedidos habrían llegado a tiempo con un tránsito más corto?",
        "How many orders could have met their original delivery promise with a shorter transit time?"
      ],
      "approach": [
        "Usé un fondo marfil, controles verde oscuro y terracota para señalar la etapa activa. Los marcadores nativos de Power BI sincronizan la ilustración, el botón, el título y el gráfico. Las tarjetas HTML emparejan cada indicador con el gráfico que lo explica.",
        "I used warm ivory, deep green controls and terracotta to identify the active stage. Native Power BI bookmarks keep the illustration, selected button, title and chart in sync. HTML cards pair each metric with the chart that explains it."
      ],
      "value": [
        "En una simulación histórica, acortar el tránsito hasta 24 horas habría permitido que 820 pedidos tardíos cumplieran la fecha prometida.",
        "In one historical simulation, cutting up to 24 hours from transit would have brought 820 late orders within their original promised dates."
      ],
      "img": "assets/olist-field-report.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiOWJlZTlhZjktZmVlMS00ZDk3LTlhOWEtNDEyZDljMWU3ZWM1IiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
    {
      "id": "service-desk",
      "topics": [
        "service",
        "operations"
      ],
      "inquiry": [
        "Quiero revisar la demanda y los tiempos de soporte.",
        "I’d like to review support demand and resolution times."
      ],
      "category": "business",
      "title": [
        "Desempeño de la mesa de soporte y eficiencia operativa",
        "Service Desk Performance & Operational Efficiency"
      ],
      "tag": [
        "Operaciones de TI · Mesa de soporte",
        "IT operations · Service desk"
      ],
      "desc": [
        "El historial de 19.319 tickets permite comparar demanda y capacidad, localizar esperas y decidir qué casos investigar.",
        "The histories of 19,319 tickets show whether support is keeping up with demand, where delays build and which cases warrant investigation."
      ],
      "question": [
        "¿Cuántos tickets seguían abiertos al cierre de cada mes, incluidas las reaperturas?",
        "How many tickets were still open at each month-end, including reopened cases?"
      ],
      "approach": [
        "Reconstruí el historial con los cambios de estado y asignación de Help Desk Tickets v3, publicado en Mendeley Data. Cada ticket se cuenta una sola vez. Executive Overview compara entradas y resoluciones y muestra por separado el inventario al cierre. Las tarjetas HTML incluyen el período anterior. Demand & Capacity combina barras de antigüedad con un mapa de calor por día y hora.",
        "I reconstructed each ticket’s history from status and assignment changes in Help Desk Tickets v3 on Mendeley Data, counting each ticket once. Executive Overview compares arrivals with resolutions and tracks month-end backlog separately. HTML cards include prior-period context. Demand & Capacity pairs backlog age bands with a day-and-hour heatmap of incoming requests."
      ],
      "value": [
        "Resolution Performance usa la mediana, el P90 y una curva acumulada para explorar objetivos de SLA simulados. En la cohorte de 2022, el estado Waiting concentró el 44,2 % del tiempo observado en intervalos completos de estados no terminales. Ticket Lifecycle muestra rutas y transiciones. Handoffs & Rework compara casos similares con y sin reasignaciones. Quality & Evidence muestra la cobertura de la muestra junto con las evaluaciones gerenciales. La paleta ciruela guía la lectura sobre fondo cálido, los marcadores abren navegación, filtros y ayuda, y los tooltips conservan el contexto de cada fila.",
        "Resolution Performance uses the median for a typical case, P90 for slower cases and a cumulative distribution to explore simulated SLA targets. In the 2022 cohort, Waiting accounted for 44.2% of observed time across complete intervals in nonterminal states. Ticket Lifecycle pairs time by status with routes and transitions. Handoffs & Rework compares similar tickets with and without reassignment. Quality & Evidence shows sample coverage alongside management assessments. Plum accents guide the eye on a warm background. Bookmarks open navigation, filters and help, and row tooltips retain context."
      ],
      "img": "assets/service-desk-performance.png",
      "url": "https://app.fabric.microsoft.com/view?r=eyJrIjoiYTNhMDc4NWQtOTRhYS00ZTM0LWFhOTgtNzgzYzM0ZmU1YjIzIiwidCI6IjE5Y2VmZmU2LWEzNWUtNGY2Mi1hZDU5LTZkMGQwYTFiNGE3ZCIsImMiOjZ9"
    },
  ],
  recognition:
    "https://community.fabric.microsoft.com/blog/community_blog/%F0%9F%8F%86-announcing-the-results-of-round-1-of-the-power-bi-dataviz-world-champs/4938838",
  engineering: [
    {
      id: "bi-governance",
      inquiry: ["Quiero revisar cómo probamos, versionamos y desplegamos los cambios de BI.", "I’d like to review how we test, version and deploy BI changes."],
      title: ["Retail · DevOps para Power BI", "Retail · DevOps for Power BI"],
      desc: [
        "Un flujo de desarrollo trazable para llevar los cambios de Power BI desde desarrollo hasta producción.",
        "A traceable development workflow for taking Power BI changes from development to production.",
      ],
      stack: "PBIP · Azure DevOps · Git · Fabric",
      flow: ["Dev", "Test", "Prod"],
      problem: [
        "Liberaciones lentas y dificultad para controlar versiones y cambios entre entornos.",
        "Slow releases and difficulty controlling versions and changes across environments.",
      ],
      approach: [
        "Integración de proyectos PBIP con Git en Azure DevOps, separación de workspaces Dev/Test/Prod y despliegues gobernados con capacidad de reversión.",
        "PBIP integration with Git in Azure DevOps, separate Dev/Test/Prod workspaces and governed deployments with rollback capability.",
      ],
      result: [
        "Ciclo de liberación reducido de 72 horas a aproximadamente 30 horas, con trazabilidad de los cambios.",
        "Release cycle reduced from 72 hours to approximately 30 hours, with traceability of changes.",
      ],
      group: "corporate",
      repo: null,
      fullTitle: [
        "Gobernanza de BI y Git Integration en Fabric",
        "BI governance & Git integration in Fabric",
      ],
      teaser: [
        "Versionado y despliegues bajo control.",
        "Versioned, controlled releases.",
      ],
      signal: ["72 h → 30 h", "72 h → 30 h"],
      signalLabel: ["Ciclo de liberación", "Release cycle"],
    },
    {
      id: "dwh-migration",
      inquiry: ["Queremos migrar nuestro almacén de datos y sus cargas a Fabric. Me gustaría definir un piloto y cómo conciliar las cifras antes del cambio.", "We want to migrate our warehouse and its loads to Fabric. I’d like to scope a pilot and agree on how to reconcile the numbers before cutover."],
      title: ["Distribución · De SSIS a Microsoft Fabric", "Distribution · From SSIS to Microsoft Fabric"],
      desc: [
        "Evolución de un entorno SSIS hacia Microsoft Fabric, acompañada por la migración de Tableau y Excel a Power BI.",
        "Evolution from an SSIS environment to Microsoft Fabric, alongside a Tableau and Excel migration to Power BI.",
      ],
      stack: "SSIS · Fabric Lakehouse · PySpark · SQL Server",
      flow: ["SSIS", "Fabric", "Power BI"],
      problem: [
        "Cargas inestables, procesamiento prolongado y reportes dispersos en distintas herramientas.",
        "Unstable loads, lengthy processing and reporting scattered across tools.",
      ],
      approach: [
        "Construcción de una plataforma lakehouse/warehouse con cargas incrementales, particionamiento y validaciones, y modernización del modelado y los reportes.",
        "A lakehouse/warehouse platform with incremental loading, partitioning and validation, alongside modernized models and reports.",
      ],
      result: [
        "Ingesta de datos de 3 horas a 1 hora. En mi trayectoria: más de 130 reportes desarrollados y 300+ reportes auditados y supervisados.",
        "Data ingestion reduced from 3 hours to 1 hour. Across my career: more than 130 reports developed and 300+ reports audited and supervised.",
      ],
      group: "corporate",
      repo: null,
      fullTitle: [
        "Migración de DWH y modernización de reportes",
        "Data warehouse migration & reporting modernization",
      ],
      teaser: [
        "Una plataforma de datos más confiable.",
        "A more reliable data platform.",
      ],
      signal: ["3 h → 1 h", "3 h → 1 h"],
      signalLabel: ["Tiempo de ingesta", "Ingestion time"],
    },
    {
      id: "finance-automation",
      inquiry: ["Quiero automatizar la consolidación de fuentes para reducir el trabajo manual de reportería.", "I’d like to automate source consolidation and reduce manual reporting work."],
      title: ["Distribución · Reportería automatizada", "Distribution · Automated reporting"],
      desc: [
        "Integración de fuentes de negocio para reducir trabajo manual y mantener indicadores consistentes.",
        "Business source integration to reduce manual work and maintain consistent metrics.",
      ],
      stack: "Softland ERP · REST APIs · SQL Server · DAX",
      flow: ["ERP / APIs", "SQL", "KPIs"],
      problem: [
        "Conciliaciones y distribución manual de información que retrasaban el análisis.",
        "Manual reconciliation and information distribution delaying analysis.",
      ],
      approach: [
        "Conexión de fuentes de negocio con SQL Server y Power BI, estandarización de indicadores y automatización de actualización y entrega de reportes.",
        "Business source connections to SQL Server and Power BI, standardized metrics and automated report refresh and delivery.",
      ],
      result: [
        "La reportería manual se sustituyó por actualización y entrega automatizadas, así que el equipo dedicó menos tiempo a armar las mismas cifras a mano.",
        "Manual reporting was replaced with automated refresh and delivery, so teams spent less time assembling the same figures by hand.",
      ],
      group: "corporate",
      repo: null,
      fullTitle: [
        "Reportería automatizada",
        "Automated reporting",
      ],
      teaser: [
        "Indicadores al día y menos trabajo manual.",
        "Up-to-date metrics and less manual work.",
      ],
      signal: ["Menos manual", "Less manual"],
      signalLabel: ["Trabajo de reportería", "Reporting work"],
    },
    {
      id: "fabric-capacity",
      inquiry: ["Quiero identificar qué cargas consumen más capacidad Fabric y cómo medir una mejora.", "I’d like to identify which workloads use the most Fabric capacity and how to measure an improvement."],
      title: ["Manufactura · Capacidad Fabric optimizada", "Manufacturing · Optimized Fabric capacity"],
      desc: [
        "Ajuste de cargas y consultas para aprovechar mejor la capacidad de la plataforma analítica.",
        "Workload and query tuning to make better use of analytics platform capacity.",
      ],
      stack: "Fabric · Capacity Metrics · T-SQL · Azure",
      flow: [
        ["Medir", "Measure"],
        ["Optimizar", "Tune"],
        ["Validar", "Validate"],
      ],
      problem: [
        "Consumo redundante, concurrencia de cargas y cuellos de botella en la capacidad.",
        "Redundant consumption, concurrent loads and capacity bottlenecks.",
      ],
      approach: [
        "Análisis de consumo, cargas incrementales, particionamiento, programación y optimización de consultas, con controles antes y después de las cargas.",
        "Consumption analysis, incremental loads, partitioning, scheduling and query tuning, with pre- and post-load checks.",
      ],
      result: [
        "Reducción aproximada del 50 % del uso de cómputo / capacidad en proyectos de mi trayectoria.",
        "Approximately 50% lower compute / capacity usage in projects from my career.",
      ],
      group: "corporate",
      repo: null,
      fullTitle: [
        "Optimización de capacidad en Fabric",
        "Fabric capacity optimization",
      ],
      teaser: [
        "Cargas y consultas que consumen menos.",
        "Workloads and queries that use less.",
      ],
      signal: ["~50 %", "~50%"],
      signalLabel: ["Menos uso de cómputo", "Less compute usage"],
    },
    {
      id: "dax-framework",
      inquiry: ["Quiero diagnosticar qué medidas o dependencias están ralentizando nuestro modelo semántico.", "I’d like to identify which measures or dependencies are slowing down our semantic model."],
      title: ["Diagnóstico DAX y modelos", "DAX & model diagnostics"],
      desc: [
        "Scripts de diagnóstico y guías reutilizables para revisar modelos semánticos de Power BI.",
        "Diagnostic scripts and reusable guides for reviewing Power BI semantic models.",
      ],
      stack: "Tabular Editor · DAX Studio · Fabric Monitor",
      flow: [
        ["Modelo", "Model"],
        ["Diagnóstico", "Audit"],
        ["Ajustes", "Tune"],
      ],
      problem: [
        "La revisión manual de modelos grandes dificulta encontrar dependencias y patrones de consumo.",
        "Manual review of large models makes it harder to find dependencies and consumption patterns.",
      ],
      approach: [
        "Organización de scripts y buenas prácticas de auditoría para analizar medidas DAX, dependencias y oportunidades de optimización.",
        "Organized scripts and auditing practices to analyze DAX measures, dependencies and optimization opportunities.",
      ],
      result: [
        "Un proceso de diagnóstico semántico reutilizable para revisar modelos de Power BI de forma consistente.",
        "A reusable semantic diagnostics process for consistently reviewing Power BI models.",
      ],
      group: "labs",
      repo: null,
      fullTitle: [
        "Framework de optimización DAX y Fabric Capacity",
        "DAX & Fabric Capacity optimization framework",
      ],
      teaser: [
        "Una revisión semántica que se puede repetir.",
        "A repeatable semantic review.",
      ],
      signal: ["Guías + scripts", "Guides + scripts"],
      signalLabel: ["Trabajo reutilizable", "Reusable work"],
    },
    {
      id: "api-etl",
      inquiry: ["Quiero automatizar la ingesta desde una API y poder detectar y recuperar cargas fallidas.", "I’d like to automate ingestion from an API and detect and recover failed loads."],
      title: ["APIs → SQL Server", "APIs → SQL Server"],
      desc: [
        "Un pipeline en Python para extraer, transformar y almacenar datos de APIs en SQL Server.",
        "A Python pipeline for extracting, transforming and storing API data in SQL Server.",
      ],
      stack: "Python · Pandas · Requests · SQL Server",
      flow: ["REST API", "Python", "SQL Server"],
      problem: [
        "Datos de fuentes externas que requieren extracción, formato consistente y seguimiento de fallas.",
        "External-source data requiring extraction, consistent formatting and failure tracking.",
      ],
      approach: [
        "Extracción con Requests, transformación con Pandas y carga a una base relacional, incorporando registros de fallas del proceso.",
        "Extraction with Requests, transformation with Pandas and relational database loading, including process failure logs.",
      ],
      result: [
        "Laboratorio de integración de fuentes y automatización de la ingesta.",
        "A lab for source integration and ingestion automation.",
      ],
      group: "labs",
      repo: null,
      fullTitle: [
        "Ingesta y ETL de APIs REST públicas",
        "Public REST API ingestion & ETL",
      ],
      teaser: [
        "Ingesta automática con seguimiento de fallas.",
        "Automated ingestion with failure tracking.",
      ],
      signal: ["API → SQL", "API → SQL"],
      signalLabel: ["ETL en Python", "Python ETL"],
    },
    {
      id: "f1-medallion",
      inquiry: ["Quiero diseñar un pipeline en Fabric que conecte los datos de origen con tablas listas para análisis.", "I’d like to design a Fabric pipeline that turns source data into analytics-ready tables."],
      title: [
        "Fórmula 1 · Ingeniería de datos",
        "Formula 1 · Data engineering",
      ],
      desc: [
        "La ingeniería detrás del reporte: de los datos de carreras a tablas preparadas para análisis.",
        "The engineering behind the report: from race data to analytics-ready tables.",
      ],
      stack: "Microsoft Fabric · PySpark · Pandas · Delta",
      flow: ["Bronze", "Silver", "Gold"],
      problem: [
        "Integrar datos de carreras, clasificación y prácticas en una estructura reutilizable para BI.",
        "Integrating race, qualifying and practice data into a reusable BI structure.",
      ],
      approach: [
        "Extracción y transformación con Python/PySpark bajo una arquitectura Bronze/Silver/Gold, con lakehouses y un pipeline maestro de carga.",
        "Python/PySpark extraction and transformation in a Bronze/Silver/Gold architecture, with lakehouses and a master loading pipeline.",
      ],
      result: [
        "Proyecto público de ingeniería de datos y BI en Microsoft Fabric. El repositorio incluye las capas ETL y los artefactos de orquestación.",
        "A public Microsoft Fabric data engineering and BI project. The repository includes ETL layers and orchestration artifacts.",
      ],
      group: "labs",
      repo: "https://github.com/R1chardDs/Formula1",
      fullTitle: [
        "Fórmula 1 · Pipeline Medallion en Fabric",
        "Formula 1 · Medallion pipeline in Fabric",
      ],
      teaser: [
        "De los datos de carreras al análisis.",
        "From race data to analysis.",
      ],
      signal: ["Bronze → Gold", "Bronze → Gold"],
      signalLabel: ["Arquitectura Medallion", "Medallion architecture"],
    },
    {
      id: "transaction-ml",
      inquiry: ["Quiero evaluar si podemos automatizar la clasificación de transacciones y cómo validar el resultado.", "I’d like to evaluate automating transaction classification and how to validate the results."],
      title: [
        "Clasificación financiera con ML",
        "Financial classification with ML",
      ],
      desc: [
        "Aplicación de aprendizaje automático a descripciones y referencias de transacciones financieras.",
        "Machine learning applied to financial transaction descriptions and references.",
      ],
      stack: "Python · Scikit-learn · Streamlit · Airflow",
      flow: [
        ["Transacciones", "Transactions"],
        "ML",
        ["Clasificación", "Categories"],
      ],
      problem: [
        "Clasificación repetitiva de movimientos bancarios a partir de texto contable.",
        "Repetitive classification of bank transactions from accounting text.",
      ],
      approach: [
        "Modelo de clasificación basado en descripciones y referencias, con una interfaz Streamlit y orquestación en Apache Airflow.",
        "A classification model based on descriptions and references, with a Streamlit interface and Apache Airflow orchestration.",
      ],
      result: [
        "Laboratorio que conecta finanzas, machine learning y automatización del flujo de trabajo.",
        "A lab connecting finance, machine learning and workflow automation.",
      ],
      group: "labs",
      repo: null,
      fullTitle: [
        "Clasificación de transacciones con ML",
        "Transaction classification with ML",
      ],
      teaser: [
        "Categorías a partir de descripciones bancarias.",
        "Categories from bank transaction descriptions.",
      ],
      signal: ["Texto → Categorías", "Text → Categories"],
      signalLabel: ["Machine learning", "Machine learning"],
    },
  ],
};
