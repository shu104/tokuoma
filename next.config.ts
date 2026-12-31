import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  // キャラ画像は軽量なWebPなので、変換せずそのまま配信する
  images: { unoptimized: true },
};

export default nextConfig;
