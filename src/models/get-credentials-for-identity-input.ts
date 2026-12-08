import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCredentialsForIdentityInput = {
  /** A unique identifier in the format REGION:GUID. */
  identityId: string;
  /**
   * A set of optional name-value pairs that map provider names to provider tokens. The name-value
   * pair will follow the syntax "provider_name": "provider_user_identifier". Logins should not be
   * specified when trying to get credentials for an unauthenticated identity. The Logins parameter
   * is required when using identities associated with external identity providers such as Facebook.
   * For examples of Logins maps, see the code examples in the External Identity Providers section
   * of the Amazon Cognito Developer Guide.
   */
  logins?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the role to be assumed when multiple roles were received in
   * the token from the identity provider. For example, a SAML-based identity provider. This
   * parameter is optional for identity providers that do not support role customization.
   */
  customRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCredentialsForIdentityInputSchema: Schema<GetCredentialsForIdentityInput> =
  s.object<GetCredentialsForIdentityInput>(
    {
      identityId: s.string(),
      logins: s.optional(s.record(s.string(), s.string())),
      customRoleArn: s.optional(s.string()),
      _keysMap: {
        identityId: "IdentityId",
        logins: "Logins",
        customRoleArn: "CustomRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
