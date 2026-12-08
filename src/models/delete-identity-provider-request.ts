import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIdentityProviderRequest = {
  /** The ID of the user pool where you want to delete the identity provider. */
  userPoolId: string;
  /** The name of the IdP that you want to delete. */
  providerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIdentityProviderRequestSchema: Schema<DeleteIdentityProviderRequest> =
  s.object<DeleteIdentityProviderRequest>(
    {
      userPoolId: s.string(),
      providerName: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        providerName: "ProviderName",
      },
    },
    { additionalProperties: s.json() },
  );
