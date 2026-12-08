import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The configuration of verification emails to contain a clickable link or a verification code. For
 * link, your template body must contain link text in the format {##Click here##}. "Click here" in
 * the example is a customizable string. For code, your template body must contain a code
 * placeholder in the format {####}.
 */
export const DefaultEmailOption = {
  ConfirmWithLink: "CONFIRM_WITH_LINK",
  ConfirmWithCode: "CONFIRM_WITH_CODE",
} as const;
export type DefaultEmailOption = (typeof DefaultEmailOption)[keyof typeof DefaultEmailOption] | (string & {});

export const defaultEmailOptionSchema: EnumSchema<DefaultEmailOption> =
  s.enumOf<DefaultEmailOption>(DefaultEmailOption);
