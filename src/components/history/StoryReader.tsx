import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { CharacterEpisode, EpisodePage } from "@/data/episodes";
import type { QuizChapter } from "@/data/history";
import type { useHistoryProgress } from "@/hooks/useHistoryProgress";

export function StoryReader({ episode, pageIndex, progress, onExit, onComplete, onPageChange, renderQuiz }: {
  episode: Extract<CharacterEpisode, { kind: "story" }>; pageIndex: number;
  progress: ReturnType<typeof useHistoryProgress>; onExit: () => void; onComplete: () => void;
  onPageChange: (index: number) => void; renderQuiz: (chapter: QuizChapter) => ReactNode;
}) {
  const page = episode.pages[pageIndex] ?? episode.pages[0];
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => { setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window); }, []);
  useEffect(() => {
    setSpeaking(false);
    window.scrollTo(0, 0);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [page?.id]);
  if (!page) return null;
  const selected = page.kind === "choice" ? progress.state.answeredQuestions[page.question.id] : undefined;
  const selectedAnswer = page.kind === "choice" ? page.question.answers.find(answer => answer.id === selected?.answerId) : undefined;
  const canContinue = page.kind === "choice" ? Boolean(selectedAnswer) : page.kind === "quiz" ? page.questions.every(question => progress.state.answeredQuestions[question.id]) : true;
  const speak = () => {
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    if (page.kind !== "story") return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance([page.title, ...page.paragraphs, ...(page.fact ? [`¿Sabías que…? ${page.fact}`] : [])].join("\n\n"));
    utterance.lang = "es-ES";
    utterance.rate = 0.85;
    const voice = window.speechSynthesis.getVoices().find(voice => voice.lang === "es-ES");
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true); window.speechSynthesis.speak(utterance);
  };
  return (
    <>
    <section className="chapter-enter campaign-chapter space-y-4 pb-20 sm:pb-0">
      <div className="campaign-ribbon border border-gold/35 bg-navy p-4 text-navy-foreground shadow-map">
        <Button variant="parchment" size="sm" onClick={onExit}><ChevronLeft className="size-4" />Episodios</Button>
        <p className="mt-3 text-sm text-gold">Episodio {episode.number} · {episode.setting}</p>
        <p className="mt-1 font-display text-xl">{episode.title}</p>
        <p className="my-2 text-sm">Página {pageIndex + 1} de {episode.pages.length}</p>
        <Progress value={(pageIndex + 1) / episode.pages.length * 100} aria-label="Progreso del cuento" />
      </div>
      <article className="campaign-page border border-border bg-card p-5 text-ink shadow-map sm:p-8">
        <div className="mx-auto max-w-prose">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-3xl leading-tight">{page.title}</h1>
            {page.kind === "story" && supported && <Button variant="parchment" size="sm" onClick={speak} aria-pressed={speaking}>{speaking ? <Square className="size-4" /> : <Volume2 className="size-4" />}{speaking ? "Parar" : "Escuchar"}</Button>}
          </div>
          {page.kind === "story" && page.illustration && <StoryIllustration battle={page.illustration === "battle"} />}
          {(page.kind === "story" || page.kind === "choice") && <div className="space-y-6 font-display text-xl leading-[1.8]">{page.paragraphs.map((paragraph, index) => <p key={index} data-story-paragraph>{paragraph}</p>)}</div>}
          {page.kind === "story" && page.fact && <aside className="mt-6 border border-border bg-parchment p-4 font-display text-xl leading-[1.8]"><h2 className="font-bold">¿Sabías que…?</h2><p>{page.fact}</p></aside>}
          {page.kind === "choice" && <div className="mt-6 space-y-4"><h2 className="font-display text-xl leading-[1.8]">{page.question.prompt}</h2>{page.question.answers.map(answer => <Button key={answer.id} variant={selected?.answerId === answer.id ? "treasure" : "parchment"} size="story" disabled={Boolean(selectedAnswer)} className="h-auto w-full justify-start whitespace-normal text-left text-lg" onClick={() => progress.answerQuestion(page.question, answer)}>{answer.label}</Button>)}{selectedAnswer && <p role="status" className="border border-border bg-parchment p-4 font-display text-xl leading-[1.8]">{selectedAnswer.feedback}</p>}</div>}
          {page.kind === "recap" && <ul className="list-disc space-y-5 pl-5 font-display text-xl leading-[1.8]">{page.items.map(item => <li key={item}>{item}</li>)}</ul>}
          {page.kind === "quiz" && renderQuiz(toQuizChapter(page))}
        </div>
      </article>
    </section>
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-gold/35 bg-navy/95 p-3 backdrop-blur sm:static sm:justify-between sm:border-0 sm:bg-transparent sm:p-0">
        <Button variant="parchment" size="story" className="flex-1 sm:flex-none" onClick={() => pageIndex === 0 ? onExit() : onPageChange(pageIndex - 1)}><ChevronLeft className="size-5" />Atrás</Button>
        <Button variant="adventure" size="story" className="flex-[2] sm:flex-none" disabled={!canContinue} onClick={() => pageIndex === episode.pages.length - 1 ? onComplete() : onPageChange(pageIndex + 1)}>{pageIndex === episode.pages.length - 1 ? "Terminar episodio" : "Siguiente"}<ChevronRight className="size-5" /></Button>
      </div>
    </>
  );
}
function toQuizChapter(page: Extract<EpisodePage, { kind: "quiz" }>): QuizChapter {
  return { id: page.id, kind: "quiz", number: 10, title: page.title, shortTitle: page.title, narrativeStep: "reto", intro: "", questions: page.questions };
}
function StoryIllustration({ battle }: { battle: boolean }) {
  return <svg viewBox="0 0 480 200" role="img" aria-label={battle ? "Barcos de madera y humo sobre el mar" : "Un barco de madera con grandes velas"} className="mb-6 w-full rounded-lg bg-parchment">
    <path d="M0 170 Q40 158 80 170 T160 170 T240 170 T320 170 T400 170 T480 170" className="fill-none stroke-sea stroke-2" />
    <g className="stroke-ink" strokeWidth="2"><path d="M118 142H365L335 171H148Z" className="fill-bronze" /><path d="M183 143V25M257 143V12M319 143V45" /><path d="M181 34Q139 64 157 94H181ZM185 34Q237 58 224 94H185ZM259 25Q307 55 288 99H259ZM255 25Q205 56 221 99H255ZM318 53Q351 71 347 108H318Z" className="fill-card" /><path d="M258 12H287L275 21H258" className="fill-carmine" /><path d="M142 151H340" className="stroke-gold" /></g>
    {battle && <g className="fill-muted opacity-70"><path d="M43 123C2 106 10 83 42 85C17 42 85 35 99 70C126 52 147 84 121 103C146 126 91 142 43 123Z" /><path d="M360 121C323 93 362 70 383 85C372 43 434 38 442 79C475 67 491 99 462 116Z" /></g>}
  </svg>;
}
