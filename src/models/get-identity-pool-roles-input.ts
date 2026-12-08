import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIdentityPoolRolesInput = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityPoolRolesInputSchema: Schema<GetIdentityPoolRolesInput> =
  s.object<GetIdentityPoolRolesInput>(
    {
      identityPoolId: s.string(),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
