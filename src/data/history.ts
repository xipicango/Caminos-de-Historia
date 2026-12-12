import type { CharacterEpisode } from "@/data/episodes";
import { createYoungMidshipman } from "@/data/youngMidshipman";

export type PeriodId = "antiguedad" | "edad-media" | "edad-moderna" | "edad-contemporanea";

export type CharacterId =
  | "viriato"
  | "seneca"
  | "don-pelayo"
  | "el-cid"
  | "elcano"
  | "carlos-i"
  | "blas-de-lezo"
  | "proximo-reto";

export type AttributeId =
  | "ingenio"
  | "estrategia"
  | "perseverancia"
  | "liderazgo"
  | "curiosidad"
  | "valentia";

export interface HistoricalPeriod {
  id: PeriodId;
  title: string;
  range: string;
  marker: string;
}

export interface HistoricalAsset {
  id: string;
  type: "illustration" | "map" | "painting" | "ai-recreation" | "political-map" | "military-map";
  title: string;
  description: string;
  sourceStatus: "prototype" | "historical-source-ready";
}

export interface UnlockRequirement {
  type: "character-completed" | "xp" | "period-start";
  characterId?: CharacterId;
  xp?: number;
  label: string;
}

export interface Reward {
  type: "xp" | "unlock" | "badge";
  value?: number;
  unlockCharacterId?: CharacterId;
  label: string;
}

export interface AttributeDefinition {
  id: AttributeId;
  label: string;
  description: string;
}

export interface AttributeScore {
  id: AttributeId;
  value: number;
}

export interface MapPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  role: "city" | "fort" | "defense" | "attacker" | "sea";
  note: string;
}

export interface MapRoute {
  id: string;
  label: string;
  from: string;
  to: string;
  type: "advance" | "defense" | "supply";
  note: string;
}

export interface BattleMapData {
  id: string;
  title: string;
  subtitle: string;
  terrainLabels: Array<{ id: string; label: string; x: number; y: number }>;
  points: MapPoint[];
  routes: MapRoute[];
  layers: Array<{ id: string; label: string; type: "terrain" | "defenses" | "attack" | "routes" }>;
}

export interface DecisionOption {
  id: string;
  label: string;
  principle: string;
  feedback: string;
  recommended: boolean;
}

export interface QuizAnswer {
  id: string;
  label: string;
  correct: boolean;
  feedback: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  xp: number;
  answers: QuizAnswer[];
}

export type ChapterKind = "context" | "decision" | "map" | "strategy" | "consequences" | "lesson" | "quiz";

export interface BaseChapter {
  id: string;
  number: number;
  kind: ChapterKind;
  title: string;
  narrativeStep:
    | "contexto histórico"
    | "problema"
    | "decisiones"
    | "solución"
    | "consecuencias"
    | "lección"
    | "reto";
  shortTitle: string;
}

export interface ContextChapter extends BaseChapter {
  kind: "context";
  year: string;
  paragraphs: string[];
  highlights: string[];
  asset: HistoricalAsset;
}

export interface DecisionChapter extends BaseChapter {
  kind: "decision";
  problem: string;
  prompt: string;
  options: DecisionOption[];
}

export interface MapChapter extends BaseChapter {
  kind: "map";
  intro: string;
  map: BattleMapData;
}

export interface StrategyChapter extends BaseChapter {
  kind: "strategy";
  intro: string;
  concepts: Array<{ id: string; title: string; body: string; attributeId: AttributeId }>;
}

export interface ConsequencesChapter extends BaseChapter {
  kind: "consequences";
  intro: string;
  outcomes: Array<{ id: string; title: string; body: string }>;
}

export interface LessonChapter extends BaseChapter {
  kind: "lesson";
  conclusion: string;
  attributes: AttributeScore[];
}

export interface QuizChapter extends BaseChapter {
  kind: "quiz";
  intro: string;
  questions: QuizQuestion[];
}

export type CharacterChapter =
  | ContextChapter
  | DecisionChapter
  | MapChapter
  | StrategyChapter
  | ConsequencesChapter
  | LessonChapter
  | QuizChapter;

