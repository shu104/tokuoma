"use client";

import { useEffect, useRef, useState } from "react";
import { drawHands, type Hand, type Picks } from "@/lib/game";
import DrawScreen from "./DrawScreen";
import ResultScreen from "./ResultScreen";
import SelectScreen from "./SelectScreen";
import StartScreen from "./StartScreen";

type Phase =
  | { name: "start" }
  | { name: "draw"; hands: [Hand, Hand] }
  | { name: "select1"; hands: [Hand, Hand] }
  | { name: "select2"; hands: [Hand, Hand]; picks1: Picks }
  | { name: "result"; picks: [Picks, Picks] };

// 「戻る」で相手の選択が見えないよう、画面はURLではなくstateで切り替える
export default function Game() {
  const [phase, setPhase] = useState<Phase>({ name: "start" });
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (phase.name === "start") return;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [phase.name]);

  const draw = () => setPhase({ name: "draw", hands: drawHands() });

  return (
    <main ref={mainRef} tabIndex={-1}>
      {phase.name === "start" && <StartScreen onStart={draw} />}
      {phase.name === "draw" && (
        <DrawScreen
          hands={phase.hands}
          onNext={() => setPhase({ name: "select1", hands: phase.hands })}
        />
      )}
      {phase.name === "select1" && (
        <SelectScreen
          key="p1"
          player={1}
          hand={phase.hands[0]}
          opponentHand={phase.hands[1]}
          onConfirm={(picks1) => setPhase({ name: "select2", hands: phase.hands, picks1 })}
        />
      )}
      {phase.name === "select2" && (
        <SelectScreen
          key="p2"
          player={2}
          hand={phase.hands[1]}
          opponentHand={phase.hands[0]}
          onConfirm={(picks2) => setPhase({ name: "result", picks: [phase.picks1, picks2] })}
        />
      )}
      {phase.name === "result" && <ResultScreen picks={phase.picks} onRedraw={draw} />}
    </main>
  );
}
