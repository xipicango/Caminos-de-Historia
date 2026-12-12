import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import {
  Anchor,
  Castle,
  ChevronLeft,
  ChevronRight,
  Flag,
  MapPin,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shield,
  ShipWheel,
  Swords,
  X,
} from "lucide-react";
import { TransformComponent, TransformWrapper, useControls } from "react-zoom-pan-pinch";

import { Button } from "@/components/ui/button";
import type {
  BattleMovement,
  BattlePhase,
  BattlePosition,
  BattleSide,
  BattleUnitState,
  HistoricalBattleData,
} from "@/data/battles";
import { cn } from "@/lib/utils";

interface HistoricalBattleMapProps {
  battle: HistoricalBattleData;
}

type SelectedMapItem =
  | { kind: "position"; id: string }
  | { kind: "unit"; id: string }
  | { kind: "movement"; id: string }
  | { kind: "event"; id: string };

const PHASE_DURATION = 7800;

export function HistoricalBattleMap({ battle }: HistoricalBattleMapProps) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [previousPhase, setPreviousPhase] = useState<BattlePhase | null>(null);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<SelectedMapItem | null>(null);
  const phase = battle.phases[phaseIndex] ?? battle.phases[0];

  const selectPhase = (index: number) => {
    if (!phase) return;
    const nextIndex = Math.max(0, Math.min(index, battle.phases.length - 1));
    if (nextIndex !== phaseIndex) setPreviousPhase(phase);
    setPhaseIndex(nextIndex);
    setSelected(null);
  };

  useEffect(() => {
    if (!playing || !phase) return;
    if (phaseIndex >= battle.phases.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => selectPhase(phaseIndex + 1), PHASE_DURATION);
    return () => window.clearTimeout(timer);
  }, [battle.phases.length, phase, phaseIndex, playing]);

  if (!phase) return null;

  const restart = () => {
    setPreviousPhase(null);
    setPhaseIndex(0);
    setSelected(null);
    setPlaying(false);
  };

  return (
    <section className={cn("historical-battle overflow-hidden border border-gold/50 bg-navy text-navy-foreground shadow-map", playing ? "battle-is-playing" : "battle-is-paused")} aria-label={battle.title}>
      <header className="battle-command-bar relative z-20 flex items-center justify-between gap-3 border-b border-gold/30 px-3 py-2 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="hidden size-9 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-navy text-gold shadow-seal sm:flex">
            <Anchor className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.58rem] font-black uppercase tracking-[0.18em] text-gold sm:text-[0.65rem]">Atlas táctico · 1741</p>
            <h2 className="truncate font-display text-lg font-black uppercase sm:text-2xl">Cartagena de Indias</h2>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.58rem] font-bold uppercase tracking-wide text-gold">Fase {phase.number} de {battle.phases.length}</p>
          <p className="max-w-32 truncate text-[0.62rem] text-navy-foreground/65 sm:max-w-none sm:text-xs">{phase.date}</p>
        </div>
      </header>

      <div className="relative">
        <TransformWrapper initialScale={1} minScale={1} maxScale={3.5} centerOnInit wheel={{ step: 0.12 }} doubleClick={{ mode: "zoomIn" }} panning={{ velocityDisabled: false }}>
          <BattleViewport battle={battle} phase={phase} previousPhase={previousPhase} selected={selected} onSelect={setSelected} />
        </TransformWrapper>
        <BattlePhaseInfo battle={battle} phase={phase} selected={selected} onClear={() => setSelected(null)} />
        <BattlePlaybackControls
          playing={playing}
          atStart={phaseIndex === 0}
          atEnd={phaseIndex === battle.phases.length - 1}
          onToggle={() => {
            if (phaseIndex === battle.phases.length - 1 && !playing) {
              setPreviousPhase(null);
              setPhaseIndex(0);
            }
            setPlaying((current) => !current);
          }}
          onRestart={restart}
          onPrevious={() => selectPhase(phaseIndex - 1)}
          onNext={() => selectPhase(phaseIndex + 1)}
        />
      </div>

      <BattleTimeline phases={battle.phases} activeIndex={phaseIndex} onSelect={(index) => { selectPhase(index); setPlaying(false); }} />

      <div className="grid border-t border-gold/25 bg-navy/95 md:grid-cols-[1fr_auto]">
        <MapLegend />
        <details className="border-t border-gold/20 px-4 py-2 text-xs text-navy-foreground/70 md:border-l md:border-t-0">
          <summary className="cursor-pointer font-bold uppercase tracking-wide text-gold">Rigor histórico y fuentes</summary>
          <p className="mt-2 max-w-xl leading-relaxed">{battle.representationNotice}</p>
          <ul className="mt-2 space-y-1">
            {battle.sources.map((source) => (
              <li key={source.url}><a className="underline decoration-gold/50 underline-offset-2 hover:text-gold" href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
            ))}
          </ul>
          {battle.pendingData?.length ? (
            <>
              <p className="mt-3 font-bold uppercase tracking-wide text-gold">Pendiente de documentar</p>
              <ul className="mt-1 list-disc space-y-1 pl-4">{battle.pendingData.map((item) => <li key={item}>{item}</li>)}</ul>
            </>
          ) : null}
        </details>
      </div>
    </section>
  );
}

