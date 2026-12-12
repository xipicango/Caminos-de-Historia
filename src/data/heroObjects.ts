import type { CharacterId } from "@/data/history";

export interface HeroObject {
  id: string;
  characterId: CharacterId;
  name: string;
  kind: "espada" | "cruz" | "barco" | "apodo";
  status: "documentado" | "leyenda";
  text: string;
  extra?: string;
  /** Si no existe, el objeto aún no se puede conseguir. */
  unlockedByEpisodeId?: string;
}

export const HERO_OBJECTS: HeroObject[] = [
  {
    id: "pata-de-palo", characterId: "blas-de-lezo", name: "La pierna de madera de Blas", kind: "apodo", status: "documentado", unlockedByEpisodeId: "blas-1704",
    text: "Blas de Lezo perdió una pierna en la batalla de Vélez-Málaga, cuando solo tenía quince años, y desde entonces caminó con una pierna de madera. Por eso lo llamaron «Patapalo». Aquella pierna no le impidió volver a navegar y llegar a ser uno de los marinos más famosos de España.",
  },
  {
    id: "tizona-colada", characterId: "el-cid", name: "Tizona y Colada", kind: "espada", status: "leyenda",
    text: "Según el Cantar de Mio Cid, el Cid tuvo dos espadas famosas. La Tizona se la quitó al rey moro Búcar, y la Colada la ganó al conde de Barcelona. Hoy se enseña en el Museo de Burgos una espada que se identifica como la Tizona, pero los expertos todavía discuten si es la verdadera.",
    extra: "Su caballo se llamaba Babieca.",
  },
  {
    id: "cruz-de-la-victoria", characterId: "don-pelayo", name: "La Cruz de la Victoria", kind: "cruz", status: "leyenda",
    text: "La leyenda cuenta que Pelayo llevaba una cruz de madera de roble en la batalla de Covadonga. La Cruz de la Victoria que hoy se conserva en Oviedo es mucho más moderna: se hizo casi doscientos años después, hacia el año 908.",
  },
  {
    id: "nao-victoria", characterId: "elcano", name: "La nao Victoria", kind: "barco", status: "documentado",
    text: "La Victoria fue el único barco de los cinco que salieron con la expedición de Magallanes que consiguió volver a España, en el año 1522. Con Elcano al mando durante el regreso, completó la primera vuelta al mundo.",
  },
];

export function isHeroObjectUnlocked(object: HeroObject, completedEpisodeIds: string[]) {
  return Boolean(object.unlockedByEpisodeId && completedEpisodeIds.includes(object.unlockedByEpisodeId));
}
export function getHeroObjectForCharacter(characterId: CharacterId) {
  return HERO_OBJECTS.find(object => object.characterId === characterId);
}
export function getHeroObjectUnlockedBy(episodeId: string) {
  return HERO_OBJECTS.find(object => object.unlockedByEpisodeId === episodeId);
}
