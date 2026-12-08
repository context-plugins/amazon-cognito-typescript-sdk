import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIdentitiesInput = {
  /** A list of 1-60 identities that you want to delete. */
  identityIdsToDelete: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIdentitiesInputSchema: Schema<DeleteIdentitiesInput> = s.object<DeleteIdentitiesInput>(
  {
    identityIdsToDelete: s.array(s.string()),
    _keysMap: {
      identityIdsToDelete: "IdentityIdsToDelete",
    },
  },
  { additionalProperties: s.json() },
);
