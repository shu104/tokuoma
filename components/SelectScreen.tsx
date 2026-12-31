"use client";

import { useState } from "react";
import { EMPTY_PICKS, togglePick, type Hand, type Picks } from "@/lib/game";
import Fighter from "./Fighter";

export default function SelectScreen({
  player,
  hand,
  opponentHand,
  onConfirm,
}: {
  player: 1 | 2;
  hand: Hand;
  opponentHand: Hand;
  onConfirm: (picks: Picks) => void;
}) {
  const [picks, setPicks] = useState<Picks>(EMPTY_PICKS);
  const next = picks.indexOf(null);
  const complete = next === -1;
  const opponent = player === 1 ? 2 : 1;

  return (
    <div className={`screen select p${player}`}>
      <header className="select-head">
        <h1 className="tag">プレイヤー{player}</h1>
        <p aria-live="polite">
          {complete ? "順番を確認" : `${next + 1}番手を選ぶ`}
        </p>
      </header>

      <ul className="hand hand-large">
        {hand.map((id, i) => {
          const order = picks.indexOf(id);
          const picked = order !== -1;
          return (
            <li key={id}>
              <button
                className="pick"
                aria-pressed={picked}
                aria-label={`${i + 1}体目${picked ? `、${order + 1}番手に選択中` : ""}`}
                disabled={complete && !picked}
                onClick={() => setPicks(togglePick(picks, id))}
              >
                <Fighter id={id} />
                {picked && <span className="order">{order + 1}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="actions">
        <p className="hint">選んだキャラをもう一度押すと外せます。</p>
        <button className="button" disabled={!complete} onClick={() => onConfirm(picks)}>
          {complete ? "決定する" : `あと${picks.filter((p) => p === null).length}体`}
        </button>
      </div>

      <section className={`opponent p${opponent}`}>
        <h2>プレイヤー{opponent}の5体</h2>
        <ul>
          {opponentHand.map((id, i) => (
            <li key={id}>
              <Fighter id={id} alt={`プレイヤー${opponent}の${i + 1}体目`} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
