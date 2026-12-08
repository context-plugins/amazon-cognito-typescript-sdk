import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedOAuthFlow = {
  Code: "code",
  Implicit: "implicit",
  ClientCredentials: "client_credentials",
} as const;
export type AllowedOAuthFlow = (typeof AllowedOAuthFlow)[keyof typeof AllowedOAuthFlow] | (string & {});

export const allowedOAuthFlowSchema: EnumSchema<AllowedOAuthFlow> =
  s.enumOf<AllowedOAuthFlow>(AllowedOAuthFlow);
