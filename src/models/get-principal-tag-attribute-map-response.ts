import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPrincipalTagAttributeMapResponse = {
  /**
   * You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.
   */
  identityPoolId?: string;
  /** You can use this operation to get the provider name. */
  identityProviderName?: string;
  /** You can use this operation to list */
  useDefaults?: boolean;
  /**
   * You can use this operation to add principal tags. The PrincipalTagsoperation enables you to
   * reference user attributes in your IAM permissions policy.
   */
  principalTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrincipalTagAttributeMapResponseSchema: Schema<GetPrincipalTagAttributeMapResponse> =
  s.object<GetPrincipalTagAttributeMapResponse>(
    {
      identityPoolId: s.optional(s.string()),
      identityProviderName: s.optional(s.string()),
      useDefaults: s.optional(s.boolean()),
      principalTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        identityProviderName: "IdentityProviderName",
        useDefaults: "UseDefaults",
        principalTags: "PrincipalTags",
      },
    },
    { additionalProperties: s.json() },
  );
