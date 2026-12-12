import type { CharacterChapter, QuizQuestion } from "@/data/history";

interface BasePage { id: string; title: string }
export type EpisodePage =
  | (BasePage & { kind: "story"; paragraphs: string[]; fact?: string; illustration?: "ship" | "battle" })
  | (BasePage & { kind: "choice"; paragraphs: string[]; question: QuizQuestion })
  | (BasePage & { kind: "recap"; items: string[] })
  | (BasePage & { kind: "quiz"; questions: QuizQuestion[] });
interface BaseEpisode { id: string; number: number; title: string; setting: string; completionXp: number }
export type CharacterEpisode =
  | (BaseEpisode & { kind: "upcoming" })
  | (BaseEpisode & { kind: "story"; pages: EpisodePage[] })
  | (BaseEpisode & { kind: "chapters"; chapters: CharacterChapter[] });

export function getEpisodeQuestions(episode: CharacterEpisode): QuizQuestion[] {
  if (episode.kind === "upcoming") return [];
  if (episode.kind === "chapters") return episode.chapters.flatMap(chapter => chapter.kind === "quiz" ? chapter.questions : []);
  return episode.pages.flatMap(page => page.kind === "choice" ? [page.question] : page.kind === "quiz" ? page.questions : []);
}
export function areAllEpisodesCompleted(episodes: CharacterEpisode[], completedIds: string[]) {
  return episodes.length > 0 && episodes.every(episode => episode.kind !== "upcoming" && completedIds.includes(episode.id));
}
