export type Language = 'es' | 'ca' | 'en'
export type Copy = Record<Language, string>
export const l = (es: string, ca: string, en: string): Copy => ({ es, ca, en })
export const locale: Record<Language, string> = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' }

export const profile = {
  name: 'Pau Urbina Balagueró',
  university: 'Universitat de Girona',
  githubUser: 'FufuPauu',
  github: 'https://github.com/FufuPauu',
  linkedin: '',
  email: '',
  whatsapp: '34661606756',
  officialCv: '',
  headline: 'Engineering mindset. Investment philosophy. Independent thinking.',
  intro: l(
    'Estudiante de Ingeniería Agroalimentaria en la Universitat de Girona. Exploro la intersección entre la ingeniería, los mercados financieros y la tecnología.',
    'Estudiant d’Enginyeria Agroalimentària a la Universitat de Girona. Exploro la intersecció entre l’enginyeria, els mercats financers i la tecnologia.',
    'Agri-food Engineering student at the Universitat de Girona. I explore the intersection of engineering, financial markets and technology.',
  ),
  bio: [
    l('Nacido en 2006, soy estudiante de Ingeniería Agroalimentaria en la Universitat de Girona y un apasionado de los mercados financieros, la economía, la tecnología y la filosofía.', 'Nascut el 2006, soc estudiant d’Enginyeria Agroalimentària a la Universitat de Girona i un apassionat dels mercats financers, l’economia, la tecnologia i la filosofia.', 'Born in 2006, I study Agri-food Engineering at the Universitat de Girona and am passionate about financial markets, economics, technology and philosophy.'),
    l('Mi trayectoria nace de una curiosidad constante por comprender el funcionamiento del mundo: desde los principios científicos que gobiernan los procesos industriales hasta los mecanismos económicos que determinan la creación de valor, la asignación del capital y la toma de decisiones bajo incertidumbre.', 'La meva trajectòria neix d’una curiositat constant per entendre com funciona el món: des dels principis científics que regeixen els processos industrials fins als mecanismes econòmics que determinen la creació de valor, l’assignació del capital i la presa de decisions sota incertesa.', 'My path began with a curiosity about how the world works, from the scientific principles behind industrial processes to the economic mechanisms that shape value creation, capital allocation and decision-making under uncertainty.'),
    l('Desde adolescente he dedicado parte de mi tiempo a estudiar de manera autodidacta los mercados financieros, desarrollando progresivamente mis conocimientos en análisis fundamental, valoración de empresas, gestión de carteras, modelización cuantitativa y análisis macroeconómico.', 'Des de l’adolescència he dedicat part del meu temps a estudiar els mercats financers de manera autodidacta, ampliant els meus coneixements en anàlisi fonamental, valoració d’empreses, gestió de carteres, modelització quantitativa i anàlisi macroeconòmica.', 'Since my teenage years I have studied financial markets independently, building my knowledge of fundamental analysis, company valuation, portfolio management, quantitative modelling and macroeconomic analysis.'),
    l('Complemento mi formación universitaria con experiencia en el sector inmobiliario, programación, análisis de datos e inteligencia artificial, buscando construir un perfil multidisciplinar que conecte la economía real con los mercados de capitales.', 'Complemento la meva formació universitària amb experiència en el sector immobiliari, programació, anàlisi de dades i intel·ligència artificial, amb l’objectiu de connectar l’economia real amb els mercats de capitals.', 'I complement my university education with experience in real estate, programming, data analysis and artificial intelligence, building a multidisciplinary perspective that connects the real economy with capital markets.'),
    l('No concibo la formación como una etapa con fecha de finalización, sino como un proceso permanente. Mi objetivo es desarrollar una trayectoria profesional en la que el rigor analítico, la independencia intelectual, la responsabilidad y la capacidad de aprendizaje sean los pilares fundamentales.', 'Entenc la formació com un procés permanent. El meu objectiu és construir una trajectòria professional basada en el rigor analític, la independència intel·lectual, la responsabilitat i la capacitat d’aprenentatge.', 'I see education as a lifelong process. I aim to build a career grounded in analytical rigour, intellectual independence, responsibility and the ability to keep learning.'),
  ],
  quote: l('Aspiro a comprender antes de juzgar, analizar antes de decidir y construir antes de conformarme.', 'Aspiro a comprendre abans de jutjar, analitzar abans de decidir i construir abans de conformar-me.', 'I aspire to understand before judging, analyse before deciding and build before settling.'),
}