export interface HistoricalCharacter {
  id: CharacterId;
  name: string;
  periodId: PeriodId;
  years: string;
  role: string;
  oneLine: string;
  playable: boolean;
  cover: {
    title: string;
    subtitle: string;
    dates: string;
    role: string;
    cta: string;
  };
  unlockRequirement?: UnlockRequirement;
  rewards: Reward[];
  attributes: AttributeScore[];
  chapters: CharacterChapter[];
  episodes: CharacterEpisode[];
  nextCharacterId?: CharacterId;
}

export type TimelineEntry =
  | { type: "period"; id: PeriodId }
  | { type: "character"; id: CharacterId };

export const XP_RULES = {
  quizCorrect: 20,
  characterCompletion: 50,
  levelStep: 100,
};
export const EPISODE_COMPLETION_XP = Math.round(XP_RULES.characterCompletion / 2);


export const ATTRIBUTE_DEFINITIONS: Record<AttributeId, AttributeDefinition> = {
  ingenio: {
    id: "ingenio",
    label: "Ingenio",
    description: "Encontrar una salida cuando el camino fácil no funciona.",
  },
  estrategia: {
    id: "estrategia",
    label: "Estrategia",
    description: "Pensar antes de actuar y usar bien los recursos disponibles.",
  },
  perseverancia: {
    id: "perseverancia",
    label: "Perseverancia",
    description: "Seguir intentándolo aunque el reto parezca difícil.",
  },
  liderazgo: {
    id: "liderazgo",
    label: "Liderazgo",
    description: "Ayudar a un grupo a tomar decisiones y avanzar unido.",
  },
  curiosidad: {
    id: "curiosidad",
    label: "Curiosidad",
    description: "Hacer preguntas para entender mejor el pasado.",
  },
  valentia: {
    id: "valentia",
    label: "Valentía",
    description: "Actuar con cuidado aunque exista miedo o incertidumbre.",
  },
};

export const PERIODS: Record<PeriodId, HistoricalPeriod> = {
  antiguedad: {
    id: "antiguedad",
    title: "ANTIGÜEDAD",
    range: "Antes del siglo V",
    marker: "Pueblos, Roma e Hispania",
  },
  "edad-media": {
    id: "edad-media",
    title: "EDAD MEDIA",
    range: "Siglos V–XV",
    marker: "Reinos, fronteras y convivencia",
  },
  "edad-moderna": {
    id: "edad-moderna",
    title: "EDAD MODERNA",
    range: "Siglos XV–XVIII",
    marker: "Navegación, imperios y reformas",
  },
  "edad-contemporanea": {
    id: "edad-contemporanea",
    title: "EDAD CONTEMPORÁNEA",
    range: "Siglo XIX en adelante",
    marker: "Cambios políticos y sociales",
  },
};

export const CARTAGENA_1741_MAP: BattleMapData = {
  id: "cartagena-1741",
  title: "Defensa de Cartagena de Indias",
  subtitle: "Mapa educativo estilizado, no reproducción exacta",
  terrainLabels: [
    { id: "caribe", label: "Mar Caribe", x: 18, y: 18 },
    { id: "bahia", label: "Bahía", x: 48, y: 34 },
    { id: "ciudad", label: "Cartagena", x: 68, y: 43 },
  ],
  points: [
    {
      id: "cartagena",
      label: "Cartagena",
      x: 69,
      y: 43,
      role: "city",
      note: "Ciudad que se debía proteger.",
    },
    {
      id: "san-felipe",
      label: "San Felipe",
      x: 60,
      y: 38,
      role: "fort",
      note: "Fortificación clave para controlar el avance.",
    },
    {
      id: "bocachica",
      label: "Bocachica",
      x: 34,
      y: 49,
      role: "defense",
      note: "Entrada estrecha que favorecía la defensa.",
    },
    {
      id: "flota",
      label: "Flota atacante",
      x: 18,
      y: 34,
      role: "attacker",
      note: "Una gran expedición se acerca por mar.",
    },
    {
      id: "costa",
      label: "Costa y pantanos",
      x: 50,
      y: 52,
      role: "sea",
      note: "El terreno dificulta moverse con rapidez.",
    },
  ],
  routes: [
    {
      id: "ruta-mar",
      label: "Avance naval",
      from: "flota",
      to: "bocachica",
      type: "advance",
      note: "La entrada por mar debía superar defensas y pasos estrechos.",
    },
    {
      id: "ruta-ciudad",
      label: "Presión hacia la ciudad",
      from: "bocachica",
      to: "san-felipe",
      type: "advance",
      note: "Cada avance acercaba el peligro a Cartagena.",
    },
    {
      id: "linea-defensa",
      label: "Línea defensiva",
      from: "san-felipe",
      to: "cartagena",
      type: "defense",
      note: "Las defensas coordinadas protegen la ciudad.",
    },
  ],
  layers: [
    { id: "terrain", label: "Terreno", type: "terrain" },
    { id: "defenses", label: "Defensas", type: "defenses" },
    { id: "attack", label: "Fuerza atacante", type: "attack" },
    { id: "routes", label: "Rutas", type: "routes" },
  ],
};

