import { useEffect, useState } from "react";
import {
  Anchor,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Flag,
  Lightbulb,
  Lock,
  Map as MapIcon,
  Medal,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Star,
  Swords,
  Target,
  Trophy,
  UserCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { HeroObjectAlbum, HeroObjectCoverCard, HeroObjectRewardDialog } from "@/components/history/HeroObjects";
import { getHeroObjectForCharacter, getHeroObjectUnlockedBy, isHeroObjectUnlocked, type HeroObject } from "@/data/heroObjects";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StoryReader } from "@/components/history/StoryReader";
import { areAllEpisodesCompleted } from "@/data/episodes";
import { BattleMap } from "@/components/history/BattleMap";
import { TEMPLATE_STAGES, getChapterStages, getMapChapterIndex, getStageLabel } from "@/data/characterTemplate";
import {
  ATTRIBUTE_DEFINITIONS,
  CHARACTERS,
  PERIODS,
  TIMELINE,
  XP_RULES,
  getCompletionXp,
  getQuizChapter,
  type AttributeId,
  type CharacterChapter,
  type CharacterId,
  type DecisionChapter,
  type HistoricalCharacter,
  type QuizChapter,
} from "@/data/history";
import { useHistoryProgress } from "@/hooks/useHistoryProgress";
import { cn } from "@/lib/utils";
import blasHero from "@/assets/blas-de-lezo-cartagena.jpg";
import campaignMap from "@/assets/historical-campaign-map.jpg";

type AppView = "camino" | "perfil" | "personaje";

/** Personaje destacado en la portada del Inicio (ilustración propia). */
const FEATURED_CHARACTER_ID: CharacterId = "blas-de-lezo";

const chapterIcon = {
  context: MapIcon,
  decision: Target,
  map: Compass,
  strategy: Swords,
  consequences: Flag,
  lesson: Lightbulb,
  quiz: Trophy,
};

export function HistoryApp() {
  const progress = useHistoryProgress();
  const [view, setView] = useState<AppView>("camino");
  const [characterId, setCharacterId] = useState<CharacterId>(FEATURED_CHARACTER_ID);
  const baseCharacter = CHARACTERS[characterId];
  const activeEpisode = baseCharacter.episodes.find(episode => episode.id === progress.state.activeEpisodeByCharacter[characterId]);
  const character = activeEpisode?.kind === "chapters" ? { ...baseCharacter, chapters: activeEpisode.chapters } : baseCharacter;
  const chapterIndex = progress.state.chapterIndexByCharacter[characterId] ?? -1;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const openCharacter = (id: CharacterId) => {
    setCharacterId(id);
    progress.setCharacterChapterIndex(id, -1);
    setView("personaje");
  };

  // El mapa es un capítulo de la historia: abrirlo lleva a ese capítulo, sin salir del recorrido.
  const openBattle = () => {
    const episode = baseCharacter.episodes.find(episode => episode.kind === "chapters" && episode.chapters.some(chapter => chapter.kind === "map"));
    if (!episode || episode.kind !== "chapters") return;
    progress.openEpisode(characterId, episode);
    const mapIndex = episode.chapters.findIndex(chapter => chapter.kind === "map");
    if (mapIndex >= 0) progress.setCharacterChapterIndex(character.id, mapIndex);
    setView("personaje");
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (view === "personaje") window.scrollTo(0, 0);
  }, [chapterIndex, view]);

  const inChapter = view === "personaje" && chapterIndex >= 0 && (activeEpisode?.kind === "story" || chapterIndex < character.chapters.length);

  return (
    <main className="adventure-shell min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex min-h-dvh w-full max-w-[90rem] flex-col px-3 pb-24 pt-3 sm:px-6 sm:pt-5 lg:pb-10">
        <TopBar
          view={view}
          setView={setView}
          xp={progress.state.xp}
          level={progress.level}
          characterName={character.name}
          onOpenCharacter={() => openCharacter(characterId)}
        />

        {view === "camino" ? (
          <HomeView progress={progress} onOpenCharacter={openCharacter} />
        ) : view === "perfil" ? (
          <ProfileView progress={progress} />
        ) : (
          <CharacterJourney
            character={character}
            chapterIndex={chapterIndex}
            progress={progress}
            onBackHome={() => setView("camino")}
            onOpenBattle={openBattle}
            onOpenCollection={() => setView("perfil")}
          />
        )}
      </div>

      {inChapter ? null : <BottomNav view={view} setView={setView} />}
    </main>
  );
}

function TopBar({
  view,
  setView,
  xp,
  level,
  characterName,
  onOpenCharacter,
}: {
  view: AppView;
  setView: (view: AppView) => void;
  xp: number;
  level: number;
  characterName: string;
  onOpenCharacter: () => void;
}) {
  return (
    <header className="game-header sticky top-0 z-30 -mx-3 mb-4 border-b border-gold/30 bg-navy/95 px-3 py-2 text-navy-foreground shadow-map backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:rounded-lg lg:border">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setView("camino")}
          className="h-auto min-w-0 justify-start gap-3 p-0 text-left text-navy-foreground hover:bg-transparent hover:text-gold"
          aria-label="Ir al camino histórico"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy text-navy-foreground shadow-seal">
            <Compass className="size-6 text-gold" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl font-bold leading-tight text-navy-foreground">
              Caminos de Historia
            </span>
            <span className="block truncate text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold">
              Atlas de aventuras
            </span>
          </span>
        </Button>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Navegación principal">
          <Button
            type="button"
            variant={view === "camino" ? "treasure" : "parchment"}
            size="nav"
            onClick={() => setView("camino")}
          >
            <MapIcon className="size-4" />
            Camino histórico
          </Button>
          <Button
            type="button"
            variant={view === "perfil" ? "treasure" : "parchment"}
            size="nav"
            onClick={() => setView("perfil")}
          >
            <UserCircle2 className="size-4" />
            Perfil
          </Button>
          <Button type="button" variant="adventure" size="nav" onClick={onOpenCharacter}>
            <Anchor className="size-4" />
            {characterName}
          </Button>
        </nav>

        <div className="xp-crest rounded-lg border border-gold/50 bg-navy-foreground/10 px-3 py-1.5 text-right shadow-seal">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold">Nivel {level}</p>
          <p className="text-sm font-black text-navy-foreground">{xp} XP</p>
        </div>
      </div>
    </header>
  );
}

