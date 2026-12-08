import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the session. Valid values are TOKEN and SSO. */
export const SessionType = {
  Token: "TOKEN",
  Sso: "SSO",
} as const;
export type SessionType = (typeof SessionType)[keyof typeof SessionType] | (string & {});

export const sessionTypeSchema: EnumSchema<SessionType> = s.enumOf<SessionType>(SessionType);
