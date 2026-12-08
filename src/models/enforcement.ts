import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This parameter is reserved for future use and currently accepts only one value. */
export const Enforcement = {
  None: "NONE",
} as const;
export type Enforcement = (typeof Enforcement)[keyof typeof Enforcement] | (string & {});

export const enforcementSchema: EnumSchema<Enforcement> = s.enumOf<Enforcement>(Enforcement);
