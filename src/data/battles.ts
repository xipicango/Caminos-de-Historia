export type BattleSide = "spanish" | "british" | "neutral";
export type BattlePositionKind = "city" | "fort" | "channel" | "harbor" | "landmark";
export type BattleUnitKind = "fleet" | "infantry" | "defense";
export type BattleMovementKind = "naval-advance" | "land-advance" | "withdrawal" | "defense";

export interface BattlePosition {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: BattlePositionKind;
  note: string;
  documented: boolean;
}

export interface BattleUnitState {
  id: string;
  label: string;
  side: BattleSide;
  kind: BattleUnitKind;
  x: number;
  y: number;
  note: string;
}

export interface BattleMovement {
  id: string;
  label: string;
  side: BattleSide;
  kind: BattleMovementKind;
  path: string;
  note: string;
  schematic: boolean;
}

export interface BattleEvent {
  id: string;
  label: string;
  positionId?: string;
  note: string;
}

export interface BattlePhase {
  id: string;
  number: number;
  date: string;
  title: string;
  narration: string;
  units: BattleUnitState[];
  movements: BattleMovement[];
  events: BattleEvent[];
  focus: { x: number; y: number };
}

/** Territorio o frontera histórica (trazado SVG sobre el viewBox 0 0 100 84). */
export interface BattleTerritory {
  id: string;
  label: string;
  side: BattleSide;
  path: string;
  note: string;
  documented: boolean;
}

export interface HistoricalBattleData {
  id: string;
  title: string;
  period: string;
  location: string;
  representationNotice: string;
  positions: BattlePosition[];
  phases: BattlePhase[];
  sources: Array<{ label: string; url: string }>;
  /** Fronteras/territorios opcionales; se dibujan solo si hay datos. */
  territories?: BattleTerritory[];
  /** Datos aún no incorporados: se muestran como pendientes en lugar de inventarlos. */
  pendingData?: string[];
}

