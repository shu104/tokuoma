import { CHARACTERS } from "@/lib/characters";
import Fighter from "./Fighter";

export default function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="start">
      {/* 全キャラを並べる。以降の画面で使う画像の先読みも兼ねる */}
      <div className="roster" aria-hidden="true">
        {CHARACTERS.map((id) => (
          <Fighter key={id} id={id} />
        ))}
      </div>
      <div className="start-band">
        <h1>
          <span>特おま</span><span>(オフライン)</span>
        </h1>
        <p>5体ずつ引いて、3体と出す順番を決めよう。</p>
        <button className="button button-light" onClick={onStart}>
          抽選する
        </button>
      </div>
    </div>
  );
}
