import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  devIndicators: false,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
};
export default config;