const blasChapters: CharacterChapter[] = [
  {
    id: "contexto",
    number: 1,
    kind: "context",
    title: "CAPÍTULO 1 — CONTEXTO",
    narrativeStep: "contexto histórico",
    shortTitle: "Contexto",
    year: "1741",
    paragraphs: [
      "Cartagena de Indias era una ciudad muy importante del Caribe. Por allí pasaban rutas comerciales, noticias y decisiones que conectaban continentes.",
      "España y Gran Bretaña competían por controlar rutas y puertos. Una gran expedición británica intentó tomar Cartagena para ganar ventaja en el Caribe.",
      "Blas de Lezo estaba al mando de la defensa. Tenía menos recursos, pero conocía el valor del terreno, las fortificaciones y la coordinación.",
    ],
    highlights: ["Puerto estratégico", "Defensa con menos recursos", "Decisiones bajo presión"],
    asset: {
      id: "context-map-caribe",
      type: "map",
      title: "Caribe y Cartagena",
      description: "Mapa contextual estilizado de la zona del conflicto.",
      sourceStatus: "prototype",
    },
  },
  {
    id: "problema",
    number: 2,
    kind: "decision",
    title: "CAPÍTULO 2 — EL PROBLEMA",
    narrativeStep: "problema",
    shortTitle: "El problema",
    problem:
      "Una enorme fuerza enemiga se acerca a Cartagena. Blas de Lezo debe defender la ciudad teniendo menos recursos.",
    prompt: "¿QUÉ HARÍAS TÚ?",
    options: [
      {
        id: "ataque-frontal",
        label: "Salir al mar y buscar un choque directo",
        principle: "Comparar fuerzas antes de actuar",
        feedback:
          "Puede parecer valiente, pero si tienes menos recursos, un choque directo puede dejarte sin defensa. La estrategia empieza midiendo riesgos.",
        recommended: false,
      },
      {
        id: "defensa-terreno",
        label: "Usar pasos estrechos, fuertes y terreno a favor",
        principle: "Convertir el entorno en aliado",
        feedback:
          "Buena decisión estratégica. Si el rival es más numeroso, obligarle a avanzar por zonas difíciles reduce su ventaja y te da tiempo para coordinarte.",
        recommended: true,
      },
      {
        id: "esperar",
        label: "Esperar sin mover defensas hasta ver qué ocurre",
        principle: "Prepararse antes del momento crítico",
        feedback:
          "Observar ayuda, pero esperar demasiado puede regalar la iniciativa. En un reto grande conviene preparar un plan flexible desde el principio.",
        recommended: false,
      },
    ],
  },
  {
    id: "mapa-militar",
    number: 3,
    kind: "map",
    title: "CAPÍTULO 3 — MAPA MILITAR",
    narrativeStep: "decisiones",
    shortTitle: "Mapa militar",
    intro:
      "Este mapa muestra la situación como si fuera una mesa de estrategia: ciudad, fortificaciones, rutas de avance y puntos que ayudan a entender las decisiones.",
    map: CARTAGENA_1741_MAP,
  },
  {
    id: "estrategia",
    number: 4,
    kind: "strategy",
    title: "CAPÍTULO 4 — LA ESTRATEGIA",
    narrativeStep: "solución",
    shortTitle: "La estrategia",
    intro:
      "Blas de Lezo no necesitaba ser más fuerte en todo. Necesitaba elegir dónde resistir, cómo ganar tiempo y cómo hacer que cada recurso contara.",
    concepts: [
      {
        id: "fortificaciones",
        title: "Fortificaciones",
        body: "Los fuertes no eran solo muros: organizaban la defensa y obligaban al atacante a avanzar con más cuidado.",
        attributeId: "estrategia",
      },
      {
        id: "terreno",
        title: "Terreno",
        body: "Canales, entradas estrechas y zonas difíciles podían convertir una desventaja numérica en un reto más equilibrado.",
        attributeId: "ingenio",
      },
      {
        id: "resistencia",
        title: "Resistencia",
        body: "Mantener la coordinación bajo presión ayudaba a tomar decisiones paso a paso, sin dejarse llevar por el miedo.",
        attributeId: "perseverancia",
      },
    ],
  },
  {
    id: "consecuencias",
    number: 5,
    kind: "consequences",
    title: "CAPÍTULO 5 — LAS CONSECUENCIAS",
    narrativeStep: "consecuencias",
    shortTitle: "Las consecuencias",
    intro:
      "La gran expedición británica no logró tomar Cartagena. Así terminó la historia del asedio de 1741.",
    outcomes: [
      { id: "asedio-fracasa", title: "El asedio fracasa", body: "Tras el asalto rechazado en San Lázaro, los británicos no consiguieron entrar en la ciudad." },
      { id: "enfermedad", title: "La enfermedad", body: "Las enfermedades tropicales debilitaron mucho a la expedición: muchos soldados y marineros enfermaron." },
      { id: "retirada", title: "La retirada", body: "En mayo de 1741 la flota británica se reembarcó y abandonó las aguas de Cartagena." },
      { id: "cartagena-espanola", title: "Cartagena resiste", body: "La ciudad siguió bajo control español y continuó siendo un puerto clave del Caribe." },
      { id: "muerte-lezo", title: "El final de Blas de Lezo", body: "Blas de Lezo murió pocos meses después, en septiembre de 1741, a causa de una epidemia que afectó a la ciudad." },
    ],
  },
  {
    id: "leccion",
    number: 6,
    kind: "lesson",
    title: "CAPÍTULO 6 — LA LECCIÓN",
    narrativeStep: "lección",
    shortTitle: "La lección",
    conclusion:
      "Cuando no puedes ser más fuerte, intenta encontrar una forma diferente de enfrentarte al problema.",
    attributes: [
      { id: "ingenio", value: 90 },
      { id: "estrategia", value: 95 },
      { id: "perseverancia", value: 88 },
    ],
  },
  {
    id: "reto",
    number: 7,
    kind: "quiz",
    title: "CAPÍTULO 7 — RETO",
    narrativeStep: "reto",
    shortTitle: "Reto",
    intro: "Responde a las 5 preguntas. Cada acierto suma XP y cada respuesta trae una pista para aprender mejor.",
    questions: [
      {
        id: "q-contexto-ciudad",
        prompt: "¿Por qué Cartagena de Indias era importante en 1741?",
        xp: XP_RULES.quizCorrect,
        answers: [
          {
            id: "a-oro",
            label: "Porque allí se extraía la mayor parte del oro de América",
            correct: false,
            feedback:
              "Por Cartagena pasaban muchas riquezas, pero no se extraían allí. Su valor estaba en ser un puerto estratégico del Caribe.",
          },
          {
            id: "a-capital-virreinato",
            label: "Porque era la capital del virreinato donde vivía el virrey",
            correct: false,
            feedback:
              "El virrey estaba en la ciudad durante el sitio, pero la capital era Santa Fe de Bogotá. La clave era su puerto estratégico.",
          },
          {
            id: "a-puerto",
            label: "Porque era un puerto estratégico del Caribe",
            correct: true,
            feedback:
              "Exacto. Su posición la convertía en un lugar clave para rutas, defensa y comercio.",
          },
        ],
      },
      {
        id: "q-problema",
        prompt: "¿Cuál era el gran problema que debía resolver Blas de Lezo?",
        xp: XP_RULES.quizCorrect,
        answers: [
          {
            id: "a-menos-recursos",
            label: "Defender la ciudad con menos recursos que el atacante",
            correct: true,
            feedback:
              "Muy bien. El reto era compensar la inferioridad con planificación y defensa inteligente.",
          },
          {
            id: "a-atacar-jamaica",
            label: "Organizar un ataque contra las bases británicas del Caribe",
            correct: false,
            feedback:
              "En 1741 la tarea no era atacar, sino defender Cartagena ante una gran expedición británica.",
          },
          {
            id: "a-evacuar",
            label: "Evacuar a todos los habitantes antes de que llegara la flota",
            correct: false,
            feedback:
              "La ciudad no se abandonó: el reto era defenderla con menos barcos y soldados que el atacante.",
          },
        ],
      },
      {
        id: "q-terreno",
        prompt: "¿Qué enseña usar pasos estrechos y fortificaciones?",
        xp: XP_RULES.quizCorrect,
        answers: [
          {
            id: "a-mas-barcos",
            label: "Que gana siempre quien tiene más barcos",
            correct: false,
            feedback:
              "Los británicos tenían muchos más barcos y aun así no tomaron la ciudad. El número no lo decide todo.",
          },
          {
            id: "a-entorno",
            label: "Que el entorno puede convertirse en una ventaja",
            correct: true,
            feedback:
              "Correcto. La estrategia consiste en usar el terreno para equilibrar una situación difícil.",
          },
          {
            id: "a-suerte",
            label: "Que todo depende solo de la suerte",
            correct: false,
            feedback:
              "La suerte puede influir, pero aquí la clave es pensar, preparar y elegir bien dónde resistir.",
          },
        ],
      },
      {
        id: "q-san-lazaro",
        prompt: "¿Qué ocurrió en el asalto británico a San Lázaro el 20 de abril de 1741?",
        xp: XP_RULES.quizCorrect,
        answers: [
          {
            id: "a-cae-ciudad",
            label: "Los británicos lo tomaron y entraron en la ciudad",
            correct: false,
            feedback:
              "No llegaron a entrar. El asalto a San Lázaro fracasó y la ciudad siguió defendida.",
          },
          {
            id: "a-sin-combate",
            label: "Los defensores lo abandonaron sin combatir",
            correct: false,
            feedback:
              "Al contrario: San Lázaro resistió el asalto. Por eso fue el momento decisivo del sitio.",
          },
          {
            id: "a-rechazado",
            label: "La defensa española rechazó el asalto",
            correct: true,
            feedback:
              "Exacto. El fracaso de ese asalto fue el momento decisivo: después, los británicos acabaron retirándose.",
          },
        ],
      },
      {
        id: "q-leccion",
        prompt: "¿Cuál es la lección principal de esta aventura?",
        xp: XP_RULES.quizCorrect,
        answers: [
          {
            id: "a-atacar-primero",
            label: "Atacar siempre primero, aunque no tengas un plan",
            correct: false,
            feedback:
              "Actuar sin plan suele salir mal. La lección es pensar una forma diferente de afrontar el problema.",
          },
          {
            id: "a-forma-diferente",
            label: "Buscar una forma diferente cuando no puedes ser más fuerte",
            correct: true,
            feedback:
              "Perfecto. Esa es la idea central: ingenio, estrategia y perseverancia pueden cambiar un reto.",
          },
          {
            id: "a-esperar-ayuda",
            label: "Esperar a que otros resuelvan el problema",
            correct: false,
            feedback:
              "Pedir ayuda está bien, pero aquí la clave fue preparar la defensa con lo que había y no rendirse.",
          },
        ],
      },
    ],
  },
];

