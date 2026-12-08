import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A time unit for the value that you set in the IdTokenValidity parameter. The default
 * IdTokenValidity time unit is hours. IdTokenValidity duration can range from five minutes to one
 * day.
 */
export const IdToken = {
  Seconds: "seconds",
  Minutes: "minutes",
  Hours: "hours",
  Days: "days",
} as const;
export type IdToken = (typeof IdToken)[keyof typeof IdToken] | (string & {});

export const idTokenSchema: EnumSchema<IdToken> = s.enumOf<IdToken>(IdToken);
