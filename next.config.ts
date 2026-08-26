import type { NextConfig } from "next";

// Backend real (Render em produção, localhost em dev). Não é NEXT_PUBLIC porque
// o proxy roda no servidor do Next — o navegador nunca vê essa URL, só fala
// com o próprio domínio do frontend em /api/*. Isso faz o cookie de sessão ser
// first-party (evita o Safari/iOS descartar cookie cross-site via ITP).
const backendUrl = process.env.BACKEND_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
