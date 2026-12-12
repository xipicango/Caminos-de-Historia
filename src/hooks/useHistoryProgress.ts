import { getEpisodeQuestions, type CharacterEpisode } from "@/data/episodes";
import { finishEpisode } from "@/hooks/episodeProgress";
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  CHARACTER_ORDER,
  CHARACTERS,
  XP_RULES,
  getCompletionXp,
  type CharacterId,
  type DecisionOption,
  type HistoricalCharacter,
  type QuizAnswer,
  type QuizQuestion,
} from "@/data/history";

const STORAGE_KEY = "historia-espana-mvp-progress-v2";
const INITIAL_UNLOCKED: CharacterId[] = ["blas-de-lezo"];

export interface AnswerProgress {
  answerId: string;
  correct: boolean;
  xpAwarded: number;
}

export interface HistoryProgressState {
  xp: number;
  completedEpisodeIds: string[];
  activeEpisodeByCharacter: Partial<Record<CharacterId, string>>;
  pageIndexByEpisode: Record<string, number>;
  unlockedCharacterIds: CharacterId[];
  completedCharacterIds: CharacterId[];
  answeredQuestions: Record<string, AnswerProgress>;
  selectedDecisions: Record<string, string>;
  chapterIndexByCharacter: Partial<Record<CharacterId, number>>;
  completedAtByCharacter: Partial<Record<CharacterId, string>>;
}

const defaultState: HistoryProgressState = {
  xp: 0,
  completedEpisodeIds: [],
  activeEpisodeByCharacter: {},
  pageIndexByEpisode: {},
  unlockedCharacterIds: INITIAL_UNLOCKED,
  completedCharacterIds: [],
  answeredQuestions: {},
  selectedDecisions: {},
  chapterIndexByCharacter: { "blas-de-lezo": -1 },
  completedAtByCharacter: {},
};

function uniqueCharacters(ids: CharacterId[]) {
  return Array.from(new Set(ids.filter((id) => CHARACTER_ORDER.includes(id))));
}

/** Identificadores de preguntas y respuestas que existen hoy en los capítulos de reto. */
function getQuizAnswerIds() {
  const answerIdsByQuestion = new Map<string, Set<string>>();

  for (const character of Object.values(CHARACTERS)) {
    for (const episode of character.episodes) {
      for (const question of getEpisodeQuestions(episode)) {
        answerIdsByQuestion.set(question.id, new Set(question.answers.map(answer => answer.id)));
      }
    }
  }

  return answerIdsByQuestion;
}

/**
 * Al leer un progreso guardado se descartan las respuestas de preguntas que ya no
 * existen o cuyo id de respuesta cambió: si no, la pregunta quedaría bloqueada.
 */
function pruneAnsweredQuestions(answeredQuestions: Record<string, AnswerProgress>) {
  const answerIdsByQuestion = getQuizAnswerIds();

  return Object.fromEntries(
    Object.entries(answeredQuestions).filter(([questionId, answer]) =>
      answerIdsByQuestion.get(questionId)?.has(answer.answerId),
    ),
  );
}

function readStoredProgress(): HistoryProgressState {
  if (typeof window === "undefined") {
    return defaultState;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultState;
    }

    const parsed = JSON.parse(raw) as Partial<HistoryProgressState>;
    return {
      completedEpisodeIds: (parsed.completedEpisodeIds ?? []).filter(id => Object.values(CHARACTERS).some(character => character.episodes.some(episode => episode.id === id && episode.kind !== "upcoming"))),
      activeEpisodeByCharacter: parsed.activeEpisodeByCharacter ?? {},
      pageIndexByEpisode: parsed.pageIndexByEpisode ?? {},
      xp: typeof parsed.xp === "number" ? parsed.xp : defaultState.xp,
      unlockedCharacterIds: uniqueCharacters([
        ...INITIAL_UNLOCKED,
        ...(parsed.unlockedCharacterIds ?? []),
      ]),
      completedCharacterIds: uniqueCharacters(parsed.completedCharacterIds ?? []),
      answeredQuestions: pruneAnsweredQuestions(parsed.answeredQuestions ?? {}),
      selectedDecisions: parsed.selectedDecisions ?? {},
      chapterIndexByCharacter: {
        ...defaultState.chapterIndexByCharacter,
        ...(parsed.chapterIndexByCharacter ?? {}),
      },
      completedAtByCharacter: parsed.completedAtByCharacter ?? {},
    };
  } catch {
    return defaultState;
  }
}

function writeStoredProgress(state: HistoryProgressState) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Modo privado o almacenamiento lleno: el progreso sigue en memoria.
  }
}

