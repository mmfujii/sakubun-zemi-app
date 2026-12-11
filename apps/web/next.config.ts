import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@sakubun-zemi/schemas", "@sakubun-zemi/api"],
  async rewrites() {
    return [
      // 暗算1分チャレンジ（ログイン不要・無料）。実体は public/anzan/index.html
      { source: "/anzan", destination: "/anzan/index.html" },
    ];
  },
};

export default nextConfig;
