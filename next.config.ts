import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // キャラ画像は軽量なWebPなので、変換せずそのまま配信する
  images: { unoptimized: true },
};

export default nextConfig;
