import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnlinkIdentityInput = {
  /** A unique identifier in the format REGION:GUID. */
  identityId: string;
  /** A set of optional name-value pairs that map provider names to provider tokens. */
  logins: Record<string, string>;
  /** Provider names to unlink from this identity. */
  loginsToRemove: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unlinkIdentityInputSchema: Schema<UnlinkIdentityInput> = s.object<UnlinkIdentityInput>(
  {
    identityId: s.string(),
    logins: s.record(s.string(), s.string()),
    loginsToRemove: s.array(s.string()),
    _keysMap: {
      identityId: "IdentityId",
      logins: "Logins",
      loginsToRemove: "LoginsToRemove",
    },
  },
  { additionalProperties: s.json() },
);
