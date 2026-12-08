import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A time unit for the value that you set in the AccessTokenValidity parameter. The default
 * AccessTokenValidity time unit is hours. AccessTokenValidity duration can range from five minutes
 * to one day.
 */
export const AccessToken = {
  Seconds: "seconds",
  Minutes: "minutes",
  Hours: "hours",
  Days: "days",
} as const;
export type AccessToken = (typeof AccessToken)[keyof typeof AccessToken] | (string & {});

export const accessTokenSchema: EnumSchema<AccessToken> = s.enumOf<AccessToken>(AccessToken);
