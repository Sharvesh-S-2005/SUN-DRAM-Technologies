import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Solutions page became the FLINT page; old links keep working.
  async redirects() {
    return [{ source: "/solutions", destination: "/flint", permanent: true }];
  },
};

export default nextConfig;
