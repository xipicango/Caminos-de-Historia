import { HistoricalBattleMap } from "@/components/history/HistoricalBattleMap";
import { CARTAGENA_1741_BATTLE } from "@/data/battles";
import type { BattleMapData } from "@/data/history";

interface BattleMapProps {
  map: BattleMapData;
}

export function BattleMap({ map }: BattleMapProps) {
  if (map.id === "cartagena-1741") {
    return <HistoricalBattleMap battle={CARTAGENA_1741_BATTLE} />;
  }
  return null;
}