function BattleViewport({ battle, phase, previousPhase, selected, onSelect }: { battle: HistoricalBattleData; phase: BattlePhase; previousPhase: BattlePhase | null; selected: SelectedMapItem | null; onSelect: (item: SelectedMapItem) => void }) {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="battle-viewport relative h-[68svh] min-h-[31rem] max-h-[48rem] overflow-hidden bg-sea sm:h-[70svh] sm:min-h-[39rem]">
      <div className="absolute right-2 top-2 z-20 flex flex-col gap-1.5 sm:right-3 sm:top-3 sm:gap-2">
        <MapControl label="Acercar" onClick={() => zoomIn()}><Plus className="size-4" /></MapControl>
        <MapControl label="Alejar" onClick={() => zoomOut()}><Minus className="size-4" /></MapControl>
        <MapControl label="Centrar mapa" onClick={() => resetTransform()}><Maximize2 className="size-4" /></MapControl>
      </div>
      <div className="pointer-events-none absolute bottom-16 right-2 z-20 border border-gold/25 bg-navy/78 px-2 py-1 text-[0.55rem] font-bold uppercase tracking-wide text-navy-foreground/75 backdrop-blur sm:bottom-3 sm:left-3 sm:right-auto sm:text-[0.62rem]">
        Pellizca o arrastra
      </div>
      <TransformComponent wrapperClass="!h-full !w-full" contentClass="!h-full !w-full">
        <svg viewBox="0 0 100 84" role="img" aria-label={`${battle.title}, ${phase.title}`} className="battle-chart h-full w-full min-w-[43rem] touch-none select-none sm:min-w-full">
          <defs>
            <pattern id="naval-grid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" className="fill-none stroke-navy/10 stroke-[0.16]" /></pattern>
            <pattern id="sea-lines" width="12" height="7" patternUnits="userSpaceOnUse"><path d="M0 4C3 2.5 6 5.5 9 4S12 3 13 3.5" className="fill-none stroke-navy/12 stroke-[0.18]" /></pattern>
            <pattern id="land-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0V3" className="stroke-bronze/15 stroke-[0.18]" /></pattern>
            <filter id="map-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity=".28" /></filter>
            <filter id="coast-glow"><feDropShadow dx="0" dy="0" stdDeviation=".7" floodColor="var(--gold)" floodOpacity=".4" /></filter>
            <marker id="battle-arrow-british" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" className="fill-carmine" /></marker>
            <marker id="battle-arrow-spanish" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" className="fill-gold" /></marker>
          </defs>
          <rect width="100" height="84" className="fill-sea" />
          <rect width="100" height="84" fill="url(#sea-lines)" />
          <rect width="100" height="84" fill="url(#naval-grid)" />

          {/* Costa y bahías simplificadas: contexto cartográfico, no coordenadas militares exactas. */}
          <path d="M0 0H100V15C88 14 82 17 76 23C68 31 64 37 58 39C49 43 44 49 40 58C35 69 26 76 0 78Z" className="fill-parchment stroke-gold/65 stroke-[0.55]" filter="url(#coast-glow)" />
          <path d="M35 84C39 73 43 64 52 59C58 56 63 57 68 52C75 45 77 38 82 32C86 27 92 25 100 25V84Z" className="fill-aged stroke-gold/65 stroke-[0.55]" filter="url(#coast-glow)" />
          <path d="M0 0H100V15C88 14 82 17 76 23C68 31 64 37 58 39C49 43 44 49 40 58C35 69 26 76 0 78Z M35 84C39 73 43 64 52 59C58 56 63 57 68 52C75 45 77 38 82 32C86 27 92 25 100 25V84Z" fill="url(#land-hatch)" />
          <path d="M30 70C39 64 46 60 54 57C62 54 68 49 73 42C67 45 60 47 53 48C44 51 36 58 30 70Z" className="fill-sea/90 stroke-navy/45 stroke-[0.42]" />
          <path d="M71 43C77 39 82 38 88 40L91 48C84 50 78 49 72 47Z" className="fill-parchment stroke-ink/45 stroke-[0.42]" />
          <path d="M72 29C76 25 81 23 86 24C83 28 81 32 80 37C77 34 74 32 72 29Z" className="fill-aged stroke-ink/40 stroke-[0.4]" />
          <g className="pointer-events-none fill-none stroke-bronze/25 stroke-[0.22]">
            <path d="M5 10C20 7 34 9 47 14" /><path d="M6 13C20 10 34 12 45 17" />
            <path d="M42 76C48 69 54 66 62 63" /><path d="M45 79C51 72 57 69 65 66" />
            <path d="M77 18C84 17 90 18 97 21" /><path d="M79 21C85 20 91 21 97 24" />
          </g>
          <g className="pointer-events-none opacity-60 font-display italic"><text x="6" y="39" className="fill-navy text-[3.2px]">Mar Caribe</text><text x="45" y="69" className="fill-navy text-[2.7px]">Bahía de Cartagena</text><text x="33" y="78" className="fill-navy text-[2px]">Canal de Boca Chica</text></g>
          <g transform="translate(84 42)" className="pointer-events-none fill-none stroke-carmine/55 stroke-[0.38]"><path d="M-5-3H4L6 0L4 4H-5Z" /><path d="M-3-3V4M0-3V4M3-3V4" /></g>

          {battle.territories?.map((territory) => (
            <path key={territory.id} d={territory.path} aria-label={territory.label} className={cn("fill-none stroke-[0.5]", territory.side === "british" ? "stroke-carmine" : "stroke-gold", !territory.documented && "[stroke-dasharray:1_0.8]")} />
          ))}
          {battle.positions.map((position) => <PositionMarker key={position.id} position={position} active={selected?.kind === "position" && selected.id === position.id} onSelect={() => onSelect({ kind: "position", id: position.id })} />)}
          <g key={`movements-${phase.id}`}>
            {phase.movements.map((movement, index) => <MovementArrow key={movement.id} movement={movement} index={index} active={selected?.kind === "movement" && selected.id === movement.id} onSelect={() => onSelect({ kind: "movement", id: movement.id })} />)}
          </g>
          <g key={`units-${phase.id}`}>
            {phase.units.map((unit, index) => <TroopMarker key={unit.id} unit={unit} previousUnit={previousPhase?.units.find((item) => item.id === unit.id)} index={index} active={selected?.kind === "unit" && selected.id === unit.id} onSelect={() => onSelect({ kind: "unit", id: unit.id })} />)}
          </g>
          {phase.events.map((event) => {
            const position = battle.positions.find((item) => item.id === event.positionId);
            if (!position) return null;
            return <g key={`${phase.id}-${event.id}`} role="button" tabIndex={0} aria-label={event.label} className="cursor-pointer" onClick={() => onSelect({ kind: "event", id: event.id })}><circle cx={position.x} cy={position.y} r="6" className={cn("fill-transparent stroke-gold stroke-[0.55] battle-event-pulse", selected?.kind === "event" && selected.id === event.id && "stroke-[1]")} /></g>;
          })}
          <g transform="translate(91 70)" className="pointer-events-none opacity-80"><circle r="7" className="fill-parchment/85 stroke-navy stroke-[0.35]" /><circle r="5.3" className="fill-none stroke-bronze/45 stroke-[0.2]" /><path d="M0-6L1.4-1.4L0 0L-1.4-1.4Z" className="fill-carmine" /><path d="M0 6L1.4 1.4L0 0L-1.4 1.4Z" className="fill-navy" /><path d="M-6 0L-1.4-1.4L0 0L-1.4 1.4Z M6 0L1.4-1.4L0 0L1.4 1.4Z" className="fill-gold" /><text x="0" y="-7.5" textAnchor="middle" className="fill-navy text-[2px] font-black">N</text></g>
        </svg>
      </TransformComponent>
    </div>
  );
}

