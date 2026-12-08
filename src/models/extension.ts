import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file type of the image file. */
export const Extension = {
  Ico: "ICO",
  Jpeg: "JPEG",
  Png: "PNG",
  Svg: "SVG",
  Webp: "WEBP",
} as const;
export type Extension = (typeof Extension)[keyof typeof Extension] | (string & {});

export const extensionSchema: EnumSchema<Extension> = s.enumOf<Extension>(Extension);
