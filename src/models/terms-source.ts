import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This parameter is reserved for future use and currently accepts only one value. */
export const TermsSource = {
  Link: "LINK",
} as const;
export type TermsSource = (typeof TermsSource)[keyof typeof TermsSource] | (string & {});

export const termsSourceSchema: EnumSchema<TermsSource> = s.enumOf<TermsSource>(TermsSource);