export function TroopMarker({ unit, previousUnit, index, active, onSelect }: { unit: BattleUnitState; previousUnit?: BattleUnitState | undefined; index: number; active: boolean; onSelect: () => void }) {
  const Icon = unit.kind === "fleet" ? ShipWheel : unit.kind === "infantry" ? Swords : Shield;
  const origin = previousUnit ?? unit;
  const style = {
    "--unit-from-x": `${origin.x}px`,
    "--unit-from-y": `${origin.y}px`,
    "--unit-to-x": `${unit.x}px`,
    "--unit-to-y": `${unit.y}px`,
    "--unit-delay": `${650 + index * 520}ms`,
  } as CSSProperties;
  return <g style={style} role="button" tabIndex={0} aria-label={unit.label} className={cn("battle-unit cursor-pointer outline-none", unit.kind === "fleet" ? "battle-unit-naval" : "battle-unit-land")} onClick={onSelect} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelect(); }}>
    <circle r="6.5" className="fill-transparent pointer-events-all" />
    {unit.kind === "fleet" ? <path d="M-6 4C-3 2 0 6 3 4S6 4 7 4" className="pointer-events-none fill-none stroke-navy/35 stroke-[0.45]" /> : null}
    <circle r={active ? 5.3 : 4.5} className={cn("stroke-gold stroke-[0.65] transition-all", unit.side === "british" ? "fill-carmine" : "fill-navy", active && "stroke-[1.15]")} filter="url(#map-shadow)" />
    <foreignObject x="-2.4" y="-2.4" width="4.8" height="4.8"><Icon className="h-full w-full text-navy-foreground" /></foreignObject>
    <text x="0" y="7" textAnchor="middle" className="pointer-events-none fill-ink text-[2.2px] font-black">{unit.label}</text>
  </g>;
}

