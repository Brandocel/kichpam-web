import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ Esto hace que Next genere la carpeta /out (como dist)
  output: "export",

  // ✅ Necesario para export estático si usas next/image
  images: {
    unoptimized: true,

    // (Opcional) conserva tus remotePatterns por si los sigues usando
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