export const CHARACTERS: Record<CharacterId, HistoricalCharacter> = {
  viriato: {
    id: "viriato",
    name: "Viriato",
    periodId: "antiguedad",
    years: "Siglo II a. C.",
    role: "Líder lusitano",
    oneLine: "Resistencia y conocimiento del terreno.",
    playable: false,
    cover: {
      title: "Viriato",
      subtitle: "El terreno como aliado.",
      dates: "Siglo II a. C.",
      role: "Líder lusitano",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "period-start", label: "Disponible en una próxima expansión" },
    rewards: [],
    attributes: [
      { id: "estrategia", value: 84 },
      { id: "valentia", value: 86 },
    ],
    chapters: [],
    episodes: [],
  },
  seneca: {
    id: "seneca",
    name: "Séneca",
    periodId: "antiguedad",
    years: "4 a. C.–65",
    role: "Filósofo",
    oneLine: "Pensar antes de actuar.",
    playable: false,
    cover: {
      title: "Séneca",
      subtitle: "La fuerza de las ideas.",
      dates: "4 a. C.–65",
      role: "Filósofo",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "character-completed", characterId: "viriato", label: "Completa Viriato" },
    rewards: [],
    attributes: [
      { id: "curiosidad", value: 90 },
      { id: "liderazgo", value: 72 },
    ],
    chapters: [],
    episodes: [],
  },
  "don-pelayo": {
    id: "don-pelayo",
    name: "Don Pelayo",
    periodId: "edad-media",
    years: "Siglo VIII",
    role: "Caudillo astur",
    oneLine: "Decidir en tiempos inciertos.",
    playable: false,
    cover: {
      title: "Don Pelayo",
      subtitle: "Un refugio entre montañas.",
      dates: "Siglo VIII",
      role: "Caudillo astur",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "character-completed", characterId: "seneca", label: "Completa Séneca" },
    rewards: [],
    attributes: [{ id: "perseverancia", value: 82 }],
    chapters: [],
    episodes: [],
  },
  "el-cid": {
    id: "el-cid",
    name: "El Cid",
    periodId: "edad-media",
    years: "c. 1048–1099",
    role: "Caballero y líder militar",
    oneLine: "Reputación, alianzas y frontera.",
    playable: false,
    cover: {
      title: "El Cid",
      subtitle: "Decisiones en la frontera.",
      dates: "c. 1048–1099",
      role: "Caballero y líder militar",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "character-completed", characterId: "don-pelayo", label: "Completa Don Pelayo" },
    rewards: [],
    attributes: [{ id: "liderazgo", value: 88 }],
    chapters: [],
    episodes: [],
  },
  elcano: {
    id: "elcano",
    name: "Elcano",
    periodId: "edad-moderna",
    years: "c. 1476–1526",
    role: "Navegante",
    oneLine: "Completar un viaje imposible.",
    playable: false,
    cover: {
      title: "Elcano",
      subtitle: "La vuelta que cambió el mapa.",
      dates: "c. 1476–1526",
      role: "Navegante",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "character-completed", characterId: "el-cid", label: "Completa El Cid" },
    rewards: [],
    attributes: [
      { id: "curiosidad", value: 92 },
      { id: "perseverancia", value: 90 },
    ],
    chapters: [],
    episodes: [],
  },
  "carlos-i": {
    id: "carlos-i",
    name: "Carlos I",
    periodId: "edad-moderna",
    years: "1500–1558",
    role: "Monarca",
    oneLine: "Gobernar territorios muy distintos.",
    playable: false,
    cover: {
      title: "Carlos I",
      subtitle: "Un tablero enorme.",
      dates: "1500–1558",
      role: "Monarca",
      cta: "Próximamente",
    },
    unlockRequirement: { type: "character-completed", characterId: "elcano", label: "Completa Elcano" },
    rewards: [],
    attributes: [{ id: "liderazgo", value: 86 }],
    chapters: [],
    episodes: [],
  },
  "blas-de-lezo": {
    id: "blas-de-lezo",
    name: "Blas de Lezo",
    periodId: "edad-moderna",
    years: "1689–1741",
    role: "Marino y estratega español",
    oneLine: "El hombre que convirtió sus desventajas en armas.",
    playable: true,
    cover: {
      title: "BLAS DE LEZO",
      subtitle: "El hombre que convirtió sus desventajas en armas.",
      dates: "1689–1741",
      role: "Marino y estratega español",
      cta: "COMENZAR HISTORIA",
    },
    rewards: [
      { type: "xp", value: XP_RULES.characterCompletion, label: "Bonificación por completar personaje" },
      { type: "unlock", unlockCharacterId: "proximo-reto", label: "Desbloquea el siguiente personaje" },
      { type: "badge", label: "Insignia de Estratega del Caribe" },
    ],
    attributes: [
      { id: "ingenio", value: 90 },
      { id: "estrategia", value: 95 },
      { id: "perseverancia", value: 88 },
    ],
    chapters: blasChapters,
    episodes: [
      createYoungMidshipman(XP_RULES.quizCorrect, EPISODE_COMPLETION_XP),
      { id: "blas-1707", number: 2, title: "El vigía de un solo ojo", setting: "1707 · Tolón", kind: "upcoming", completionXp: EPISODE_COMPLETION_XP },
      { id: "blas-1714", number: 3, title: "El capitán que no se rinde", setting: "1714 · Barcelona", kind: "upcoming", completionXp: EPISODE_COMPLETION_XP },
      { id: "blas-piratas", number: 4, title: "El cazador de piratas", setting: "años 1720 y 1730", kind: "upcoming", completionXp: EPISODE_COMPLETION_XP },
      { id: "blas-1741", number: 5, title: "La defensa de Cartagena de Indias", setting: "1741", kind: "chapters", chapters: blasChapters, completionXp: EPISODE_COMPLETION_XP },
    ],
    nextCharacterId: "proximo-reto",
  },
  "proximo-reto": {
    id: "proximo-reto",
    name: "Siguiente personaje",
    periodId: "edad-moderna",
    years: "Próxima misión",
    role: "Nuevo reto histórico",
    oneLine: "Se desbloquea al completar a Blas de Lezo.",
    playable: false,
    cover: {
      title: "Siguiente personaje",
      subtitle: "Nueva aventura en preparación.",
      dates: "Próxima misión",
      role: "Nuevo reto histórico",
      cta: "Próximamente",
    },
    unlockRequirement: {
      type: "character-completed",
      characterId: "blas-de-lezo",
      label: "Completa Blas de Lezo",
    },
    rewards: [],
    attributes: [],
    chapters: [],
    episodes: [],
  },
};

