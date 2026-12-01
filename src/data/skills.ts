import type { Skill } from '@/types/content';

export const skills: Skill[] = [
  { name: 'Relevamiento y documentación de requerimientos', pillar: 'functional' },
  { name: 'Definición de alcance y prioridades', pillar: 'functional' },
  { name: 'Redacción de especificaciones e informes', pillar: 'functional' },

  { name: 'SQL', pillar: 'data', level: 'advanced' },
  { name: 'Python (pandas)', pillar: 'data', level: 'advanced' },
  { name: 'Excel avanzado', pillar: 'data', level: 'advanced' },
  { name: 'Power BI', pillar: 'data', level: 'intermediate' },
  { name: 'Tableau', pillar: 'data', level: 'intermediate' },

  { name: 'Integración de LLM (APIs de Anthropic y OpenAI)', pillar: 'ai' },
  { name: 'RAG', pillar: 'ai' },
  { name: 'Prompt engineering', pillar: 'ai' },
  { name: 'Desarrollo asistido con Claude Code', pillar: 'ai' },

  { name: 'Comercio exterior y normativa aduanera', pillar: 'comex' },
  { name: 'Relaciones internacionales', pillar: 'comex' },

  { name: 'Notion', pillar: 'tools' },
  { name: 'Google Workspace', pillar: 'tools' },
  { name: 'SAP', pillar: 'tools' },
];
