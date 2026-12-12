import { areAllEpisodesCompleted, type CharacterEpisode } from "@/data/episodes";
import type { HistoricalCharacter } from "@/data/history";

export function finishEpisode<T extends { xp: number; completedEpisodeIds: string[]; pageIndexByEpisode: Record<string, number>; completedCharacterIds: HistoricalCharacter["id"][]; unlockedCharacterIds: HistoricalCharacter["id"][] }>(state: T, character: HistoricalCharacter, episode: CharacterEpisode, characterXp: number): T {
  if (episode.kind === "upcoming" || state.completedEpisodeIds.includes(episode.id)) return state;
  const completedEpisodeIds = [...state.completedEpisodeIds, episode.id];
  const completesCharacter = !state.completedCharacterIds.includes(character.id) && areAllEpisodesCompleted(character.episodes, completedEpisodeIds);
  const { [episode.id]: _saved, ...pageIndexByEpisode } = state.pageIndexByEpisode;
  return {
    ...state, completedEpisodeIds, pageIndexByEpisode, xp: state.xp + episode.completionXp + (completesCharacter ? characterXp : 0),
    completedCharacterIds: completesCharacter ? [...state.completedCharacterIds, character.id] : state.completedCharacterIds,
    unlockedCharacterIds: completesCharacter && character.nextCharacterId ? Array.from(new Set([...state.unlockedCharacterIds, character.nextCharacterId])) : state.unlockedCharacterIds,
  };
}
