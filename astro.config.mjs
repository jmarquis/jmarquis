// @ts-check
import { defineConfig, fontProviders } from "astro/config";

const adobeFonts = fontProviders.adobe({ id: "jcy1wax" });

// https://astro.build/config
export default defineConfig({
  site: "https://jeremymarqu.is",
  fonts: [
    {
      provider: adobeFonts,
      name: "Source Code Pro",
      cssVariable: "--font-source-code-pro",
      weights: [400, 700],
      styles: ["normal", "italic"],
      fallbacks: ["monospace"],
    },
    {
      provider: adobeFonts,
      name: "Major Mono Display",
      cssVariable: "--font-major-mono-display",
      weights: [400],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
    {
      provider: adobeFonts,
      name: "Gridlite PE Variable",
      cssVariable: "--font-gridlite",
      weights: [900],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
  ],
});
