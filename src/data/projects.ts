import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    slug: 'trade-ai',
    title: 'trade.ai',
    label: 'Proyecto personal',
    image: '/projects/trade-ai.png',
    summary:
      'Problema: consultar normativa de comercio exterior (NCM, aranceles, preferencias) obliga a cruzar varias fuentes oficiales dispersas.',
    description:
      'Alcance y decisiones: definí las funcionalidades (calculadora de importación, clasificador NCM, comparador de países) y acoté el producto a importaciones para priorizar.\n\nCómo se construyó: escribí la especificación de cada funcionalidad y coordiné su desarrollo con agentes de IA (Claude Code) en entregas secuenciales, validando cada una antes de avanzar. Diseñé el modelo de datos (más de 26.000 posiciones NCM y unos 52.500 registros de preferencias del MERCOSUR) y un clasificador en tres etapas que solo devuelve posiciones validadas contra la base real.',
    stack: ['Next.js', 'Python', 'PostgreSQL/Supabase', 'RAG', 'APIs de Anthropic y OpenAI'],
    highlights: [],
    featured: true,
    order: 0,
    links: [
      { label: 'Visitar tradeai.ar', href: 'https://tradeai.ar' },
      { label: 'Ver en GitHub', href: 'https://github.com/PabloGastaldi/trade-ai' },
    ],
  },
  {
    slug: 'perfil-exportador',
    title: 'Perfil Exportador de la Ciudad de Santa Fe',
    image: '/projects/perfil-exportador.png',
    summary: 'Construí la base de datos de exportaciones 2025 de la Ciudad de Santa Fe durante mi pasantía en ACICE, y de ese trabajo salió el Perfil Exportador publicado: un informe sobre las exportaciones de empresas santafesinas, elaborado con Python, SQL, Excel y Power BI.',
    description: 'Se construyó un pipeline de limpieza y normalización de datos comerciales, integrando múltiples fuentes para analizar exportaciones, sectores productivos y evolución de mercados internacionales. Más allá de la dimensión técnica, el trabajo requirió interpretación coyuntural y criterio político-económico para contextualizar tendencias, cambios regulatorios y dinámicas del comercio internacional.',
    stack: ['Python', 'SQL', 'Excel', 'Power BI'],
    highlights: [
      'Creación y gestión de la base de datos de exportaciones 2025 de la Ciudad de Santa Fe',
      'Procesamiento y limpieza de datos con Python y SQL',
      'Modelado y visualización estratégica en Power BI',
      'Automatización y normalización de bases comerciales',
      'Análisis de exportaciones y desempeño sectorial',
      'Interpretación político-económica y análisis coyuntural',
      'Transformación de datos en información orientada a toma de decisiones',
    ],
    featured: false,
    order: 2,
    links: [{ label: 'Ver perfil exportador', href: 'https://santafeciudad.gov.ar/wp-content/uploads/2026/05/SF_PerfilExportador_ACICE_2025.pdf' }],
  },
  {
    slug: 'litio-argentina',
    title: 'Análisis geopolítico-estructural del litio argentino',
    image: '/projects/mapa_litio_argentina.png',
    summary:
      'Análisis de la cartera argentina de proyectos de litio. Pipeline completo de datos: ingesta, limpieza, modelado relacional, análisis SQL y visualización geoespacial.',
    description:
      'Convierte cuatro bases oficiales del Sistema de Información Abierta a la Comunidad sobre la Actividad Minera (SIACAM) cruzadas con datos globales del USGS en hallazgos publicables sobre el control del capital, la geografía del recurso y la posición de Argentina en la cadena de valor global. Sobre una base PostgreSQL normalizada se ejecutan análisis con SQL avanzado que alimentan visualizaciones en Tableau Public y un mapa cartográfico en QGIS. El resultado es un artículo analítico con tesis propia sobre la doble dependencia del sector argentino y la ventana de oportunidad del ciclo de precios.',
    stack: ['PostgreSQL', 'Python', 'pandas', 'Tableau', 'QGIS'],
    highlights: [
      'Base relacional en PostgreSQL con seis tablas normalizadas y relaciones many-to-many',
      'Pipeline de ingesta en Python con pandas y psycopg2 sobre fuentes oficiales',
      'SQL avanzado: CTEs, window functions, JOINs múltiples y limpieza de datos',
      'Visualizaciones en Tableau Public y mapa georreferenciado en QGIS con capas del IGN',
      'Artículo analítico de diez páginas con cinco visualizaciones embebidas',
    ],
    order: 3,
    links: [
      { label: 'Leer en Diploactiva', href: 'https://diploactiva.com/2026/06/24/el-mapa-del-litio-argentino/' },
      { label: 'Descargar PDF', href: '/investigacion/Litio-Argentina.pdf' },
    ],
  },
  {
    slug: 'analix',
    title: 'Analix',
    image: '/projects/analix.png',
    summary:
      'Herramienta que convierte pedidos en lenguaje natural sobre archivos CSV o Excel en dashboards interactivos. El cómputo corre en el browser con DuckDB-WASM y el modelo solo ve el schema — los datos crudos nunca salen del dispositivo del usuario.',
    description:
      'Analix permite a usuarios no técnicos analizar sus propios datos sin escribir SQL. Un archivo CSV o Excel se carga localmente, DuckDB-WASM lo procesa en el browser, y la LLM traduce la pregunta en lenguaje natural a la query correspondiente. El modelo recibe únicamente el schema y estadísticas del dataset, nunca las filas reales, lo que garantiza privacidad por diseño. La salida combina charts, resúmenes escritos y un chat interactivo para seguir preguntando sobre los mismos datos.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'DuckDB-WASM', 'Recharts', 'Claude API'],
    highlights: [
      'Interfaz en lenguaje natural que traduce pedidos a SQL sobre DuckDB-WASM',
      'Cómputo 100% en el browser: los datos crudos nunca salen del dispositivo del usuario',
      'Privacidad por diseño: el modelo recibe schema y estadísticas, no filas',
      'Dashboards con charts (Recharts), resúmenes escritos y chat interactivo sobre los datos',
      'Cálculos exactos, sin aproximaciones del modelo',
    ],
    order: 1,
    links: [
      { label: 'Visitar Analix', href: 'https://analix-nine.vercel.app' },
      { label: 'Ver en GitHub', href: 'https://github.com/PabloGastaldi/Analix' },
    ],
  },
];
