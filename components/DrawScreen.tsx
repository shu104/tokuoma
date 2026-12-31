"use client";

import { useEffect, useState } from "react";
import type { CharacterId } from "@/lib/characters";
import { HAND_SIZE, randomCharacter, type Hand } from "@/lib/game";
import Fighter from "./Fighter";

const TICK_MS = 80;
const FIRST_STOP_TICK = 8;
const TICKS_BETWEEN_STOPS = 3;
const LAST_TICK = FIRST_STOP_TICK + TICKS_BETWEEN_STOPS * (HAND_SIZE - 1);

const stopTick = (slot: number) => FIRST_STOP_TICK + TICKS_BETWEEN_STOPS * slot;

export default function DrawScreen({
  hands,
  onNext,
}: {
  hands: [Hand, Hand];
  onNext: () => void;
}) {
  const [tick, setTick] = useState(0);
  const [reel, setReel] = useState<[Hand, Hand]>(hands);
  const done = tick >= LAST_TICK;

  useEffect(() => {
    if (done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTick(LAST_TICK);
      return;
    }
    const timer = setTimeout(() => {
      const spin = (hand: Hand): CharacterId[] => hand.map(randomCharacter);
      setReel([spin(hands[0]), spin(hands[1])]);
      setTick(tick + 1);
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [tick, done, hands]);

  return (
    <div className="screen draw">
      <h1 className="sr-only">抽選結果</h1>
      {hands.map((hand, p) => (
        <section key={p} className={`side p${p + 1}`}>
          <h2 className="tag">プレイヤー{p + 1}</h2>
          <ul className="hand">
            {hand.map((id, i) => {
              const stopped = tick >= stopTick(i);
              return (
                <li key={i} className={tick === 0 ? "waiting" : stopped ? "stopped" : "spinning"}>
                  <Fighter
                    id={stopped ? id : reel[p][i]}
                    alt={stopped ? `プレイヤー${p + 1}の${i + 1}体目` : ""}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <div className="actions">
        <button className="button" onClick={onNext} disabled={!done}>
          {done ? "プレイヤー1の選択へ" : "抽選中"}
        </button>
      </div>
    </div>
  );
}
