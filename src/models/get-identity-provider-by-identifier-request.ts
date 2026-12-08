import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIdentityProviderByIdentifierRequest = {
  /** The ID of the user pool where you want to get information about the IdP. */
  userPoolId: string;
  /**
   * The identifier that you assigned to your user pool. The identifier is an alternative name for
   * an IdP that is distinct from the IdP name. For example, an IdP with a name of MyIdP might have
   * an identifier of the email domain example.com.
   */
  idpIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityProviderByIdentifierRequestSchema: Schema<GetIdentityProviderByIdentifierRequest> =
  s.object<GetIdentityProviderByIdentifierRequest>(
    {
      userPoolId: s.string(),
      idpIdentifier: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        idpIdentifier: "IdpIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