export const CARTAGENA_1741_BATTLE: HistoricalBattleData = {
  id: "cartagena-1741-timeline",
  title: "Sitio de Cartagena de Indias",
  period: "Marzo–mayo de 1741",
  location: "Cartagena de Indias · Virreinato de Nueva Granada",
  representationNotice:
    "Representación educativa esquemática. Las posiciones históricas señaladas están documentadas; las flechas resumen movimientos generales y no rutas cartográficas exactas.",
  positions: [
    {
      id: "punta-canoa",
      label: "Punta Canoa",
      x: 19,
      y: 16,
      kind: "landmark",
      note: "Zona costera desde la que se avistó la llegada del grueso de la armada británica.",
      documented: true,
    },
    {
      id: "bocachica",
      label: "Boca Chica",
      x: 32,
      y: 69,
      kind: "channel",
      note: "Canal estrecho de entrada a la bahía, defendido por fortificaciones en ambas orillas.",
      documented: true,
    },
    {
      id: "san-luis",
      label: "Fuerte de San Luis",
      x: 36,
      y: 64,
      kind: "fort",
      note: "Fortificación principal de la defensa de Boca Chica, sometida a un intenso bombardeo.",
      documented: true,
    },
    {
      id: "san-jose",
      label: "Fuerte de San José",
      x: 29,
      y: 73,
      kind: "fort",
      note: "Fortificación situada al otro lado del canal de Boca Chica.",
      documented: true,
    },
    {
      id: "castillo-grande",
      label: "Castillo Grande",
      x: 63,
      y: 49,
      kind: "fort",
      note: "Posición defensiva de la bahía interior que no pudo mantenerse tras la caída de Boca Chica.",
      documented: true,
    },
    {
      id: "san-lazaro",
      label: "San Lázaro",
      x: 75,
      y: 32,
      kind: "fort",
      note: "Cerro fortificado —hoy Castillo de San Felipe de Barajas— donde fue rechazado el asalto principal del 20 de abril.",
      documented: true,
    },
    {
      id: "cartagena",
      label: "Ciudad amurallada",
      x: 84,
      y: 42,
      kind: "city",
      note: "Cartagena de Indias era el objetivo estratégico que defendían las fuerzas españolas.",
      documented: true,
    },
  ],
  phases: [
    {
      id: "llegada",
      number: 1,
      date: "13–15 de marzo",
      title: "La armada aparece frente a Cartagena",
      narration:
        "El grueso de la expedición británica llega frente a la costa. La defensa de Cartagena prepara sus fortificaciones y vigila los accesos a la bahía.",
      focus: { x: 24, y: 27 },
      units: [
        { id: "british-fleet", label: "Armada británica", side: "british", kind: "fleet", x: 12, y: 24, note: "Gran expedición naval al mando del almirante Edward Vernon." },
        { id: "bocachica-defense", label: "Defensa de Boca Chica", side: "spanish", kind: "defense", x: 34, y: 67, note: "Fortificaciones preparadas para proteger el paso estrecho hacia la bahía." },
        { id: "city-defense", label: "Defensa de Cartagena", side: "spanish", kind: "defense", x: 82, y: 40, note: "La ciudad y sus accesos se preparan para el asedio." },
      ],
      movements: [
        { id: "arrival-route", label: "Llegada de la armada", side: "british", kind: "naval-advance", path: "M4 16 C9 17 13 20 17 25", note: "La flecha muestra de forma esquemática la llegada desde mar abierto.", schematic: true },
      ],
      events: [{ id: "arrival-event", label: "Avistamiento de la flota", positionId: "punta-canoa", note: "El diario español registra el avistamiento y la llegada progresiva de la armada a mediados de marzo." }],
    },
    {
      id: "bocachica",
      number: 2,
      date: "20 de marzo–5 de abril",
      title: "Combate por Boca Chica",
      narration:
        "Buques y tropas británicas atacan las defensas del canal. Tras días de bombardeo y resistencia, Boca Chica cae y queda abierto el paso a la bahía interior.",
      focus: { x: 34, y: 66 },
      units: [
        { id: "british-fleet", label: "Armada británica", side: "british", kind: "fleet", x: 23, y: 61, note: "Los navíos concentran su acción contra las defensas de Boca Chica." },
        { id: "british-land", label: "Tropas británicas", side: "british", kind: "infantry", x: 39, y: 76, note: "Tropas desembarcadas participan en el ataque; su colocación es aproximada." },
        { id: "bocachica-defense", label: "Defensores de Boca Chica", side: "spanish", kind: "defense", x: 35, y: 65, note: "La defensa resiste desde San Luis y las fortificaciones del canal." },
      ],
      movements: [
        { id: "bocachica-naval", label: "Ataque naval", side: "british", kind: "naval-advance", path: "M16 53 C22 57 27 61 33 65", note: "Síntesis visual del avance naval hacia el canal de Boca Chica.", schematic: true },
        { id: "bocachica-land", label: "Presión terrestre", side: "british", kind: "land-advance", path: "M45 79 C42 74 39 69 36 65", note: "Representación aproximada del ataque terrestre contra las fortificaciones.", schematic: true },
        { id: "bocachica-hold", label: "Línea defensiva", side: "spanish", kind: "defense", path: "M28 70 C32 67 36 65 40 63", note: "La línea indica el sector defensivo, no una formación exacta.", schematic: true },
      ],
      events: [{ id: "san-luis-event", label: "Caída de las defensas", positionId: "san-luis", note: "La caída de las posiciones de Boca Chica permitió a la flota acceder a la bahía interior." }],
    },
    {
      id: "bahia-interior",
      number: 3,
      date: "6–16 de abril",
      title: "Avance por la bahía interior",
      narration:
        "Abierto el canal, la armada avanza hacia el interior. La defensa se concentra alrededor de la ciudad y del cerro de San Lázaro.",
      focus: { x: 57, y: 48 },
      units: [
        { id: "british-fleet", label: "Armada británica", side: "british", kind: "fleet", x: 50, y: 57, note: "La flota ha atravesado Boca Chica y opera dentro de la bahía." },
        { id: "british-land", label: "Tropas británicas", side: "british", kind: "infantry", x: 65, y: 20, note: "El desembarco y aproximación terrestre se muestran de manera general, no con coordenadas exactas." },
        { id: "city-defense", label: "Defensa concentrada", side: "spanish", kind: "defense", x: 76, y: 34, note: "Las fuerzas españolas concentran la resistencia en los accesos a la ciudad y San Lázaro." },
      ],
      movements: [
        { id: "inner-bay-route", label: "Entrada en la bahía", side: "british", kind: "naval-advance", path: "M34 66 C42 63 48 58 57 53 C61 51 64 49 67 46", note: "La trayectoria resume el avance general por la bahía interior.", schematic: true },
        { id: "land-approach", label: "Aproximación terrestre", side: "british", kind: "land-advance", path: "M61 14 C64 19 68 23 72 29", note: "Dirección general de aproximación hacia San Lázaro; no reproduce una marcha exacta.", schematic: true },
        { id: "defense-concentrates", label: "Repliegue defensivo", side: "spanish", kind: "defense", path: "M61 48 C66 43 70 38 74 33", note: "Indica la concentración de la defensa en San Lázaro y la ciudad.", schematic: true },
      ],
      events: [{ id: "castillo-grande-event", label: "Castillo Grande no se sostiene", positionId: "castillo-grande", note: "Tras la apertura del paso, esta posición no pudo mantenerse y la defensa se concentró más cerca de la ciudad." }],
    },
    {
      id: "san-lazaro",
      number: 4,
      date: "20 de abril",
      title: "Asalto a San Lázaro",
      narration:
        "Las tropas británicas lanzan el asalto decisivo contra el cerro fortificado. La defensa española rechaza el ataque y obliga a detener el avance.",
      focus: { x: 74, y: 31 },
      units: [
        { id: "british-land", label: "Fuerza de asalto británica", side: "british", kind: "infantry", x: 68, y: 21, note: "Tropas dirigidas por Thomas Wentworth avanzan hacia la posición fortificada." },
        { id: "san-lazaro-defense", label: "Defensa de San Lázaro", side: "spanish", kind: "defense", x: 75, y: 31, note: "La defensa española resiste el asalto principal del 20 de abril." },
        { id: "british-fleet", label: "Armada en la bahía", side: "british", kind: "fleet", x: 57, y: 54, note: "La armada permanece en la bahía mientras se desarrolla el ataque terrestre." },
      ],
      movements: [
        { id: "san-lazaro-assault", label: "Asalto principal", side: "british", kind: "land-advance", path: "M64 16 C67 21 70 25 74 30", note: "Flecha esquemática del ataque hacia el cerro de San Lázaro.", schematic: true },
        { id: "san-lazaro-defense-line", label: "Resistencia defensiva", side: "spanish", kind: "defense", path: "M70 34 C74 31 78 30 81 33", note: "Símbolo del frente defensivo; no representa una línea de tropa exacta.", schematic: true },
      ],
      events: [{ id: "assault-repelled", label: "El asalto es rechazado", positionId: "san-lazaro", note: "El fracaso del asalto del 20 de abril fue el momento decisivo del sitio." }],
    },
    {
      id: "retirada",
      number: 5,
      date: "Finales de abril–20 de mayo",
      title: "Reembarque y retirada",
      narration:
        "Tras el asalto fallido y con las enfermedades debilitando a la expedición, las fuerzas británicas se reembarcan. La flota abandona Cartagena en mayo.",
      focus: { x: 48, y: 48 },
      units: [
        { id: "british-fleet", label: "Armada británica en retirada", side: "british", kind: "fleet", x: 23, y: 48, note: "Los barcos se retiran progresivamente de la bahía y regresan al mar abierto." },
        { id: "city-defense", label: "Cartagena permanece defendida", side: "spanish", kind: "defense", x: 79, y: 37, note: "La ciudad no fue tomada y sus defensas permanecieron bajo control español." },
      ],
      movements: [
        { id: "withdrawal-route", label: "Retirada británica", side: "british", kind: "withdrawal", path: "M60 53 C50 57 41 62 33 68 C25 70 17 65 9 56", note: "La flecha resume el reembarque y la salida de la flota; no es una ruta naval exacta.", schematic: true },
      ],
      events: [{ id: "withdrawal-event", label: "Fin del sitio", positionId: "cartagena", note: "El 20 de mayo la expedición británica había abandonado las aguas de Cartagena." }],
    },
  ],
  territories: [],
  pendingData: [
    "Posición exacta de cada navío británico y español en cada fase.",
    "Efectivos concretos por unidad y por fase.",
    "Trazado cartográfico exacto de desembarcos y avances terrestres.",
  ],
  sources: [
    { label: "Diario de guerra español · Archivo del Museo Naval", url: "https://repositorio.unal.edu.co/handle/unal/25984" },
    { label: "The Defense of Cartagena · HAHR", url: "https://read.dukeupress.edu/hahr/article-standard/42/4/477/159857/The-Defense-of-Cartagena" },
    { label: "Cronología naval · Three Decks", url: "https://threedecks.org/index.php?display_type=show_battle&id=354" },
  ],
};
