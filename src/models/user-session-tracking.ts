import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether session tracking is enabled for the user pool. */
export const UserSessionTracking = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type UserSessionTracking =
  | (typeof UserSessionTracking)[keyof typeof UserSessionTracking]
  | (string & {});

export const userSessionTrackingSchema: EnumSchema<UserSessionTracking> =
  s.enumOf<UserSessionTracking>(UserSessionTracking);