export const topics = [
  l('Análisis fundamental', 'Anàlisi fonamental', 'Fundamental analysis'),
  l('Valoración de empresas', 'Valoració d’empreses', 'Company valuation'),
  l('Gestión de activos', 'Gestió d’actius', 'Asset management'),
  l('Riesgo y finanzas cuantitativas', 'Risc i finances quantitatives', 'Risk & quantitative finance'),
  l('Ingeniería y tecnología', 'Enginyeria i tecnologia', 'Engineering & technology'),
  l('Ciencia de datos', 'Ciència de dades', 'Data science'),
  l('Economía y filosofía', 'Economia i filosofia', 'Economics & philosophy'),
]

export const education = [
  {
    period: '2024 —', status: 'current' as const, institution: profile.university,
    title: l('Grado en Ingeniería Agroalimentaria', 'Grau en Enginyeria Agroalimentària', 'BSc in Agri-food Engineering'),
    detail: l('Tercer curso · Especialización en Industrias Agroalimentarias', 'Tercer curs · Especialització en Indústries Agroalimentàries', 'Third year · Specialisation in Agri-food Industries'),
    summary: l('Matemáticas, estadística, química, tecnologías de producción, procesos industriales e interpretación de datos.', 'Matemàtiques, estadística, química, tecnologies de producció, processos industrials i interpretació de dades.', 'Mathematics, statistics, chemistry, production technology, industrial processes and data interpretation.'),
  },
  {
    period: '2022 — 2024', status: 'done' as const, institution: 'Institut Manuel Raspall',
    title: l('Bachillerato científico', 'Batxillerat científic', 'Science Baccalaureate'),
    detail: l('Itinerario científico', 'Itinerari científic', 'Science track'),
    summary: l('Pensamiento matemático, análisis de datos y resolución de problemas.', 'Pensament matemàtic, anàlisi de dades i resolució de problemes.', 'Mathematical thinking, data analysis and problem-solving.'),
  },
  {
    period: '2018 — 2022', status: 'done' as const, institution: 'Institut Manuel Raspall',
    title: l('Educación secundaria', 'Educació secundària', 'Secondary education'),
    detail: l('Bases académicas', 'Bases acadèmiques', 'Academic foundations'),
    summary: l('Formación general y primeros intereses científicos y tecnológicos.', 'Formació general i primers interessos científics i tecnològics.', 'General education and early interests in science and technology.'),
  },
]

export const experience = {
  title: l('Experiencia en empresa inmobiliaria familiar', 'Experiència en empresa immobiliària familiar', 'Experience in a family real estate business'),
  duration: l('Dos años de experiencia', 'Dos anys d’experiència', 'Two years of experience'),
  details: [
    l('Captación y atención de clientes, presentación de inmuebles y seguimiento de operaciones.', 'Captació i atenció de clients, presentació d’immobles i seguiment d’operacions.', 'Client acquisition and support, property presentations and transaction follow-up.'),
    l('Gestión documental, mantenimiento de bases de datos y producción de contenido audiovisual comercial.', 'Gestió documental, manteniment de bases de dades i producció de contingut audiovisual comercial.', 'Document management, database maintenance and commercial audiovisual production.'),
  ],
}

export const financialExams = [
  {
    name: 'CFA® Program Level I', institution: 'CFA Institute',
    status: l('Candidato', 'Candidat', 'Candidate'),
  },
  {
    name: 'MiFID II', institution: 'Universidad Carlos III de Madrid',
    status: l('Resultado pendiente', 'Resultat pendent', 'Result pending'),
    description: l('Examen realizado el 4 de diciembre de 2026.', 'Examen realitzat el 4 de desembre de 2026.', 'Exam taken on 4 December 2026.'),
  },
]

export const boatingLicence = {
  title: l('Licencia náutica', 'Llicència nàutica', 'Boating licence'),
  institution: 'Escola de Navegació de Barcelona',
  year: 2023,
}

export const categories = {
  ai: l('Inteligencia artificial', 'Intel·ligència artificial', 'Artificial intelligence'),
  data: l('Ciencia de datos', 'Ciència de dades', 'Data science'),
  business: l('Negocio', 'Negoci', 'Business'),
  finance: l('Finanzas', 'Finances', 'Finance'),
  investment: l('Inversión', 'Inversió', 'Investing'),
}

