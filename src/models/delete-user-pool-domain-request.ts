import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPoolDomainRequest = {
  /**
   * The domain that you want to delete. For custom domains, this is the fully-qualified domain name
   * like auth.example.com. For Amazon Cognito prefix domains, this is the prefix alone, like
   * myprefix.
   */
  domain: string;
  /** The ID of the user pool where you want to delete the domain. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolDomainRequestSchema: Schema<DeleteUserPoolDomainRequest> =
  s.object<DeleteUserPoolDomainRequest>(
    {
      domain: s.string(),
      userPoolId: s.string(),
      _keysMap: {
        domain: "Domain",
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
