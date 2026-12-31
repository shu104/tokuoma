import type { Picks } from "@/lib/game";
import Fighter from "./Fighter";

export default function ResultScreen({
  picks,
  onRedraw,
}: {
  picks: [Picks, Picks];
  onRedraw: () => void;
}) {
  const row = (p: 0 | 1) => (
    <section className={`side p${p + 1}`}>
      <h2 className="tag">プレイヤー{p + 1}</h2>
      <ol className="lineup">
        {picks[p].map(
          (id, i) =>
            id && (
              <li key={id} style={{ animationDelay: `${0.3 + i * 0.6}s` }}>
                <Fighter id={id} alt={`プレイヤー${p + 1}の${i + 1}番手`} />
              </li>
            ),
        )}
      </ol>
    </section>
  );

  return (
    <div className="screen result">
      <h1 className="sr-only">選択結果</h1>
      {row(0)}
      <div className="orders" aria-hidden="true">
        {picks[0].map((_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
      {row(1)}
      <div className="actions">
        <button className="button" onClick={onRedraw}>
          再抽選
        </button>
      </div>
    </div>
  );
}
