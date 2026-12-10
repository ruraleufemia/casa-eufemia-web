import legacyColors from "./postcss-legacy-colors.cjs";

export default {
  plugins: [
    (await import("tailwindcss")).default(),
    (await import("autoprefixer")).default(),
    legacyColors(),
  ],
};
