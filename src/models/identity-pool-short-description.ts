import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityPoolShortDescription = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId?: string;
  /** A string that you provide. */
  identityPoolName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityPoolShortDescriptionSchema: Schema<IdentityPoolShortDescription> =
  s.object<IdentityPoolShortDescription>(
    {
      identityPoolId: s.optional(s.string()),
      identityPoolName: s.optional(s.string()),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        identityPoolName: "IdentityPoolName",
      },
    },
    { additionalProperties: s.json() },
  );