export function MovementArrow({ movement, index, active, onSelect }: { movement: BattleMovement; index: number; active: boolean; onSelect: () => void }) {
  const spanish = movement.side === "spanish";
  const style = { "--movement-delay": `${350 + index * 1050}ms` } as CSSProperties;
  return <g role="button" tabIndex={0} aria-label={movement.label} className="cursor-pointer outline-none" onClick={onSelect} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelect(); }}>
    <path d={movement.path} className={cn("fill-none stroke-[1.8] opacity-15", spanish ? "stroke-gold" : "stroke-carmine")} />
    <path d={movement.path} pathLength="1" markerEnd={spanish ? "url(#battle-arrow-spanish)" : "url(#battle-arrow-british)"} className={cn("battle-movement fill-none stroke-[1.15]", spanish ? "stroke-gold" : "stroke-carmine", movement.kind === "defense" && "battle-movement-defense", movement.kind === "naval-advance" && "battle-movement-naval", movement.kind === "land-advance" && "battle-movement-land", movement.kind === "withdrawal" && "battle-movement-withdrawal", active && "stroke-[1.8]")} style={style} />
  </g>;
}

function PositionMarker({ position, active, onSelect }: { position: BattlePosition; active: boolean; onSelect: () => void }) {
  const Icon = position.kind === "fort" ? Castle : position.kind === "city" ? Flag : position.kind === "channel" || position.kind === "harbor" ? Anchor : MapPin;
  return <g transform={`translate(${position.x} ${position.y})`} role="button" tabIndex={0} aria-label={position.label} className="cursor-pointer outline-none" onClick={onSelect} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelect(); }}>
    <circle r="5.5" className="fill-transparent pointer-events-all" />
    <circle r={active ? 3.7 : 3.1} className="fill-parchment stroke-navy stroke-[0.55]" filter="url(#map-shadow)" />
    <foreignObject x="-1.8" y="-1.8" width="3.6" height="3.6"><Icon className="h-full w-full text-navy" /></foreignObject>
    <text x="4.2" y="0.8" className="pointer-events-none fill-ink text-[2.15px] font-bold">{position.label}</text>
  </g>;
}