export function getLevelFromXp(xp: number) {
  return Math.floor(xp / XP_RULES.levelStep) + 1;
}

export function useHistoryProgress() {
  const [state, setState] = useState<HistoryProgressState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredProgress());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      writeStoredProgress(state);
    }
  }, [hydrated, state]);

  const level = useMemo(() => getLevelFromXp(state.xp), [state.xp]);
  const xpIntoLevel = state.xp % XP_RULES.levelStep;
  const levelProgress = Math.round((xpIntoLevel / XP_RULES.levelStep) * 100);
  const completedCount = state.completedCharacterIds.length;
  const unlockedCount = state.unlockedCharacterIds.length;
  const playableIds = CHARACTER_ORDER.filter((id) => CHARACTERS[id].playable);
  const completedPlayable = state.completedCharacterIds.filter((id) => playableIds.includes(id)).length;
  const historyProgress = playableIds.length ? Math.round((completedPlayable / playableIds.length) * 100) : 0;

  const isUnlocked = useCallback(
    (characterId: CharacterId) => state.unlockedCharacterIds.includes(characterId),
    [state.unlockedCharacterIds],
  );

  const isCompleted = useCallback(
    (characterId: CharacterId) => state.completedCharacterIds.includes(characterId),
    [state.completedCharacterIds],
  );

  const setCharacterChapterIndex = useCallback((characterId: CharacterId, chapterIndex: number) => {
    setState((current) => ({
      ...current,
      chapterIndexByCharacter: { ...current.chapterIndexByCharacter, [characterId]: chapterIndex },
      // Salir a la portada (-1) o releer un episodio completado no toca la página guardada.
      pageIndexByEpisode: current.activeEpisodeByCharacter[characterId] && chapterIndex >= 0 && !current.completedEpisodeIds.includes(current.activeEpisodeByCharacter[characterId] ?? "")
        ? { ...current.pageIndexByEpisode, [current.activeEpisodeByCharacter[characterId] ?? ""]: chapterIndex }
        : current.pageIndexByEpisode,
    }));
  }, []);

  const selectDecision = useCallback((chapterId: string, option: DecisionOption) => {
    setState((current) => ({
      ...current,
      selectedDecisions: {
        ...current.selectedDecisions,
        [chapterId]: option.id,
      },
    }));
  }, []);

  const answerQuestion = useCallback((question: QuizQuestion, answer: QuizAnswer) => {
    setState((current) => {
      if (current.answeredQuestions[question.id]) {
        return current;
      }

      const xpAwarded = answer.correct ? question.xp : 0;
      return {
        ...current,
        xp: current.xp + xpAwarded,
        answeredQuestions: {
          ...current.answeredQuestions,
          [question.id]: {
            answerId: answer.id,
            correct: answer.correct,
            xpAwarded,
          },
        },
      };
    });
  }, []);

  /** Permite reintentar una pregunta fallada. Las acertadas quedan bloqueadas. */
  const retryQuestion = useCallback((questionId: string) => {
    setState((current) => {
      const answer = current.answeredQuestions[questionId];
      if (!answer || answer.correct) {
        return current;
      }
      const { [questionId]: _removed, ...rest } = current.answeredQuestions;
      return { ...current, answeredQuestions: rest };
    });
  }, []);

  const openEpisode = useCallback((characterId: CharacterId, episode: CharacterEpisode) => {
    if (episode.kind === "upcoming") return;
    setState(current => ({ ...current,
      activeEpisodeByCharacter: { ...current.activeEpisodeByCharacter, [characterId]: episode.id },
      chapterIndexByCharacter: { ...current.chapterIndexByCharacter, [characterId]: current.completedEpisodeIds.includes(episode.id) ? 0 : Math.max(0, current.pageIndexByEpisode[episode.id] ?? 0) },
    }));
  }, []);

  const completeEpisode = useCallback((character: HistoricalCharacter, episode: CharacterEpisode) => {
    setState(current => finishEpisode(current, character, episode, getCompletionXp(character)));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignorado: el estado en memoria ya se ha reiniciado.
      }
    }
  }, []);

  return {
    state,
    hydrated,
    level,
    xpIntoLevel,
    levelProgress,
    completedCount,
    unlockedCount,
    historyProgress,
    totalCharacters: CHARACTER_ORDER.length,
    isUnlocked,
    isCompleted,
    setCharacterChapterIndex,
    selectDecision,
    answerQuestion,
    retryQuestion,
    openEpisode,
    completeEpisode,
    resetProgress,
    playableCharacters: Object.values(CHARACTERS).filter((character) => character.playable),
  };
}