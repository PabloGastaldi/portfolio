import type { Profile } from '@/types/content';

export const profile: Profile = {
  name: 'Pablo Gastaldi',
  titlePrefix: 'Lic.',
  disciplines: ['Relaciones Internacionales', 'Análisis funcional', 'Comercio exterior'],
  tagline: 'Lic. en Relaciones Internacionales, analista de datos y builder con IA.',
  positioningLine:
    'Cruzo contexto, datos y código para entender problemas completos y construir lo que los resuelve.',
  intro: /* un sato de parrafo se hace con \n\n, un salto de linea simple con  */
    'Soy Licenciado en Relaciones Internacionales y vivo en Santa Fe. Empecé trabajando con datos de comercio exterior y terminé construyendo trade.ai, una plataforma de consulta de normativa aduanera. En ese proceso descubrí que lo que más me interesa es entender qué problema hay que resolver, decidir qué entra y qué no, y escribirlo de forma que un equipo técnico pueda construirlo. Hoy busco hacer eso dentro de un equipo, como Business Analyst o Project Manager.',
  bio: 'Licenciado en Relaciones Internacionales con un perfil híbrido entre el análisis de datos y el comercio exterior. Combino una mirada geopolítica y económica con herramientas cuantitativas (Python, Tableau, SQL) para transformar información compleja en análisis claros y decisiones informadas. Experiencia en gestión, análisis y publicación de datos de comercio exterior, estructuración de bases de datos normativas y análisis internacional aplicado.',
  location: 'Santa Fe, Argentina',
  email: 'gastaldipablo1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pablogastaldigut/',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2' },
    { name: 'Italiano', level: 'B1, PLIDA' },
  ],
};
