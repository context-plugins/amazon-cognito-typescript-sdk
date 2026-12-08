import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIdentityProviderRequest = {
  /** The ID of the user pool that has the IdP that you want to describe.. */
  userPoolId: string;
  /** The name of the IdP that you want to describe. */
  providerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityProviderRequestSchema: Schema<DescribeIdentityProviderRequest> =
  s.object<DescribeIdentityProviderRequest>(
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
