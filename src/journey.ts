import { l, type Copy } from './content'
import type { journeyMedia } from './journey-media'

export const statusLabels = {
  done: l('Completado', 'Completat', 'Completed'),
  current: l('En curso', 'En curs', 'In progress'),
  future: l('Objetivo', 'Objectiu', 'Goal'),
}

interface Chapter {
  media: keyof typeof journeyMedia
  period: Copy
  title: Copy
  chapter: Copy
  status: keyof typeof statusLabels
  body: Copy[]
  interests?: Copy[]
}

const year = (value: string) => l(value, value, value)

export const journey: Chapter[] = [
  {
    media: '2006-beginning', period: year('2006'), status: 'done',
    chapter: l('El comienzo', 'El començament', 'The Beginning'),
    title: l('El inicio de una historia', 'L’inici d’una història', 'The start of a story'),
    body: [l(
      'Nací en 2006 en una etapa marcada por la transformación tecnológica, la globalización y el cambio económico. Con el tiempo, mi curiosidad por comprender el entorno se convertiría en uno de los principales motores de mi desarrollo personal.',
      'Vaig néixer el 2006 en una etapa marcada per la transformació tecnològica, la globalització i el canvi econòmic. Amb el temps, la curiositat per entendre el meu entorn es convertiria en un dels principals motors del meu desenvolupament personal.',
      'I was born in 2006, during a period of technological transformation, globalisation and economic change. Over time, curiosity about the world around me became one of the main drivers of my personal development.',
    )],
  },
  {
    media: 'building-character', period: l('Infancia y adolescencia', 'Infància i adolescència', 'Childhood & adolescence'), status: 'done',
    chapter: l('Forjar el carácter', 'Forjar el caràcter', 'Building Character'),
    title: l('Disciplina, responsabilidad y perseverancia', 'Disciplina, responsabilitat i perseverança', 'Discipline, responsibility and perseverance'),
    body: [l(
      'Durante mi infancia y adolescencia, la equitación y el deporte ocuparon un lugar importante en mi vida. Estas disciplinas me enseñaron el valor de la constancia, la responsabilidad, el autocontrol y la paciencia.',
      'Durant la infància i l’adolescència, l’equitació i l’esport van ocupar un lloc important en la meva vida. Aquestes disciplines em van ensenyar el valor de la constància, la responsabilitat, l’autocontrol i la paciència.',
      'Horse riding and sport were an important part of my childhood and adolescence. They taught me consistency, responsibility, self-control and patience.',
    ), l(
      'Aprendí que el progreso no siempre es inmediato y que los resultados suelen ser consecuencia de pequeños esfuerzos acumulados durante largos periodos.',
      'Vaig aprendre que el progrés no sempre és immediat i que els resultats acostumen a sorgir de petits esforços acumulats al llarg del temps.',
      'I learnt that progress takes time and that results often come from small efforts sustained over long periods.',
    )],
  },
  {
    media: 'academic-foundations', period: year('2018–2022'), status: 'done',
    chapter: l('Construir las bases', 'Construir les bases', 'Building the Foundations'),
    title: l('Educación y pensamiento crítico', 'Educació i pensament crític', 'Education and critical thinking'),
    body: [l(
      'Durante mi educación secundaria en el Institut Manuel Raspall, fui construyendo las bases académicas que orientarían mi formación hacia el ámbito científico y tecnológico. La curiosidad por entender el porqué de las cosas comenzó a adquirir un papel cada vez más relevante en mi forma de aprender.',
      'Durant l’educació secundària a l’Institut Manuel Raspall, vaig construir les bases acadèmiques que orientarien la meva formació cap a l’àmbit científic i tecnològic. La curiositat per entendre el perquè de les coses va anar guanyant pes en la meva manera d’aprendre.',
      'At the Institut Manuel Raspall, I built the academic foundations that would lead me towards science and technology. Asking why things work the way they do became an increasingly important part of how I learnt.',
    )],
  },
  {
    media: 'discovering-finance', period: year('2022'), status: 'done',
    chapter: l('Descubrir el mundo de las finanzas', 'Descobrir el món de les finances', 'Discovering the World of Finance'),
    title: l('El descubrimiento de los mercados financieros', 'El descobriment dels mercats financers', 'Discovering financial markets'),
    body: [l(
      'Alrededor de los 15–16 años comencé a interesarme de manera independiente por los mercados financieros y el funcionamiento de la economía. Lo que empezó como curiosidad evolucionó hacia un proceso de aprendizaje continuo sobre inversión, valoración de activos, comportamiento empresarial y asignación del capital.',
      'Cap als 15–16 anys em vaig començar a interessar de manera independent pels mercats financers i el funcionament de l’economia. La curiositat es va convertir en un procés d’aprenentatge continu sobre inversió, valoració d’actius, comportament empresarial i assignació del capital.',
      'Around the age of 15 or 16, I began exploring financial markets and the economy on my own. Curiosity grew into an ongoing study of investing, asset valuation, corporate behaviour and capital allocation.',
    ), l(
      'Con el tiempo comprendí que invertir también exige entender negocios, incentivos, riesgos, ciclos económicos y comportamiento humano.',
      'Amb el temps vaig comprendre que invertir també exigeix entendre negocis, incentius, riscos, cicles econòmics i comportament humà.',
      'Over time, I came to understand how businesses, incentives, risk, economic cycles and human behaviour inform investment decisions.',
    )],
  },
  {
    media: 'scientific-mindset', period: year('2022–2024'), status: 'done',
    chapter: l('Desarrollar una mentalidad científica', 'Desenvolupar una mentalitat científica', 'Developing a Scientific Mindset'),
    title: l('Bachillerato científico', 'Batxillerat científic', 'Science Baccalaureate'),
    body: [l(
      'Elegí el itinerario científico en el Institut Manuel Raspall para profundizar en el conocimiento matemático y científico. Esta etapa contribuyó a desarrollar una forma de pensamiento estructurada, basada en la lógica, la interpretación de datos y la resolución de problemas. Paralelamente, continué ampliando mis conocimientos financieros de manera autodidacta.',
      'Vaig triar l’itinerari científic a l’Institut Manuel Raspall per aprofundir en matemàtiques i ciència. Aquesta etapa em va ajudar a desenvolupar un pensament estructurat, basat en la lògica, la interpretació de dades i la resolució de problemes. En paral·lel, vaig continuar ampliant els meus coneixements financers de manera autodidacta.',
      'I chose the science track at the Institut Manuel Raspall to deepen my understanding of mathematics and science. It helped me develop a structured approach based on logic, data interpretation and problem-solving. In parallel, I continued studying finance independently.',
    )],
  },
  {
    media: 'navigation', period: year('2023'), status: 'done',
    chapter: l('Explorar nuevos horizontes', 'Explorar nous horitzons', 'Exploring New Horizons'),
    title: l('Navegación y autonomía', 'Navegació i autonomia', 'Sailing and independence'),
    body: [l(
      'Obtuve mi licencia náutica a través de la Escola de Navegació de Barcelona. Para mí, la navegación combina conocimiento técnico, planificación, responsabilidad y adaptación a condiciones cambiantes. Son principios que también aplico a la ingeniería, la inversión y la toma de decisiones.',
      'Vaig obtenir la llicència nàutica a l’Escola de Navegació de Barcelona. Per a mi, navegar combina coneixement tècnic, planificació, responsabilitat i adaptació a condicions canviants. Són principis que també aplico a l’enginyeria, la inversió i la presa de decisions.',
      'I obtained my boating licence through the Escola de Navegació de Barcelona. Navigation combines technical knowledge, planning, responsibility and adaptation to changing conditions. I apply the same principles to engineering, investing and decision-making.',
    )],
  },
  {
    media: 'engineering', period: year('2024'), status: 'current',
    chapter: l('Formarme como ingeniero', 'Formar-me com a enginyer', 'Becoming an Engineer'),
    title: l('Universitat de Girona', 'Universitat de Girona', 'Universitat de Girona'),
    body: [l(
      'Inicié el Grado en Ingeniería Agroalimentaria para adquirir una sólida formación científica, tecnológica y cuantitativa. Mis estudios abarcan matemáticas, estadística, química, tecnologías de producción, procesos industriales e interpretación de datos.',
      'Vaig començar el Grau en Enginyeria Agroalimentària per adquirir una formació científica, tecnològica i quantitativa sòlida. Els estudis inclouen matemàtiques, estadística, química, tecnologies de producció, processos industrials i interpretació de dades.',
      'I started a degree in Agri-food Engineering to establish a strong scientific, technological and quantitative foundation. My studies cover mathematics, statistics, chemistry, production technology, industrial processes and data interpretation.',
    ), l(
      'La ingeniería me proporciona herramientas para comprender sistemas complejos, identificar restricciones, optimizar procesos y evaluar alternativas de manera estructurada.',
      'L’enginyeria em dona eines per entendre sistemes complexos, identificar restriccions, optimitzar processos i avaluar alternatives de manera estructurada.',
      'Engineering gives me tools to understand complex systems, identify constraints, improve processes and assess alternatives systematically.',
    )],
  },
  {
    media: 'real-business', period: l('Experiencia profesional', 'Experiència professional', 'Professional experience'), status: 'done',
    chapter: l('Aprender de un negocio real', 'Aprendre d’un negoci real', 'Learning from Real Business'),
    title: l('Del conocimiento a la práctica', 'Del coneixement a la pràctica', 'Putting knowledge into practice'),
    body: [l(
      'Durante dos años he adquirido experiencia en una empresa inmobiliaria familiar, participando en actividades comerciales, operativas y de comunicación digital. Mis responsabilidades han incluido la captación y atención de clientes, la presentación de inmuebles, el seguimiento de operaciones, la gestión documental y el mantenimiento de bases de datos.',
      'Durant dos anys he adquirit experiència en una empresa immobiliària familiar, participant en tasques comercials, operatives i de comunicació digital. Les meves responsabilitats han inclòs la captació i l’atenció de clients, la presentació d’immobles, el seguiment d’operacions, la gestió documental i el manteniment de bases de dades.',
      'I gained two years of experience in a family real estate business, contributing to sales, operations and digital communications. My work included client acquisition and support, property presentations, transaction follow-up, document management and database maintenance.',
    ), l(
      'También he participado en la conceptualización, grabación, edición y producción de contenido audiovisual comercial. Esta experiencia me permitió conocer el funcionamiento de un negocio, entender al cliente y convertir el conocimiento en soluciones prácticas.',
      'També he participat en la conceptualització, l’enregistrament, l’edició i la producció de contingut audiovisual comercial. Aquesta experiència em va permetre entendre el funcionament d’un negoci, conèixer el client i convertir el coneixement en solucions pràctiques.',
      'I also helped develop concepts, film, edit and produce commercial audiovisual content. This gave me a first-hand understanding of how a business operates, how to understand clients and how to turn knowledge into practical solutions.',
    )],
  },
  {
    media: 'technology', period: year('2025'), status: 'done',
    chapter: l('Incorporar la tecnología', 'Incorporar la tecnologia', 'Embracing Technology'),
    title: l('Inteligencia artificial y transformación digital', 'Intel·ligència artificial i transformació digital', 'AI and digital transformation'),
    body: [l(
      'Comencé a complementar mi formación con cursos de inteligencia artificial generativa, productividad digital, comercio electrónico y herramientas tecnológicas. La programación, el análisis de datos y la IA se han convertido en instrumentos para ampliar mi capacidad de análisis, automatizar procesos y desarrollar soluciones propias.',
      'Vaig començar a complementar la meva formació amb cursos d’intel·ligència artificial generativa, productivitat digital, comerç electrònic i eines tecnològiques. La programació, l’anàlisi de dades i la IA s’han convertit en eines per ampliar la meva capacitat d’anàlisi, automatitzar processos i desenvolupar solucions pròpies.',
      'I began complementing my studies with courses in generative AI, digital productivity, e-commerce and technology. Programming, data analysis and AI have become tools I use to extend my analytical capabilities, automate processes and develop my own solutions.',
    ), l(
      'Me interesa comprender cómo estas herramientas pueden transformar la productividad y la toma de decisiones.',
      'M’interessa comprendre com aquestes eines poden transformar la productivitat i la presa de decisions.',
      'I am interested in understanding how these tools can change productivity and decision-making.',
    )],
  },
  {
    media: 'engineering-and-finance', period: year('2026'), status: 'current',
    chapter: l('Donde la ingeniería encuentra las finanzas', 'On l’enginyeria es troba amb les finances', 'Where Engineering Meets Finance'),
    title: l('Construyendo un perfil multidisciplinar', 'Construint un perfil multidisciplinari', 'Building a multidisciplinary profile'),
    body: [l(
      'Con 20 años, curso tercero de Ingeniería Agroalimentaria mientras continúo desarrollando mi formación financiera de manera independiente. He ampliado mi formación con cursos de ciencia de datos y fundamentos de inversión. También me presenté al examen MiFID II y empecé a estudiar el temario del nivel I del CFA® Program.',
      'Amb 20 anys, curso tercer d’Enginyeria Agroalimentària mentre continuo formant-me en finances de manera independent. He ampliat els estudis amb cursos de ciència de dades i fonaments d’inversió. També em vaig presentar a l’examen MiFID II i vaig començar a estudiar el temari del nivell I del CFA® Program.',
      'At 20, I am in my third year of Agri-food Engineering and continue to study finance independently. I have taken courses in data science and investing fundamentals. I also sat the MiFID II exam and began studying the CFA® Program Level I curriculum.',
    )],
    interests: [
      l('Análisis fundamental', 'Anàlisi fonamental', 'Fundamental analysis'),
      l('Flujos de caja descontados', 'Fluxos de caixa descomptats', 'Discounted cash flows'),
      l('Renta variable y fija', 'Renda variable i fixa', 'Equities and fixed income'),
      l('Construcción de carteras', 'Construcció de carteres', 'Portfolio construction'),
      l('Modelización financiera', 'Modelització financera', 'Financial modelling'),
      l('Macro y microeconomía', 'Macro i microeconomia', 'Macro and microeconomics'),
      l('Métodos cuantitativos y estocásticos', 'Mètodes quantitatius i estocàstics', 'Quantitative and stochastic methods'),
      l('Gestión del riesgo', 'Gestió del risc', 'Risk management'),
      l('IA aplicada al análisis', 'IA aplicada a l’anàlisi', 'AI for analysis'),
      l('Riesgo climático y de materias primas', 'Risc climàtic i de primeres matèries', 'Climate and commodity risk'),
    ],
  },
  {
    media: 'finding-alpha', period: year('2026'), status: 'current',
    chapter: l('Construir y aprender', 'Construir i aprendre', 'Building, Not Just Learning'),
    title: l('De las ideas a los proyectos', 'De les idees als projectes', 'From ideas to projects'),
    body: [l(
      'Mi interés por conectar programación, matemáticas y finanzas me ha llevado a desarrollar proyectos personales orientados al análisis financiero. Entre ellos destaca Finding Alpha, centrado en explorar herramientas y metodologías de análisis de inversiones.',
      'L’interès per connectar programació, matemàtiques i finances m’ha portat a desenvolupar projectes personals d’anàlisi financera. Entre ells destaca Finding Alpha, centrat a explorar eines i metodologies d’anàlisi d’inversions.',
      'My interest in connecting programming, mathematics and finance led me to build personal projects for financial analysis. Finding Alpha explores tools and methodologies for investment analysis.',
    ), l(
      'Mi objetivo es seguir construyendo soluciones que conviertan conceptos financieros y matemáticos en herramientas prácticas, transparentes y accesibles.',
      'El meu objectiu és seguir construint solucions que converteixin conceptes financers i matemàtics en eines pràctiques, transparents i accessibles.',
      'I aim to keep building practical, transparent and accessible tools from financial and mathematical concepts.',
    )],
  },
  {
    media: 'paragliding', period: l('Actualidad', 'Actualitat', 'Present'), status: 'current',
    chapter: l('Parapente', 'Parapent', 'Paragliding'),
    title: l('Autonomía en vuelo', 'Autonomia en vol', 'Flying independently'),
    body: [l(
      'Practico parapente y ya tengo autonomía en vuelo. Volar en montaña me gusta por la atención que exige a las condiciones, al terreno y a las decisiones de cada momento.',
      'Practico el parapent i ja tinc autonomia en vol. M’agrada volar a la muntanya per l’atenció que exigeix a les condicions, al terreny i a les decisions de cada moment.',
      'I paraglide and can now fly independently. I enjoy mountain flying for the attention it demands to conditions, terrain and decisions in the moment.',
    )],
  },
  {
    media: 'next-chapter', period: l('2027 en adelante', 'A partir de 2027', '2027 and beyond'), status: 'future',
    chapter: l('El próximo capítulo', 'El proper capítol', 'The Next Chapter'),
    title: l('Una trayectoria por construir', 'Una trajectòria per construir', 'A path still taking shape'),
    body: [l(
      'Mi siguiente objetivo es incorporar experiencia profesional en análisis financiero, gestión de activos, valoración empresarial y gestión del riesgo. Quiero aprovechar mi formación en ingeniería para comprender la economía real, los modelos de negocio industriales, los riesgos operativos y la relación entre la actividad productiva y los mercados financieros.',
      'El meu objectiu següent és adquirir experiència professional en anàlisi financera, gestió d’actius, valoració empresarial i gestió del risc. Vull aprofitar la formació en enginyeria per entendre l’economia real, els models de negoci industrials, els riscos operatius i la relació entre l’activitat productiva i els mercats financers.',
      'My next goal is to gain professional experience in financial analysis, asset management, business valuation and risk management. I want to use my engineering background to understand the real economy, industrial business models, operational risks and the connection between productive activity and financial markets.',
    ), l(
      'A largo plazo, aspiro a desarrollar una carrera profesional caracterizada por la independencia intelectual, la excelencia analítica, el aprendizaje permanente y la responsabilidad en la toma de decisiones.',
      'A llarg termini, aspiro a desenvolupar una carrera professional definida per la independència intel·lectual, l’excel·lència analítica, l’aprenentatge permanent i la responsabilitat en la presa de decisions.',
      'Over the long term, I aspire to a career defined by independent thinking, analytical excellence, lifelong learning and responsible decision-making.',
    )],
  },
]
