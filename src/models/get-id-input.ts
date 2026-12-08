import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIdInput = {
  /** A standard Amazon Web Services account ID (9+ digits). */
  accountId?: string;
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /**
   * A set of optional name-value pairs that map provider names to provider tokens. The available
   * provider names for Logins are as follows: Facebook: graph.facebook.com Amazon Cognito user
   * pool: cognito-idp..amazonaws.com/, for example,
   * cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789. Google: accounts.google.com Amazon:
   * www.amazon.com Twitter: api.twitter.com Digits: www.digits.com
   */
  logins?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdInputSchema: Schema<GetIdInput> = s.object<GetIdInput>(
  {
    accountId: s.optional(s.string()),
    identityPoolId: s.string(),
    logins: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      accountId: "AccountId",
      identityPoolId: "IdentityPoolId",
      logins: "Logins",
    },
  },
  { additionalProperties: s.json() },
);
