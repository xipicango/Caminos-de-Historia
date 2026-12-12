import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CHARACTERS } from "@/data/history";
import { HERO_OBJECTS, isHeroObjectUnlocked, type HeroObject } from "@/data/heroObjects";
import { cn } from "@/lib/utils";

export function HeroObjectArt({ kind, silhouette = false, className }: { kind: HeroObject["kind"]; silhouette?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={cn("h-full w-full", silhouette && "hero-object-silhouette", className)}>
      {kind === "apodo" && <g strokeWidth="2.5" className="stroke-ink">
        <path d="M48 14H72L68 40H52Z" className="fill-bronze" />
        <path d="M44 40H76V50H44Z" className="fill-carmine" />
        <path d="M74 43H86" className="stroke-carmine" strokeWidth="5" />
        <path d="M54 50H66L63 98H57Z" className="fill-bronze" />
        <path d="M50 98H70L72 106H48Z" className="fill-ink" />
        <circle cx="60" cy="45" r="2.5" className="fill-gold" />
      </g>}
      {kind === "espada" && <g strokeWidth="2.5" className="stroke-ink">
        <path d="M24 92L84 20L90 26L30 98Z" className="fill-card" />
        <path d="M96 92L36 20L30 26L90 98Z" className="fill-card" />
        <path d="M20 84L38 102M100 84L82 102" className="stroke-gold" strokeWidth="6" />
        <path d="M14 58H106L100 72H20Z" className="fill-carmine" />
        <text x="60" y="68" textAnchor="middle" fontSize="9" fontWeight="700" className="fill-card stroke-none">TIZONA · COLADA</text>
      </g>}
      {kind === "cruz" && <g strokeWidth="2.5" className="stroke-ink">
        <path d="M52 10H68V40H96V56H68V108H52V56H24V40H52Z" className="fill-bronze" />
        <circle cx="60" cy="48" r="7" className="fill-gold" />
        <circle cx="60" cy="18" r="3" className="fill-gold" /><circle cx="60" cy="98" r="3" className="fill-gold" />
        <circle cx="32" cy="48" r="3" className="fill-gold" /><circle cx="88" cy="48" r="3" className="fill-gold" />
      </g>}
      {kind === "barco" && <g strokeWidth="2.5" className="stroke-ink">
        <path d="M8 100Q24 94 40 100T72 100T112 100" className="fill-none stroke-sea" />
        <path d="M18 76H102L90 94H30Z" className="fill-bronze" />
        <path d="M44 76V18M68 76V10M88 76V32" />
        <path d="M44 24Q26 40 32 62H44ZM68 16Q92 34 84 66H68ZM68 16Q48 36 54 66H68ZM88 36Q100 50 98 68H88Z" className="fill-card" />
        <path d="M68 10H84L78 16H68" className="fill-carmine" />
      </g>}
    </svg>
  );
}

export function HeroObjectBadge({ status }: { status: HeroObject["status"] }) {
  return <span className={cn("inline-block rounded-full border px-3 py-0.5 text-xs font-black uppercase tracking-wide",
    status === "documentado" ? "border-sea bg-sea text-sea-foreground" : "border-gold bg-gold text-gold-foreground")}>
    {status === "documentado" ? "Documentado" : "Leyenda"}
  </span>;
}

function HeroObjectText({ object }: { object: HeroObject }) {
  return <div className="space-y-3 font-display text-xl leading-[1.7] text-ink">
    <p>{object.text}</p>
    {object.extra && <p>{object.extra}</p>}
  </div>;
}

function unlockLabel(object: HeroObject) {
  if (!object.unlockedByEpisodeId) return "Próximamente";
  const character = CHARACTERS[object.characterId];
  const episode = character.episodes.find(item => item.id === object.unlockedByEpisodeId);
  return `Se consigue en: Episodio ${episode?.number ?? ""} de ${character.name}`;
}

