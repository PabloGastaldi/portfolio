import type { Experience } from '@/types/content';

export const experiences: Experience[] = [
  {
    slug: 'diplomacia-activa',
    role: 'Analista Geopolítico / Redactor',
    organization: 'Diplomacia Activa',
    url: 'https://diploactiva.com',
    location: 'Remoto',
    startDate: '2026-01',
    summary:
      'Análisis semanales y artículos mensuales en profundidad sobre geopolítica de tecnologías estratégicas.',
    highlights: [
      'Investigación sobre la cartera de proyectos de litio en Argentina con un pipeline de datos propio (PostgreSQL, Python, Tableau, QGIS).',
    ],
    order: 0,
  },
  {
    slug: 'trade-ai',
    role: 'Proyecto personal · Producto y requerimientos',
    organization: 'trade.ai',
    url: 'https://tradeai.ar',
    location: 'Santa Fe, Argentina',
    startDate: '2025-12',
    summary:
      'Plataforma de consulta de normativa aduanera para comercio exterior en Argentina, definida y construida de punta a punta.',
    highlights: [
      'Definición del alcance y las funcionalidades (calculadora de importación, clasificador NCM, comparador de países), acotando el producto a importaciones para priorizar.',
      'Especificación y validación de cada entrega, desarrolladas con agentes de IA (Claude Code) en entregas secuenciales.',
    ],
    order: 1,
  },
  {
    slug: 'acice',
    role: 'Pasante · Analista de datos',
    organization: 'Agencia de Cooperación, Inversiones y Comercio Exterior de la Ciudad de Santa Fe',
    location: 'Santa Fe, Argentina',
    startDate: '2025-09',
    endDate: '2026-03',
    summary:
      'Pasantía en el área de comercio exterior con foco en gestión, análisis y publicación de datos.',
    highlights: [
      'Construí la base de datos de exportaciones 2025 de la ciudad, que sirvió de base para el Perfil Exportador de Santa Fe (Python, SQL, Power BI).',
      'Colaboré en la organización de eventos de promoción de comercio exterior como Semana Comex.',
      'Redacté documentos públicos y publiqué datos de comercio exterior.',
    ],
    order: 2,
  },
  {
    slug: 'banco-santa-fe',
    role: 'Cajero Bancario (contrato temporal)',
    organization: 'Nuevo Banco de Santa Fe',
    location: 'Santa Fe, Argentina',
    startDate: '2024-12',
    endDate: '2025-05',
    summary:
      'Atención al cliente y operatoria de caja en sucursales de la red.',
    highlights: [
      'Comunicación efectiva con los clientes.',
      'Adaptabilidad y toma de decisiones en entornos de ritmo acelerado.',
      'Trabajo colaborativo con distintos departamentos internos.',
      'Solicitado por distintas sucursales por rendimiento y confiabilidad; asumí responsabilidades adicionales por la confianza ganada.',
    ],
    order: 3,
  },
  {
    slug: 'mohegan-sun',
    role: 'Atención al cliente — Work & Travel',
    organization: 'Mohegan Sun',
    location: 'Norwich, CT, EE.UU.',
    startDate: '2022-12',
    endDate: '2023-02',
    summary:
      'Atención al cliente en un entorno minorista de alta demanda, asistiendo a una clientela heterogénea.',
    highlights: [
      'Comunicación profesional y clara en inglés en situaciones de alta presión.',
      'Adaptación rápida a los estándares laborales de EE.UU.',
      'Perfeccionamiento del idioma inglés.',
    ],
    order: 4,
  },
  {
    slug: 'rios-de-gula',
    role: 'Asistente de Atención al Cliente',
    organization: 'Salón de Eventos "Ríos de Gula"',
    location: 'Santa Fe, Argentina',
    startDate: '2019-12',
    endDate: '2024-06',
    summary:
      'Atención al cliente durante eventos y recepciones, con coordinación operativa del servicio.',
    highlights: [
      'Coordinación con el personal del evento para asegurar un servicio fluido.',
      'Eficiencia en las operaciones de caja y en la atención al cliente, contribuyendo a la satisfacción de los asistentes.',
    ],
    order: 5,
  },
];