export type Credential = {
  id: string
  title: Copy
  category: keyof typeof categories
  date: string
  hours?: number
  modules?: number
  issuer?: string
  partner?: string
  audiovisual?: boolean
  diploma?: { pdf: string; preview?: string }
}

function publishedDiploma(slug: string): NonNullable<Credential['diploma']> {
  return { pdf: `/diplomas/${slug}.pdf`, preview: `/diplomas/${slug}.webp` }
}

export const issuer = 'Santander Open Academy'
export const credentials: Credential[] = [
  { id: 'chatgpt', title: l('ChatGPT Fundamentals', 'ChatGPT Fundamentals', 'ChatGPT Fundamentals'), category: 'ai', date: '2025-02-10', hours: 8, modules: 2, diploma: publishedDiploma('chatgpt-fundamentals') },
  { id: 'data-science', title: l('Introduction to Data Science', 'Introduction to Data Science', 'Introduction to Data Science'), category: 'data', date: '2026-02-06', hours: 6, modules: 2, partner: 'IE University', diploma: publishedDiploma('introduction-to-data-science') },
  { id: 'ecommerce', title: l('E-Commerce y gestión comercial', 'Comerç electrònic i gestió comercial', 'E-commerce and commercial management'), category: 'business', date: '2025-02-05', hours: 6, modules: 2, partner: 'IE University', diploma: publishedDiploma('e-commerce-y-gestion-comercial') },
  { id: 'generative-ai', title: l('Generative AI', 'Generative AI', 'Generative AI'), category: 'ai', date: '2025-02-05', hours: 8, modules: 2, partner: 'MIT Professional Education', audiovisual: true, diploma: publishedDiploma('generative-ai') },
  { id: 'google-ai', title: l('Google: Artificial intelligence and productivity', 'Google: Artificial intelligence and productivity', 'Google: Artificial intelligence and productivity'), category: 'ai', date: '2025-03-09', hours: 2, modules: 2, partner: 'Google', diploma: publishedDiploma('google-ai-and-productivity') },
  { id: 'investor', title: l('El camino del inversor: método, fundamentos de inversión y riesgo', 'El camí de l’inversor: mètode, fonaments d’inversió i risc', 'The investor’s path: method, investment fundamentals and risk'), category: 'investment', date: '2026-06-11', hours: 8, modules: 2, diploma: publishedDiploma('el-camino-del-inversor') },
  { id: 'careers-in-finance', title: l('Careers in Finance', 'Careers in Finance', 'Careers in Finance'), category: 'finance', date: '2026-12-06', issuer: 'Corporate Finance Institute', diploma: publishedDiploma('careers-in-finance') },
  {
    id: 'bank-of-america-global-markets',
    title: l('Global Markets Sales and Trading Analyst Job Simulation', 'Global Markets Sales and Trading Analyst Job Simulation', 'Global Markets Sales and Trading Analyst Job Simulation'),
    category: 'finance', date: '2026-12-06', issuer: 'Bank of America · Forage',
    diploma: publishedDiploma('bank-of-america-global-markets'),
  },
]

export const featured = {
  name: 'Finding Alpha', repo: 'alpha', url: 'https://github.com/FufuPauu/alpha',
  description: l('Proyecto personal que explora herramientas y metodologías para el análisis de inversiones mediante programación, matemáticas y finanzas.', 'Projecte personal que explora eines i metodologies per a l’anàlisi d’inversions amb programació, matemàtiques i finances.', 'A personal project exploring tools and methods for investment analysis through programming, mathematics and finance.'),
}

export const research = {
  areas: [
    l('Valoraciones DCF', 'Valoracions DCF', 'DCF valuations'),
    l('Análisis fundamental', 'Anàlisi fonamental', 'Fundamental analysis'),
    l('Tesis de inversión', 'Tesis d’inversió', 'Investment theses'),
    l('Estudios sectoriales', 'Estudis sectorials', 'Sector studies'),
    l('Macroeconomía', 'Macroeconomia', 'Macroeconomics'),
    l('Asignación de activos', 'Assignació d’actius', 'Asset allocation'),
    l('Gestión del riesgo', 'Gestió del risc', 'Risk management'),
    l('Renta fija y variable', 'Renda fixa i variable', 'Fixed income & equities'),
  ],
  entries: [] as { title: Copy; summary: Copy; href: string }[],
}

export const articles: { title: Copy; summary: Copy; href: string }[] = []