export function HeroObjectCoverCard({ object, unlocked }: { object: HeroObject; unlocked: boolean }) {
  const episode = CHARACTERS[object.characterId].episodes.find(item => item.id === object.unlockedByEpisodeId);
  return (
    <section className="campaign-page border border-border bg-card p-4 text-ink shadow-map" aria-label="El objeto del héroe">
      <p className="text-xs font-bold uppercase tracking-wide text-ink">El objeto del héroe</p>
      <div className="mt-3 flex items-center gap-4">
        <div className="size-24 shrink-0 rounded-xl border border-border bg-parchment p-2"><HeroObjectArt kind={object.kind} silhouette={!unlocked} /></div>
        <div className="min-w-0 space-y-2">
          <h2 className="font-display text-2xl font-black text-ink">{unlocked ? object.name : "Objeto por descubrir"}</h2>
          {unlocked ? <HeroObjectBadge status={object.status} /> : <p className="text-sm font-bold">Termina el Episodio {episode?.number ?? 1}</p>}
        </div>
      </div>
      {unlocked && <div className="mt-4"><HeroObjectText object={object} /></div>}
    </section>
  );
}

export function HeroObjectAlbum({ completedEpisodeIds }: { completedEpisodeIds: string[] }) {
  const [open, setOpen] = useState<HeroObject | null>(null);
  return (
    <section id="coleccion" className="rounded-2xl border border-border bg-parchment p-5 text-ink shadow-map">
      <h2 className="font-display text-3xl font-black text-ink">Mi colección de objetos</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink">Documentado: lo sabemos por fuentes históricas. Leyenda: es una tradición que se cuenta, pero no está claro que fuera real.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {HERO_OBJECTS.map(object => {
          const unlocked = isHeroObjectUnlocked(object, completedEpisodeIds);
          return unlocked ? (
            <button key={object.id} type="button" onClick={() => setOpen(object)} className="flex flex-col items-center gap-2 rounded-xl border-2 border-gold bg-card p-3 text-center text-ink shadow-map transition hover:bg-parchment">
              <div className="aspect-square w-full max-w-32"><HeroObjectArt kind={object.kind} /></div>
              <span className="font-display text-lg font-black leading-tight">{object.name}</span>
              <HeroObjectBadge status={object.status} />
            </button>
          ) : (
            <div key={object.id} className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-card p-3 text-center text-ink">
              <div className="relative aspect-square w-full max-w-32">
                <HeroObjectArt kind={object.kind} silhouette />
                <span className="absolute inset-0 flex items-center justify-center font-display text-5xl font-black text-gold">?</span>
              </div>
              <span className="text-sm font-bold">{unlockLabel(object)}</span>
            </div>
          );
        })}
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card p-3 text-center font-display text-lg font-black text-ink">Más objetos pronto</div>
      </div>
      <Dialog open={Boolean(open)} onOpenChange={value => !value && setOpen(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card text-ink">
          {open && <>
            <DialogHeader>
              <div className="mx-auto size-32"><HeroObjectArt kind={open.kind} /></div>
              <DialogTitle className="font-display text-2xl text-ink">{open.name}</DialogTitle>
              <DialogDescription asChild><div><HeroObjectBadge status={open.status} /></div></DialogDescription>
            </DialogHeader>
            <HeroObjectText object={open} />
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function HeroObjectRewardDialog({ object, onClose, onOpenCollection }: { object: HeroObject | null; onClose: () => void; onOpenCollection: () => void }) {
  return (
    <Dialog open={Boolean(object)} onOpenChange={value => !value && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-gold bg-card text-ink">
        {object && <>
          <DialogHeader>
            <p className="text-center text-sm font-black uppercase tracking-[0.2em] text-ink">Tesoro encontrado</p>
            <DialogTitle className="text-center font-display text-3xl text-ink">¡Has conseguido un objeto!</DialogTitle>
            <div className="mx-auto size-36 seal-breathe"><HeroObjectArt kind={object.kind} /></div>
            <p className="text-center font-display text-2xl font-black">{object.name}</p>
            <DialogDescription asChild><div className="text-center"><HeroObjectBadge status={object.status} /></div></DialogDescription>
          </DialogHeader>
          <HeroObjectText object={object} />
          <DialogFooter className="gap-2">
            <Button variant="parchment" size="story" onClick={onClose}>Volver a los episodios</Button>
            <Button variant="treasure" size="story" onClick={onOpenCollection}>Ver mi colección</Button>
          </DialogFooter>
        </>}
      </DialogContent>
    </Dialog>
  );
}