export const CHARACTER_ORDER: CharacterId[] = [
  "viriato",
  "seneca",
  "don-pelayo",
  "el-cid",
  "elcano",
  "carlos-i",
  "blas-de-lezo",
  "proximo-reto",
];

export const TIMELINE: TimelineEntry[] = [
  { type: "period", id: "antiguedad" },
  { type: "character", id: "viriato" },
  { type: "character", id: "seneca" },
  { type: "period", id: "edad-media" },
  { type: "character", id: "don-pelayo" },
  { type: "character", id: "el-cid" },
  { type: "period", id: "edad-moderna" },
  { type: "character", id: "elcano" },
  { type: "character", id: "carlos-i" },
  { type: "character", id: "blas-de-lezo" },
  { type: "character", id: "proximo-reto" },
  { type: "period", id: "edad-contemporanea" },
];

/** Cada episodio da la mitad del XP de completar un personaje; ese bonus se da una sola vez. */
export function getCompletionXp(character: HistoricalCharacter) {
  return character.rewards.reduce((total, reward) => {
    if (reward.type === "xp" && typeof reward.value === "number") {
      return total + reward.value;
    }
    return total;
  }, 0);
}

export function getQuizChapter(character: HistoricalCharacter) {
  return character.chapters.find((chapter): chapter is QuizChapter => chapter.kind === "quiz");
}