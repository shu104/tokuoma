import Image from "next/image";
import type { CharacterId } from "@/lib/characters";

/** キャラ名は画面に出さない方針のため、altにも名前は入れない */
export default function Fighter({ id, alt = "" }: { id: CharacterId; alt?: string }) {
  return (
    <span className="fighter">
      <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/characters/${id}.webp`} alt={alt} fill loading="eager" draggable={false} />
    </span>
  );
}
