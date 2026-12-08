import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A time unit for the value that you set in the RefreshTokenValidity parameter. The default
 * RefreshTokenValidity time unit is days. RefreshTokenValidity duration can range from 60 minutes
 * to 10 years.
 */
export const RefreshToken = {
  Seconds: "seconds",
  Minutes: "minutes",
  Hours: "hours",
  Days: "days",
} as const;
export type RefreshToken = (typeof RefreshToken)[keyof typeof RefreshToken] | (string & {});

export const refreshTokenSchema: EnumSchema<RefreshToken> = s.enumOf<RefreshToken>(RefreshToken);
