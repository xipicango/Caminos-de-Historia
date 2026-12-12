import { describe, expect, it } from "vitest";
import { CHARACTERS, EPISODE_COMPLETION_XP } from "@/data/history";
import { finishEpisode } from "@/hooks/episodeProgress";

const blas = CHARACTERS["blas-de-lezo"];
const base = { xp: 0, completedEpisodeIds: [] as string[], pageIndexByEpisode: { "blas-1704": 7 } as Record<string, number>, completedCharacterIds: [] as typeof blas.id[], unlockedCharacterIds: [blas.id] };
const ep = (id: string) => blas.episodes.find(e => e.id === id)!;

describe("episode completion", () => {
  it("each episode gives 25 XP", () => {
    expect(EPISODE_COMPLETION_XP).toBe(25);
    expect(finishEpisode(base, blas, ep("blas-1704"), 50).xp).toBe(25);
  });
  it("completing episode clears its saved page", () => {
    expect(finishEpisode(base, blas, ep("blas-1704"), 50).pageIndexByEpisode["blas-1704"]).toBeUndefined();
  });
  it("episodes 1 and 5 alone do not complete Blas", () => {
    const s = finishEpisode(finishEpisode(base, blas, ep("blas-1704"), 50), blas, ep("blas-1741"), 50);
    expect(s.completedCharacterIds).toEqual([]);
    expect(s.xp).toBe(50);
  });
  it("re-completing gives no extra XP", () => {
    const once = finishEpisode(base, blas, ep("blas-1704"), 50);
    expect(finishEpisode(once, blas, ep("blas-1704"), 50).xp).toBe(25);
  });
  it("completing all 5 episodes completes Blas once, with the 50 XP bonus", () => {
    const state = blas.episodes.reduce((acc, episode) => finishEpisode(acc, blas, episode, 50), base);
    expect(blas.episodes).toHaveLength(5);
    expect(blas.episodes.every(episode => episode.kind !== "upcoming")).toBe(true);
    expect(state.completedCharacterIds).toEqual([blas.id]);
    expect(state.xp).toBe(25 * 5 + 50);
  });
});
