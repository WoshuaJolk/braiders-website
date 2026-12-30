import type { NextConfig } from "next";
import { braiders } from "./app/content";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/debrawilliams", destination: "/dw000", permanent: true },
      { source: "/ingridpeart2", destination: "/ip001", permanent: true },
      { source: "/jasminedavila", destination: "/jd003", permanent: true },
      { source: "/ourbraiders", destination: "/braiders", permanent: true },
      { source: "/our-experts", destination: "/experts", permanent: true },
      { source: "/ourteam", destination: "/team", permanent: true },
      { source: "/resource/:topic", destination: "/resources/:topic", permanent: true },
      { source: "/forbraiders/tutorial", destination: "/tutorial", permanent: true },
      { source: "/forbraiders/garifunabbxvideo", destination: "/resources/garifuna-community-psa", permanent: true },
      // Framer IDs had an extra zero: ip0001 is now ip001.
      ...braiders.flatMap(({ id }) => [id, id.slice(0, 2) + "0" + id.slice(2)].map((old) => ({
        source: `/forbraiders/${old}`, destination: `/${id}`, permanent: true,
      }))),
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