function BottomNav({ view, setView }: { view: AppView; setView: (view: AppView) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-navy/95 px-4 py-3 shadow-map backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <Button
          type="button"
          variant={view === "camino" ? "treasure" : "parchment"}
          size="nav"
          onClick={() => setView("camino")}
        >
          <MapIcon className="size-4" />
          Inicio
        </Button>
        <Button
          type="button"
          variant={view === "perfil" ? "treasure" : "parchment"}
          size="nav"
          onClick={() => setView("perfil")}
        >
          <UserCircle2 className="size-4" />
          Perfil
        </Button>
      </div>
    </nav>
  );
}

function HomeView({ progress, onOpenCharacter }: { progress: ReturnType<typeof useHistoryProgress>; onOpenCharacter: (id: CharacterId) => void }) {
  return (
    <section className="campaign-home flex-1">
      <div className="campaign-scroll">
        <HeroPanel progress={progress} onOpenBlas={() => onOpenCharacter(FEATURED_CHARACTER_ID)} />
        <TimelinePath progress={progress} onOpenCharacter={onOpenCharacter} />
      </div>
    </section>
  );
}

function HeroPanel({ progress, onOpenBlas }: { progress: ReturnType<typeof useHistoryProgress>; onOpenBlas: () => void }) {
  const completed = progress.isCompleted(FEATURED_CHARACTER_ID);

  return (
    <section className="hero-expedition campaign-hero relative min-h-[34rem] overflow-hidden border border-gold/40 bg-navy text-navy-foreground shadow-map sm:min-h-[40rem]">
      <img src={blasHero} alt="Blas de Lezo ante Cartagena de Indias" width={1600} height={1100} className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center" />
      <div className="hero-vignette absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 campaign-hero-transition" aria-hidden="true" />
      <div className="relative flex min-h-[34rem] flex-col justify-end p-5 pb-14 sm:min-h-[40rem] sm:p-10 sm:pb-20 md:w-[68%]">
        <div className="mb-auto flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-gold">
          <span className="expedition-seal"><Compass className="size-5" /></span> Expedición disponible
        </div>
        <p className="font-display text-lg italic text-gold">Cartagena de Indias · 1741</p>
        <h1 className="mt-1 font-display text-5xl font-black leading-none sm:text-7xl">Blas de Lezo</h1>
        <p className="mt-2 font-display text-2xl italic text-navy-foreground/90 sm:text-3xl">El Almirante Invicto</p>
        <p className="mt-3 max-w-xl text-sm font-semibold leading-relaxed text-navy-foreground/85 sm:text-base">Una flota inmensa se acerca. Descubre cómo el ingenio, el terreno y la estrategia pueden cambiar la Historia.</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button type="button" variant="treasure" size="story" onClick={onOpenBlas}>
            {completed ? <Trophy className="size-5" /> : <Anchor className="size-5" />}
            {completed ? "Volver a la aventura" : "Comenzar aventura"}
          </Button>
          <div className="campaign-meter border border-gold/35 bg-navy/80 px-4 py-2 backdrop-blur-sm">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-gold">Aventuras completadas</p>
            <p className="text-lg font-black">{progress.historyProgress}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgressCard({ progress }: { progress: ReturnType<typeof useHistoryProgress> }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 text-ink shadow-map">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink">Perfil de explorador</p>
          <h2 className="font-display text-2xl font-black text-foreground">Nivel {progress.level}</h2>
        </div>
        <Medal className="size-9 text-gold" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm font-semibold text-foreground">
          <span>{progress.xpIntoLevel} / {XP_RULES.levelStep} XP</span>
          <span>{progress.levelProgress}%</span>
        </div>
        <Progress value={progress.levelProgress} className="h-3 bg-muted" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <StatTile label="Desbloqueados" value={progress.unlockedCount} />
        <StatTile label="Completados" value={progress.completedCount} />
      </div>
    </section>
  );
}

function TimelinePath({ progress, onOpenCharacter }: { progress: ReturnType<typeof useHistoryProgress>; onOpenCharacter: (id: CharacterId) => void }) {
  return (
    <section className="adventure-map campaign-map relative -mt-10 overflow-hidden border-x border-b border-gold/35 bg-parchment px-3 pb-12 pt-16 shadow-map sm:-mt-14 sm:px-8 sm:pb-16 sm:pt-20">
      <img src={campaignMap} alt="" width={1200} height={1800} loading="lazy" className="campaign-map-art absolute inset-0 h-full w-full object-cover" />
      <div className="campaign-map-wash absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto mb-8 flex max-w-4xl items-center justify-between gap-3 border-y border-carmine/30 py-4 text-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-carmine">Atlas de exploración</p>
          <h2 className="font-display text-4xl font-black text-foreground sm:text-5xl">El gran camino de la Historia</h2>
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <div className="text-right text-xs font-bold uppercase tracking-wide text-ink">
            <span className="block">Nivel {progress.level}</span>
            <span className="text-carmine">{progress.state.xp} XP · {progress.historyProgress}% completado</span>
          </div>
          <Compass className="size-12 text-primary compass-drift" />
        </div>
      </div>

      <div className="relative mx-auto max-w-5xl px-1 py-3 sm:px-8">
        <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M18 0 C18 12 82 10 82 24 S18 35 18 48 S82 60 82 73 S25 87 48 100" className="map-route-line" pathLength="1" />
        </svg>
        <div className="relative space-y-8 sm:space-y-10">
          {TIMELINE.map((entry, index) => {
            if (entry.type === "period") {
              const period = PERIODS[entry.id];
              return <PeriodNode key={`${entry.type}-${entry.id}-${index}`} period={period} />;
            }

            const character = CHARACTERS[entry.id];
            const canOpen = character.playable && progress.isUnlocked(character.id);
            return (
              <CharacterNode
                key={character.id}
                character={character}
                progress={progress}
                onOpen={canOpen ? () => onOpenCharacter(character.id) : undefined}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PeriodNode({ period }: { period: (typeof PERIODS)[keyof typeof PERIODS] }) {
  return (
    <div className="period-banner relative mx-auto max-w-[92%] border border-gold/45 bg-navy px-5 py-4 text-navy-foreground shadow-map sm:max-w-[76%]">
      <span className="absolute -left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-navy text-gold shadow-seal">
        <ScrollText className="size-5" />
      </span>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-display text-xl font-black">{period.title}</h3>
        <span className="text-xs font-bold uppercase tracking-wide text-gold">{period.range}</span>
      </div>
      <p className="mt-1 text-sm text-navy-foreground/80">{period.marker}</p>
    </div>
  );
}

function CharacterNode({
  character,
  progress,
  onOpen,
}: {
  character: HistoricalCharacter;
  progress: ReturnType<typeof useHistoryProgress>;
  onOpen?: (() => void) | undefined;
}) {
  const completed = progress.isCompleted(character.id);
  const unlocked = progress.isUnlocked(character.id);
  const playable = unlocked && character.playable;
  const futureUnlocked = unlocked && !character.playable && character.id === "proximo-reto";
  const statusText = completed
    ? "Completado"
    : playable
      ? "Desbloqueado"
      : futureUnlocked
        ? "Desbloqueado · próximamente"
        : "Bloqueado";

  return (
    <div className={cn("relative flex", character.periodId === "edad-media" || character.id === FEATURED_CHARACTER_ID ? "justify-end" : "justify-start")}>
      <span
        className={cn(
          "absolute left-1/2 top-5 z-10 hidden size-7 -translate-x-1/2 items-center justify-center rounded-full border shadow-seal sm:flex",
          completed
            ? "border-gold bg-gold text-gold-foreground"
            : playable
              ? "border-gold bg-carmine text-carmine-foreground seal-breathe"
              : futureUnlocked
                ? "border-gold bg-sea text-sea-foreground"
                : "border-border bg-muted text-ink",
        )}
      >
        {completed ? <CheckCircle2 className="size-4" /> : playable ? <Star className="size-4" /> : <Lock className="size-4" />}
      </span>

      <Button
        type="button"
        variant="node"
        size="node"
        disabled={!playable && !completed}
        onClick={onOpen}
        className={cn(
          "map-character-node campaign-character w-[91%] justify-start text-left sm:w-[58%]",
          !playable && !completed ? "is-undiscovered opacity-80" : "opacity-100",
          completed ? "border-gold bg-gold/15" : null,
        )}
      >
        <div className="flex w-full items-center gap-3">
          <div
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-full border-2",
              completed
                ? "border-gold bg-gold text-gold-foreground"
                : playable
                  ? "border-carmine bg-carmine text-carmine-foreground"
                  : futureUnlocked
                    ? "border-sea bg-sea text-sea-foreground"
                    : "border-border bg-muted text-ink",
            )}
          >
            {character.id === FEATURED_CHARACTER_ID ? <Anchor className="size-6" /> : <Crown className="size-5" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-xl font-black text-foreground sm:text-2xl">{character.name}</h3>
              <span className="rounded-full border border-border bg-parchment px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-ink">
                {statusText}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink">{character.role} · {character.years}</p>
            <p className="mt-1 text-sm text-ink">{character.oneLine}</p>
          </div>
          {playable || completed ? <ChevronRight className="size-5 shrink-0 text-primary" /> : null}
        </div>
      </Button>
    </div>
  );
}

function ProfileView({ progress }: { progress: ReturnType<typeof useHistoryProgress> }) {
  const completedNames = progress.state.completedCharacterIds.map((id) => CHARACTERS[id].name);

  return (
    <section className="grid flex-1 gap-4 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-4">
        <section className="rounded-2xl border border-border bg-card p-5 text-ink shadow-map">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-ink">Perfil</p>
              <h1 className="font-display text-4xl font-black text-foreground">Explorador histórico</h1>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Tu progreso se guarda en este dispositivo para continuar la aventura después.
              </p>
            </div>
            <UserCircle2 className="size-12 text-primary" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <StatTile label="XP total" value={progress.state.xp} />
            <StatTile label="Nivel" value={progress.level} />
            <StatTile label="Desbloqueados" value={`${progress.unlockedCount}/${progress.totalCharacters}`} />
            <StatTile label="Completados" value={`${progress.completedCount}/${progress.totalCharacters}`} />
          </div>

          {progress.playableCharacters.map(character => <p key={character.id} className="mt-4 font-bold text-ink">{character.name} · Episodios completados: {character.episodes.filter(episode => progress.state.completedEpisodeIds.includes(episode.id)).length} de {character.episodes.length}</p>)}

          <div className="mt-5 space-y-2">
            <div className="flex justify-between text-sm font-semibold text-foreground">
              <span>Progreso de Historia de España</span>
              <span>{progress.historyProgress}%</span>
            </div>
            <Progress value={progress.historyProgress} className="h-3 bg-muted" />
          </div>
        </section>

        <HeroObjectAlbum completedEpisodeIds={progress.state.completedEpisodeIds} />

        <section className="rounded-2xl border border-border bg-parchment p-5 text-ink shadow-map">
          <h2 className="font-display text-2xl font-black text-foreground">Personajes completados</h2>
          {completedNames.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {completedNames.map((name) => (
                <span key={name} className="rounded-full border border-gold bg-gold/15 px-3 py-1 text-sm font-bold text-foreground">
                  <CheckCircle2 className="mr-1 inline size-4 text-gold" />
                  {name}
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-border bg-card p-4 text-sm text-ink">
              Aún no hay personajes completados. Empieza con Blas de Lezo para ganar tu primera insignia.
            </div>
          )}
        </section>
      </div>

      <aside className="space-y-4">
        <ProgressCard progress={progress} />
        <section className="rounded-2xl border border-border bg-card p-4 text-ink shadow-map">
          <h2 className="font-display text-2xl font-black text-foreground">Atributos</h2>
          <div className="mt-3 space-y-3">
            {Object.values(ATTRIBUTE_DEFINITIONS).map((attribute) => (
              <div key={attribute.id} className="rounded-xl border border-border bg-parchment p-3">
                <p className="font-bold text-foreground">{attribute.label}</p>
                <p className="text-sm leading-relaxed text-ink">{attribute.description}</p>
              </div>
            ))}
          </div>
        </section>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button type="button" variant="carmine" size="story" className="w-full">
              <RotateCcw className="size-5" />
              Reiniciar progreso
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="border-border bg-card text-ink">
            <AlertDialogHeader>
              <AlertDialogTitle>¿Reiniciar la aventura?</AlertDialogTitle>
              <AlertDialogDescription>
                Se borrarán XP, respuestas, capítulos completados y desbloqueos guardados en este dispositivo.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  progress.resetProgress();
                  toast.success("Progreso reiniciado");
                }}
              >
                Reiniciar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </aside>
    </section>
  );
}

function CharacterJourney({
  character,
  chapterIndex,
  progress,
  onBackHome,
  onOpenBattle,
  onOpenCollection,
}: {
  character: HistoricalCharacter;
  chapterIndex: number;
  progress: ReturnType<typeof useHistoryProgress>;
  onBackHome: () => void;
  onOpenBattle: () => void;
  onOpenCollection: () => void;
}) {
  const [rewardObject, setRewardObject] = useState<HeroObject | null>(null);
  const episode = character.episodes.find(episode => episode.id === progress.state.activeEpisodeByCharacter[character.id]);
  const finishCurrentEpisode = () => {
    if (!episode || episode.kind === "upcoming") return;
    const alreadyCompleted = progress.state.completedEpisodeIds.includes(episode.id);
    const completesCharacter = areAllEpisodesCompleted(character.episodes, [...progress.state.completedEpisodeIds, episode.id]);
    progress.completeEpisode(character, episode);
    progress.setCharacterChapterIndex(character.id, completesCharacter ? character.chapters.length : -1);
    toast.success(completesCharacter ? `¡${character.name} completado!` : `¡Enhorabuena! Episodio ${episode.number} completado`, {
      description: alreadyCompleted ? "Puedes volver a leerlo cuando quieras." : `+${episode.completionXp} XP por terminar el episodio.`,
    });
    const object = alreadyCompleted ? undefined : getHeroObjectUnlockedBy(episode.id);
    if (object) window.setTimeout(() => setRewardObject(object), 600);
  };
  const totalChapters = character.chapters.length;
  const completed = progress.isCompleted(character.id);
  const quizChapter = getQuizChapter(character);
  const quizXp = quizChapter
    ? quizChapter.questions.reduce(
        (total, question) => total + (progress.state.answeredQuestions[question.id]?.xpAwarded ?? 0),
        0,
      )
    : 0;
  const completionXp = completed ? getCompletionXp(character) : 0;

  const rewardDialog = <HeroObjectRewardDialog object={rewardObject} onClose={() => setRewardObject(null)}
    onOpenCollection={() => { setRewardObject(null); onOpenCollection(); }} />;

  if (completed && chapterIndex >= character.chapters.length) {
    return <>{rewardDialog}<CompletionScreen character={character} quizXp={quizXp} completionXp={completionXp} onBackHome={onBackHome}
      onReplay={() => progress.setCharacterChapterIndex(character.id, -1)} /></>;
  }

  if (chapterIndex < 0) {
    return <>{rewardDialog}<CharacterCover character={character} progress={progress} onBackHome={onBackHome} onOpenBattle={onOpenBattle} /></>;
  }

  if (episode?.kind === "story") {
    return <StoryReader episode={episode} pageIndex={chapterIndex} progress={progress}
      onExit={() => progress.setCharacterChapterIndex(character.id, -1)}
      onPageChange={index => progress.setCharacterChapterIndex(character.id, index)}
      onComplete={finishCurrentEpisode}
      renderQuiz={chapter => <QuizChapterView chapter={chapter} progress={progress} />} />;
  }

  if (chapterIndex >= totalChapters) {
    return (
      <CompletionScreen
        character={character}
        quizXp={quizXp}
        completionXp={completionXp}
        onBackHome={onBackHome}
        onReplay={() => progress.setCharacterChapterIndex(character.id, 0)}
      />
    );
  }

  const chapter = character.chapters[chapterIndex];
  if (!chapter) {
    return (
      <CompletionScreen
        character={character}
        quizXp={quizXp}
        completionXp={completionXp}
        onBackHome={onBackHome}
        onReplay={() => progress.setCharacterChapterIndex(character.id, 0)}
      />
    );
  }
  const Icon = chapterIcon[chapter.kind];
  const chapterProgress = Math.round(((chapterIndex + 1) / totalChapters) * 100);
  const isQuiz = chapter.kind === "quiz";
  const isMap = chapter.kind === "map";
  const canContinue = isQuiz ? areAllQuizQuestionsAnswered(chapter, progress.state.answeredQuestions) : true;

  const goPrevious = () => {
    progress.setCharacterChapterIndex(character.id, chapterIndex - 1);
  };

  const goNext = () => {
    if (chapterIndex === totalChapters - 1) {
      finishCurrentEpisode();
      return;
    }
    progress.setCharacterChapterIndex(character.id, chapterIndex + 1);
  };

  const period = PERIODS[character.periodId];

  return (
    <section key={chapter.id} className="chapter-enter campaign-chapter flex-1 space-y-4 pb-20 sm:pb-0">
      <div className="campaign-ribbon border border-gold/35 bg-navy p-4 text-navy-foreground shadow-map">
        <nav aria-label="Estás aquí" className="flex flex-wrap items-center gap-1 text-[0.7rem] font-bold uppercase tracking-wide text-navy-foreground/60">
          <button type="button" onClick={onBackHome} className="hover:text-gold">Inicio</button>
          <ChevronRight className="size-3" />
          <span>{period?.title ?? character.periodId}</span>
          <ChevronRight className="size-3" />
          <button type="button" onClick={() => progress.setCharacterChapterIndex(character.id, -1)} className="hover:text-gold">{character.name}</button>
          <ChevronRight className="size-3" />
          <span className="text-gold">{chapter.shortTitle}</span>
        </nav>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-xl font-black">{character.name}</p>
          <div className="flex items-center gap-2 border border-gold/40 bg-navy-foreground/10 px-3 py-1 text-sm font-bold text-navy-foreground">
            <Icon className="size-4 text-primary" />
            Capítulo {chapterIndex + 1} de {totalChapters}
          </div>
        </div>
        <div className="mt-3 space-y-3">
          <Progress value={chapterProgress} className="h-2 bg-muted" aria-label={`Progreso del personaje ${chapterProgress}%`} />
          <JourneyStepper
            character={character}
            chapterIndex={chapterIndex}
            onSelect={(index) => progress.setCharacterChapterIndex(character.id, index)}
          />
        </div>
      </div>

      <article className={cn("campaign-page border border-border bg-card text-ink shadow-map", isMap ? "battle-chapter-page p-0" : "p-5 sm:p-8")}>
        <p className={cn("text-xs font-bold uppercase tracking-wide text-ink", isMap && "sr-only")}>
          {getChapterStages(chapter).map(getStageLabel).join(" · ")}
        </p>
        <h1 className={cn("mt-1 font-display text-3xl font-black text-foreground sm:text-4xl", isMap && "sr-only")}>{chapter.title}</h1>
        <div className={cn(isMap ? "mt-0" : "mt-5")}>
          <ChapterContent chapter={chapter} progress={progress} />
        </div>
      </article>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-gold/35 bg-navy/95 p-3 backdrop-blur sm:static sm:justify-between sm:border-0 sm:bg-transparent sm:p-0">
        <Button type="button" variant="parchment" size="story" className="flex-1 sm:flex-none" onClick={goPrevious}>
          <ChevronLeft className="size-5" />
          {chapterIndex === 0 ? "Portada" : "Anterior"}
        </Button>
        <Button type="button" variant={canContinue ? "adventure" : "parchment"} size="story" className="flex-[2] sm:flex-none" onClick={goNext} disabled={!canContinue}>
          {chapterIndex === totalChapters - 1
            ? "Ver resultado"
            : `Continuar: ${character.chapters[chapterIndex + 1]?.shortTitle ?? ""}`}
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </section>
  );
}

function CharacterCover({
  character,
  progress,
  onBackHome,
  onOpenBattle,
}: {
  character: HistoricalCharacter;
  progress: ReturnType<typeof useHistoryProgress>;
  onBackHome: () => void;
  onOpenBattle: () => void;
}) {
  const heroObject = getHeroObjectForCharacter(character.id);
  return (
    <section className="chapter-enter hero-dossier grid flex-1 gap-0 overflow-hidden border border-gold/40 bg-navy shadow-map lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="hero-expedition relative overflow-hidden bg-navy text-navy-foreground">
        <img src={blasHero} alt="Blas de Lezo defendiendo Cartagena de Indias" width={1600} height={1100} className="absolute inset-0 h-full w-full object-cover object-[62%_center]" />
        <div className="hero-vignette absolute inset-0" aria-hidden="true" />
        <div className="relative flex min-h-[34rem] flex-col justify-between p-5 sm:min-h-[42rem] sm:p-10">
          <Button type="button" variant="parchment" size="sm" onClick={onBackHome} className="w-fit">
            <ChevronLeft className="size-4" />
            Camino histórico
          </Button>

          <div className="max-w-xl">
            <div className="mb-5 flex size-20 items-center justify-center rounded-full border-2 border-gold bg-navy/80 text-gold shadow-glow backdrop-blur-sm">
              <Anchor className="size-10 text-carmine" />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-gold">{character.cover.dates}</p>
            <h1 className="mt-2 font-display text-5xl font-black leading-none sm:text-6xl">{character.cover.title}</h1>
            <p className="mt-4 font-display text-2xl italic leading-snug text-gold">“{character.cover.subtitle}”</p>
            <p className="mt-3 text-lg text-navy-foreground/80">{character.cover.role}</p>
            <Button
              type="button"
              variant="treasure"
              size="story"
              className="mt-8"
              onClick={() => {
                 const first = character.episodes.find(episode => episode.kind !== "upcoming");
                 if (first) progress.openEpisode(character.id, first);
               }}
            >
              <Flag className="size-5" />
              {character.cover.cta}
            </Button>
          </div>
        </div>
      </div>

      <aside className="dossier-sidebar space-y-4 bg-parchment p-4 text-ink sm:p-5">
        <section className="campaign-page border border-border bg-card p-4 text-ink shadow-map">
          <p className="text-xs font-bold uppercase tracking-wide text-ink">Episodios</p>
          <div className="mt-3 space-y-2">
            {character.episodes.map(episode => {
              const completed = progress.state.completedEpisodeIds.includes(episode.id);
              return <Button key={episode.id} variant="parchment" size="story" disabled={episode.kind === "upcoming"}
                className="chapter-index-row h-auto w-full justify-start whitespace-normal p-3 text-left"
                onClick={() => progress.openEpisode(character.id, episode)}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">{episode.number}</span>
                <span className="min-w-0"><span className="block font-semibold">{episode.title}</span><span className="block text-sm">{episode.setting}</span><span className="block text-sm font-bold">{completed ? "Completado" : episode.kind === "upcoming" ? "Próximamente" : "Disponible"}</span></span>
                {episode.kind === "upcoming" ? <Lock className="size-4 shrink-0" /> : completed ? <CheckCircle2 className="size-4 shrink-0" /> : null}
              </Button>;
            })}
          </div>
        </section>
        {character.playable && heroObject ? <HeroObjectCoverCard object={heroObject} unlocked={isHeroObjectUnlocked(heroObject, progress.state.completedEpisodeIds)} /> : null}
        {getMapChapterIndex(character) >= 0 ? (
          <section className="battle-entry relative overflow-hidden border border-gold/50 bg-navy p-4 text-navy-foreground shadow-map">
            <div className="relative z-10">
              <p className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-gold">
                Capítulo {getMapChapterIndex(character) + 1} de la historia
              </p>
              <h2 className="mt-1 font-display text-2xl font-black">Mapa de la batalla</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">Forma parte del recorrido: sigue las fases del sitio y continúa después con la estrategia.</p>
              <Button type="button" variant="treasure" size="story" className="mt-4 w-full" onClick={onOpenBattle}>
                <MapIcon className="size-5" />
                Ir al mapa de la batalla
              </Button>
            </div>
          </section>
        ) : null}
        <AttributePanel attributes={character.attributes} />
      </aside>
    </section>
  );
}

function JourneyStepper({
  character,
  chapterIndex,
  onSelect,
}: {
  character: HistoricalCharacter;
  chapterIndex: number;
  onSelect: (index: number) => void;
}) {
  const current = character.chapters[chapterIndex];
  const currentStages = current ? getChapterStages(current) : [];
  const reachedStages = new Set(
    character.chapters.slice(0, chapterIndex + 1).flatMap((chapter) => getChapterStages(chapter)),
  );
  const stageToChapter = (stageId: string) =>
    character.chapters.findIndex((chapter) => getChapterStages(chapter).includes(stageId as never));
  return (
    <nav aria-label="Etapas de la historia" className="-mx-1 overflow-x-auto pb-1">
      <ol className="flex min-w-max items-center gap-1 px-1">
        {TEMPLATE_STAGES.map((stage, index) => {
          const isCurrent = currentStages.includes(stage.id);
          const reached = reachedStages.has(stage.id);
          const target = stageToChapter(stage.id);
          return (
            <li key={stage.id} className="flex items-center gap-1">
              <button
                type="button"
                disabled={!reached || target < 0}
                onClick={() => onSelect(target)}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "whitespace-nowrap border px-2 py-1 text-[0.62rem] font-black uppercase tracking-wide transition-colors",
                  isCurrent
                    ? "border-gold bg-gold text-gold-foreground"
                    : reached
                      ? "border-gold/50 text-gold hover:bg-gold/15"
                      : "border-navy-foreground/15 text-navy-foreground/40",
                )}
              >
                {stage.label}
              </button>
              {index < TEMPLATE_STAGES.length - 1 ? <span className="h-px w-2 bg-gold/40" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ChapterContent({ chapter, progress }: { chapter: CharacterChapter; progress: ReturnType<typeof useHistoryProgress> }) {
  if (chapter.kind === "context") {
    return <ContextChapterView chapter={chapter} />;
  }
  if (chapter.kind === "decision") {
    return <DecisionChapterView chapter={chapter} progress={progress} />;
  }
  if (chapter.kind === "map") {
    return (
      <div>
        <BattleMap map={chapter.map} />
      </div>
    );
  }
  if (chapter.kind === "strategy") {
    return <StrategyChapterView chapter={chapter} />;
  }
  if (chapter.kind === "consequences") {
    return <ConsequencesChapterView chapter={chapter} />;
  }
  if (chapter.kind === "lesson") {
    return <LessonChapterView chapter={chapter} />;
  }
  return <QuizChapterView chapter={chapter} progress={progress} />;
}

function ContextChapterView({ chapter }: { chapter: Extract<CharacterChapter, { kind: "context" }> }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-parchment px-3 py-1 text-sm font-bold text-foreground">
          <ScrollText className="size-4 text-primary" />
          Año {chapter.year}
        </div>
        {chapter.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-foreground">
            {paragraph}
          </p>
        ))}
        <div className="grid gap-2 sm:grid-cols-3">
          {chapter.highlights.map((highlight) => (
            <div key={highlight} className="rounded-xl border border-border bg-parchment p-3 text-sm font-bold text-foreground">
              <Star className="mb-2 size-5 text-gold" />
              {highlight}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-aged shadow-map">
        <div className="border-b border-border bg-parchment px-4 py-3">
          <h3 className="font-display text-xl font-black text-foreground">{chapter.asset.title}</h3>
          <p className="text-sm text-ink">{chapter.asset.description}</p>
        </div>
        <svg viewBox="0 0 320 260" role="img" aria-label="Mapa contextual del Caribe" className="h-72 w-full map-grid">
          <path d="M0 0H320V260H0Z" className="fill-sea/20" />
          <path d="M36 58C78 30 136 44 162 76C118 92 80 104 48 128C26 112 20 82 36 58Z" className="fill-parchment stroke-ink/30" />
          <path d="M178 115C220 90 274 112 298 152C258 160 228 184 192 202C168 178 154 142 178 115Z" className="fill-parchment stroke-ink/30" />
          <path d="M92 116C142 106 196 112 242 148" className="fill-none stroke-carmine stroke-[4]" strokeDasharray="10 8" />
          <circle cx="245" cy="150" r="11" className="fill-carmine stroke-gold stroke-[3]" />
          <circle cx="88" cy="114" r="9" className="fill-navy stroke-gold stroke-[3]" />
          <text x="46" y="48" className="fill-ink font-display text-[18px] font-bold">España</text>
          <text x="190" y="210" className="fill-ink font-display text-[18px] font-bold">Caribe</text>
          <text x="206" y="136" className="fill-ink text-[13px] font-bold">Cartagena de Indias</text>
          <text x="74" y="102" className="fill-ink text-[13px] font-bold">Rutas</text>
        </svg>
      </div>
    </div>
  );
}

function DecisionChapterView({ chapter, progress }: { chapter: DecisionChapter; progress: ReturnType<typeof useHistoryProgress> }) {
  const selectedId = progress.state.selectedDecisions[chapter.id];
  const selectedOption = chapter.options.find((option) => option.id === selectedId);

  return (
    <div className="space-y-5">
      <div className="mission-alert border-l-4 border-carmine bg-carmine/10 p-5">
        <p className="text-lg font-bold leading-relaxed text-foreground">{chapter.problem}</p>
      </div>

      <div>
        <h2 className="font-display text-3xl font-black text-foreground">{chapter.prompt}</h2>
        <div className="mt-4 grid gap-3">
          {chapter.options.map((option) => {
            const chosen = selectedId === option.id;
            return (
              <Button
                key={option.id}
                type="button"
                variant={chosen ? "treasure" : "parchment"}
                size="story"
                className="h-auto justify-start whitespace-normal text-left"
                onClick={() => progress.selectDecision(chapter.id, option)}
              >
                <Target className="size-5 shrink-0" />
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      {selectedOption ? (
        <div className="chapter-enter rounded-2xl border border-gold bg-gold/15 p-4 shadow-glow">
          <div className="flex gap-3">
            <Brain className="mt-1 size-6 shrink-0 text-primary" />
            <div>
              <p className="font-bold text-foreground">Principio estratégico: {selectedOption.principle}</p>
              <p className="mt-2 leading-relaxed text-ink">{selectedOption.feedback}</p>
              {selectedOption.recommended ? (
                <p className="mt-2 text-sm font-bold text-primary">Estrategia especialmente adecuada para este reto.</p>
              ) : (
                <p className="mt-2 text-sm font-bold text-ink">
                  Buena hipótesis para comparar. La clave es aprender por qué otra opción encaja mejor.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StrategyChapterView({ chapter }: { chapter: Extract<CharacterChapter, { kind: "strategy" }> }) {
  return (
    <div className="space-y-5">
      <p className="text-lg leading-relaxed text-foreground">{chapter.intro}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {chapter.concepts.map((concept, index) => {
          const attribute = ATTRIBUTE_DEFINITIONS[concept.attributeId];
          return (
            <div
              key={concept.id}
              className={cn(
                "chapter-enter rounded-2xl border border-border bg-parchment p-4 shadow-map",
                index === 1 ? "delay-75" : index === 2 ? "delay-150" : null,
              )}
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-seal">
                {concept.attributeId === "estrategia" ? <Swords className="size-6" /> : concept.attributeId === "ingenio" ? <Lightbulb className="size-6" /> : <Shield className="size-6" />}
              </div>
              <h3 className="mt-4 font-display text-2xl font-black text-foreground">{concept.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{concept.body}</p>
              <p className="mt-3 rounded-full border border-border bg-card px-3 py-1 text-xs font-bold uppercase tracking-wide text-foreground">
                {attribute.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ConsequencesChapterView({ chapter }: { chapter: Extract<CharacterChapter, { kind: "consequences" }> }) {
  return (
    <div className="space-y-5">
      <p className="text-lg leading-relaxed text-foreground">{chapter.intro}</p>
      <ol className="space-y-3">
        {chapter.outcomes.map((outcome, index) => (
          <li key={outcome.id} className="chapter-enter flex gap-3 rounded-2xl border border-border bg-parchment p-4 text-ink shadow-map">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-black text-primary-foreground">{index + 1}</span>
            <div>
              <h3 className="font-display text-2xl font-black text-foreground">{outcome.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink">{outcome.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function LessonChapterView({ chapter }: { chapter: Extract<CharacterChapter, { kind: "lesson" }> }) {
  return (
    <div className="space-y-5">
      <h2 className="font-display text-3xl font-black text-foreground">LO QUE PODEMOS APRENDER</h2>
      <AttributePanel attributes={chapter.attributes} />
      <div className="rounded-2xl border border-gold bg-gold/15 p-5 shadow-glow">
        <p className="text-xl font-bold leading-relaxed text-foreground">{chapter.conclusion}</p>
      </div>
    </div>
  );
}

function QuizChapterView({ chapter, progress }: { chapter: QuizChapter; progress: ReturnType<typeof useHistoryProgress> }) {
  const answeredCount = chapter.questions.filter((question) => progress.state.answeredQuestions[question.id]).length;
  const earnedXp = chapter.questions.reduce(
    (total, question) => total + (progress.state.answeredQuestions[question.id]?.xpAwarded ?? 0),
    0,
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-parchment p-4 text-ink">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg leading-relaxed text-ink">{chapter.intro}</p>
          <span className="border border-gold bg-gold/15 px-3 py-1 text-sm font-black text-ink">
            {earnedXp} XP ganados
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex justify-between text-sm font-semibold text-ink">
            <span>{answeredCount} de {chapter.questions.length} respondidas</span>
            <span>{Math.round((answeredCount / chapter.questions.length) * 100)}%</span>
          </div>
          <Progress value={(answeredCount / chapter.questions.length) * 100} className="h-3 bg-muted" />
        </div>
      </div>

      <div className="space-y-4">
        {chapter.questions.map((question, questionIndex) => {
          const answerProgress = progress.state.answeredQuestions[question.id];
          const selectedAnswer = question.answers.find((answer) => answer.id === answerProgress?.answerId);

          return (
            <div key={question.id} className="quiz-mission border border-border bg-card p-4 text-ink shadow-map sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-black">
                  {questionIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-black text-foreground">{question.prompt}</h3>
                  <div className="mt-3 grid gap-2">
                    {question.answers.map((answer) => {
                      const chosen = answerProgress?.answerId === answer.id;
                      const answered = Boolean(answerProgress);
                      return (
                        <Button
                          key={answer.id}
                          type="button"
                          variant={chosen ? (answer.correct ? "treasure" : "carmine") : "parchment"}
                          size="story"
                          disabled={answered}
                          className="h-auto justify-start whitespace-normal text-left"
                          onClick={() => {
                            progress.answerQuestion(question, answer);
                            if (answer.correct) {
                              toast.success(`+${question.xp} XP`, { description: "Respuesta correcta." });
                            } else {
                              toast.message("Buena tentativa", { description: "Lee la pista y sigue avanzando." });
                            }
                          }}
                        >
                          {chosen && answer.correct ? <CheckCircle2 className="size-5 shrink-0" /> : <Sparkles className="size-5 shrink-0" />}
                          {answer.label}
                        </Button>
                      );
                    })}
                  </div>

                  {selectedAnswer ? (
                    <div className="chapter-enter mt-3 rounded-xl border border-border bg-parchment p-3 text-ink">
                      <p className="text-sm font-bold text-foreground">
                        {selectedAnswer.correct ? "Has acertado." : "No era esa, pero la pista ayuda."}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">{selectedAnswer.feedback}</p>
                      {selectedAnswer.correct ? null : (
                        <Button type="button" variant="parchment" size="sm" className="mt-3" onClick={() => progress.retryQuestion(question.id)}>
                          <RotateCcw className="size-4" />
                          Probar otra vez
                        </Button>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CompletionScreen({
  character,
  quizXp,
  completionXp,
  onBackHome,
  onReplay,
}: {
  character: HistoricalCharacter;
  quizXp: number;
  completionXp: number;
  onBackHome: () => void;
  onReplay: () => void;
}) {
  const nextName = character.nextCharacterId ? CHARACTERS[character.nextCharacterId].name : "Siguiente personaje";

  return (
    <section className="chapter-enter flex-1 rounded-2xl border border-border bg-navy p-6 text-navy-foreground shadow-map sm:p-8">
      <div className="mx-auto flex min-h-[34rem] max-w-3xl flex-col items-center justify-center text-center">
        <div className="flex size-24 items-center justify-center rounded-full border border-gold bg-parchment text-ink shadow-glow seal-breathe">
          <Trophy className="size-14 text-gold" />
        </div>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.24em] text-gold">Misión completada</p>
        <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
          ¡HAS COMPLETADO A {character.name.toUpperCase()}!
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-navy-foreground/85">
          Has terminado todos los episodios de {character.name}.
        </p>

        <div className="mt-6 grid w-full gap-3 sm:grid-cols-3">
          <RewardTile label="XP del quiz" value={`+${quizXp}`} />
          <RewardTile label="Finalización" value={`+${completionXp}`} />
          <RewardTile label="Desbloqueo" value={nextName} />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button type="button" variant="treasure" size="story" onClick={onBackHome}>
            <MapIcon className="size-5" />
            Volver al camino
          </Button>
          <Button type="button" variant="parchment" size="story" onClick={onReplay}>
            <RotateCcw className="size-5" />
            Repasar capítulos
          </Button>
        </div>
      </div>
    </section>
  );
}

function AttributePanel({ attributes }: { attributes: Array<{ id: AttributeId; value: number }> }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 text-ink shadow-map">
      <h2 className="font-display text-2xl font-black text-foreground">Atributos de la misión</h2>
      <div className="mt-4 space-y-4">
        {attributes.map((attribute) => {
          const definition = ATTRIBUTE_DEFINITIONS[attribute.id];
          return (
            <div key={attribute.id}>
              <div className="mb-1 flex justify-between gap-3 text-sm font-bold text-foreground">
                <span>{definition.label}</span>
                <span>{attribute.value}</span>
              </div>
              <Progress value={attribute.value} className="h-3 bg-muted" />
              <p className="mt-1 text-sm text-ink">{definition.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function StatTile({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-border bg-parchment p-3 text-ink shadow-map">
      <p className="text-xs font-bold uppercase tracking-wide text-ink">{label}</p>
      <p className="mt-1 text-2xl font-black text-foreground">{value}</p>
    </div>
  );
}

function RewardTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-gold/60 bg-parchment p-4 text-ink shadow-glow">
      <p className="text-xs font-bold uppercase tracking-wide text-ink">{label}</p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}

function areAllQuizQuestionsAnswered(
  chapter: QuizChapter,
  answeredQuestions: ReturnType<typeof useHistoryProgress>["state"]["answeredQuestions"],
) {
  return chapter.questions.every((question) => answeredQuestions[question.id]);
}