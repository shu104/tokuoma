import { CHARACTERS, type CharacterId } from "./characters";

export const HAND_SIZE = 5;
export const PICK_SIZE = 3;

export type Hand = CharacterId[];
/** 添字0〜2が1〜3番手。未選択はnull */
export type Picks = (CharacterId | null)[];

export const EMPTY_PICKS: Picks = Array(PICK_SIZE).fill(null);

export function randomCharacter(): CharacterId {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
}

/** 2人分の手札を引く。10体すべて重複なし */
export function drawHands(): [Hand, Hand] {
  const deck = [...CHARACTERS];
  const total = HAND_SIZE * 2;
  for (let i = 0; i < total; i++) {
    const j = i + Math.floor(Math.random() * (deck.length - i));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return [deck.slice(0, HAND_SIZE), deck.slice(HAND_SIZE, total)];
}

/** 選択済みなら外し、未選択なら空いている一番若い番手に入れる */
export function togglePick(picks: Picks, id: CharacterId): Picks {
  const target = picks.includes(id) ? picks.indexOf(id) : picks.indexOf(null);
  if (target === -1) return picks;
  return picks.map((p, i) => (i === target ? (p === id ? null : id) : p));
}