export function BattlePhaseInfo({ battle, phase, selected, onClear }: { battle: HistoricalBattleData; phase: BattlePhase; selected: SelectedMapItem | null; onClear: () => void }) {
  const detail = useMemo(() => {
    if (!selected) return null;
    if (selected.kind === "position") return battle.positions.find((item) => item.id === selected.id);
    if (selected.kind === "unit") return phase.units.find((item) => item.id === selected.id);
    if (selected.kind === "movement") return phase.movements.find((item) => item.id === selected.id);
    return phase.events.find((item) => item.id === selected.id);
  }, [battle.positions, phase, selected]);
  const defensiveMoment = !detail && phase.movements.some((movement) => movement.side === "spanish" && movement.kind === "defense");
  return <div className={cn("battle-phase-info absolute left-2 top-2 z-10 max-w-[calc(100%-4.25rem)] border border-gold/40 bg-navy/88 px-3 py-2 shadow-map backdrop-blur-sm sm:left-4 sm:top-4 sm:max-w-lg sm:px-4 sm:py-3", selected && "battle-detail-info")}>
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1">
        <p className="text-[0.58rem] font-black uppercase tracking-[0.18em] text-gold">{detail ? "Detalle del mapa" : `Fase ${phase.number} · ${phase.date}`}</p>
        <h3 className="mt-0.5 font-display text-lg font-black leading-tight sm:text-2xl">{detail?.label ?? phase.title}</h3>
      </div>
      {detail ? <button type="button" onClick={onClear} aria-label="Cerrar explicación" className="flex size-7 shrink-0 items-center justify-center text-gold hover:text-navy-foreground"><X className="size-4" /></button> : null}
    </div>
    <p className="mt-1 line-clamp-3 text-[0.68rem] leading-relaxed text-navy-foreground/82 sm:text-sm">{detail?.note ?? phase.narration}</p>
    {defensiveMoment ? <p className="mt-1.5 inline-flex items-center gap-1 text-[0.58rem] font-black uppercase tracking-wide text-gold"><Shield className="size-3" /> Decisión defensiva clave</p> : null}
    {"schematic" in (detail ?? {}) && detail && "schematic" in detail && detail.schematic ? <p className="mt-1 text-[0.56rem] font-bold uppercase tracking-wide text-gold">Recorrido esquemático</p> : null}
  </div>;
}

