import type { CharacterChapter, HistoricalCharacter } from "@/data/history";

/**
 * Plantilla maestra de personaje. Todo personaje jugable recorre estas etapas;
 * el núcleo es siempre un problema histórico real y cómo lo afrontó.
 */
export const TEMPLATE_STAGES = [
  { id: "contexto", label: "Contexto" },
  { id: "personaje", label: "Personaje" },
  { id: "problema", label: "Problema" },
  { id: "que-harias", label: "¿Qué harías tú?" },
  { id: "decisiones", label: "Decisiones" },
  { id: "solucion", label: "Solución" },
  { id: "consecuencias", label: "Consecuencias" },
  { id: "leccion", label: "Lección" },
  { id: "reto", label: "Reto" },
] as const;

export type TemplateStageId = (typeof TEMPLATE_STAGES)[number]["id"];

/** Qué etapas cubre cada tipo de capítulo. Añadir personajes no requiere tocar la interfaz. */
const STAGES_BY_KIND: Record<CharacterChapter["kind"], TemplateStageId[]> = {
  context: ["contexto", "personaje"],
  decision: ["problema", "que-harias"],
  map: ["decisiones"],
  strategy: ["solucion"],
  consequences: ["consecuencias"],
  lesson: ["leccion"],
  quiz: ["reto"],
};

export function getChapterStages(chapter: CharacterChapter): TemplateStageId[] {
  return STAGES_BY_KIND[chapter.kind];
}

export function getStageLabel(id: TemplateStageId) {
  return TEMPLATE_STAGES.find((stage) => stage.id === id)?.label ?? id;
}

/** Índice del capítulo de mapa/escena dentro de la historia del personaje (o -1). */
export function getMapChapterIndex(character: HistoricalCharacter) {
  return character.chapters.findIndex((chapter) => chapter.kind === "map");
}
