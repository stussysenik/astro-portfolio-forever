import { defineConfig, presetUno, presetTypography } from "unocss";

const tachyonsScale = [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256];
const fSize: Record<string, string> = {
  "1": "3rem", "2": "2.25rem", "3": "1.5rem",
  "4": "1.25rem", "5": "1rem", "6": ".875rem",
};

export default defineConfig({
  presets: [presetUno(), presetTypography()],
  rules: [
    [/^f([1-6])$/, ([, d]) => ({ "font-size": fSize[d], "line-height": "1.2" })],
    [/^pa([0-9]|1[0-2])$/, ([, d]) => ({ padding: `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^ph([0-9]|1[0-2])$/, ([, d]) => ({ "padding-left": `${tachyonsScale[Number(d)] / 16}rem`, "padding-right": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^pv([0-9]|1[0-2])$/, ([, d]) => ({ "padding-top": `${tachyonsScale[Number(d)] / 16}rem`, "padding-bottom": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^ma([0-9]|1[0-2])$/, ([, d]) => ({ margin: `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^mt([0-9]|1[0-2])$/, ([, d]) => ({ "margin-top": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^mb([0-9]|1[0-2])$/, ([, d]) => ({ "margin-bottom": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^mr([0-9]|1[0-2])$/, ([, d]) => ({ "margin-right": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^ml([0-9]|1[0-2])$/, ([, d]) => ({ "margin-left": `${tachyonsScale[Number(d)] / 16}rem` })],
    [/^w-(\d{1,3})$/, ([, d]) => ({ width: `${d}%` })],
  ],
  shortcuts: {
    "measure": "max-w-30rem",
    "measure-narrow": "max-w-20rem",
    "measure-wide": "max-w-40rem",
  },
});
