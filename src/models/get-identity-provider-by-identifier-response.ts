import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderTypeSchema, type IdentityProviderType } from "./identity-provider-type.js";

export type GetIdentityProviderByIdentifierResponse = {
  identityProvider: IdentityProviderType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityProviderByIdentifierResponseSchema: Schema<GetIdentityProviderByIdentifierResponse> =
  s.object<GetIdentityProviderByIdentifierResponse>(
    {
      identityProvider: identityProviderTypeSchema,
      _keysMap: {
        identityProvider: "IdentityProvider",
      },
    },
    { additionalProperties: s.json() },
  );
