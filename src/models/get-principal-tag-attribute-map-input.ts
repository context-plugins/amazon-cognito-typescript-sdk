import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPrincipalTagAttributeMapInput = {
  /**
   * You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.
   */
  identityPoolId: string;
  /** You can use this operation to get the provider name. */
  identityProviderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrincipalTagAttributeMapInputSchema: Schema<GetPrincipalTagAttributeMapInput> =
  s.object<GetPrincipalTagAttributeMapInput>(
    {
      identityPoolId: s.string(),
      identityProviderName: s.string(),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        identityProviderName: "IdentityProviderName",
      },
    },
    { additionalProperties: s.json() },
  );
