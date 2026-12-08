import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOpenIdTokenInput = {
  /** A unique identifier in the format REGION:GUID. */
  identityId: string;
  /**
   * A set of optional name-value pairs that map provider names to provider tokens. When using
   * graph.facebook.com and www.amazon.com, supply the access_token returned from the provider's
   * authflow. For accounts.google.com, an Amazon Cognito user pool provider, or any other OpenID
   * Connect provider, always include the id_token.
   */
  logins?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdTokenInputSchema: Schema<GetOpenIdTokenInput> = s.object<GetOpenIdTokenInput>(
  {
    identityId: s.string(),
    logins: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      identityId: "IdentityId",
      logins: "Logins",
    },
  },
  { additionalProperties: s.json() },
);
