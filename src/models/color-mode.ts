import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The display-mode target of the asset: light, dark, or browser-adaptive. For example, Amazon
 * Cognito displays a dark-mode image only when the browser or application is in dark mode, but
 * displays a browser-adaptive file in all contexts.
 */
export const ColorMode = {
  Light: "LIGHT",
  Dark: "DARK",
  Dynamic: "DYNAMIC",
} as const;
export type ColorMode = (typeof ColorMode)[keyof typeof ColorMode] | (string & {});

export const colorModeSchema: EnumSchema<ColorMode> = s.enumOf<ColorMode>(ColorMode);
