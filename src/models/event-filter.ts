import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventFilter = {
  SignIn: "SIGN_IN",
  PasswordChange: "PASSWORD_CHANGE",
  SignUp: "SIGN_UP",
} as const;
export type EventFilter = (typeof EventFilter)[keyof typeof EventFilter] | (string & {});

export const eventFilterSchema: EnumSchema<EventFilter> = s.enumOf<EventFilter>(EventFilter);