export function BattleTimeline({ phases, activeIndex, onSelect }: { phases: BattlePhase[]; activeIndex: number; onSelect: (index: number) => void }) {
  return <nav className="battle-timeline overflow-x-auto border-t border-gold/30 bg-navy px-2 pb-2 pt-2 sm:px-3 sm:pb-3" aria-label="Fases de la batalla"><div className="relative flex min-w-[39rem] items-start justify-between gap-1 before:absolute before:left-8 before:right-8 before:top-3.5 before:h-px before:bg-gold/35">
    {phases.map((phase, index) => <button key={phase.id} type="button" onClick={() => onSelect(index)} className={cn("relative z-10 flex min-w-24 flex-col items-center gap-1 text-center transition-colors", index === activeIndex ? "text-gold" : "text-navy-foreground/55")} aria-current={index === activeIndex ? "step" : undefined}>
      <span className={cn("flex size-7 items-center justify-center rounded-full border text-[0.68rem] font-black transition-all", index === activeIndex ? "border-gold bg-carmine text-carmine-foreground shadow-glow" : index < activeIndex ? "border-gold bg-gold text-gold-foreground" : "border-gold/30 bg-navy")}>{phase.number}</span>
      <span className="max-w-28 text-[0.58rem] font-bold uppercase leading-tight">{shortPhaseTitle(phase)}</span>
      <span className="text-[0.52rem] leading-none opacity-70">{phase.date}</span>
    </button>)}
  </div></nav>;
}

function shortPhaseTitle(phase: BattlePhase) {
  const titles: Record<string, string> = {
    llegada: "Llega la armada",
    bocachica: "Boca Chica",
    "bahia-interior": "Bahía interior",
    "san-lazaro": "San Lázaro",
    retirada: "Retirada",
  };
  return titles[phase.id] ?? phase.title;
}

export function MapLegend() {
  return <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 text-[0.66rem] sm:px-4 sm:text-xs"><span className="font-bold uppercase tracking-wide text-gold">Leyenda</span><Legend side="spanish" label="Defensa" /><Legend side="british" label="Fuerza británica" /><span className="flex items-center gap-1"><Castle className="size-3.5 text-gold" /> Posición documentada</span><span className="flex items-center gap-1"><span className="h-px w-6 bg-carmine" /> Ruta esquemática</span></div>;
}

function BattlePlaybackControls({ playing, atStart, atEnd, onToggle, onRestart, onPrevious, onNext }: { playing: boolean; atStart: boolean; atEnd: boolean; onToggle: () => void; onRestart: () => void; onPrevious: () => void; onNext: () => void }) {
  return <div className="battle-playback absolute inset-x-0 bottom-2 z-30 flex items-center justify-center gap-1.5 px-2 sm:bottom-3 sm:gap-2">
    <div className="flex items-center gap-1.5 border border-gold/40 bg-navy/90 p-1.5 shadow-map backdrop-blur-md sm:gap-2 sm:p-2">
      <Button type="button" variant="parchment" size="icon" aria-label="Reiniciar batalla" onClick={onRestart}><RotateCcw className="size-4" /></Button>
      <Button type="button" variant="parchment" size="icon" aria-label="Fase anterior" disabled={atStart} onClick={onPrevious}><ChevronLeft className="size-5" /></Button>
      <Button type="button" variant="treasure" size="story" className="min-w-28 sm:min-w-32" onClick={onToggle}>{playing ? <Pause className="size-5" /> : <Play className="size-5" />}{playing ? "Pausa" : atEnd ? "Repetir" : "Play"}</Button>
      <Button type="button" variant="parchment" size="icon" aria-label="Fase siguiente" disabled={atEnd} onClick={onNext}><ChevronRight className="size-5" /></Button>
    </div>
  </div>;
}

function MapControl({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return <Button type="button" variant="parchment" size="icon" aria-label={label} title={label} onClick={onClick} className="size-8 shadow-map sm:size-9">{children}</Button>;
}

function Legend({ side, label }: { side: BattleSide; label: string }) {
  return <span className="flex items-center gap-1.5"><span className={cn("size-2.5 rounded-full border border-gold", side === "british" ? "bg-carmine" : "bg-navy-foreground")} />{label}</span>;
}
