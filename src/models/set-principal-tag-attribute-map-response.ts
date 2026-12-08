import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetPrincipalTagAttributeMapResponse = {
  /** The ID of the Identity Pool you want to set attribute mappings for. */
  identityPoolId?: string;
  /** The provider name you want to use for attribute mappings. */
  identityProviderName?: string;
  /** You can use this operation to select default (username and clientID) attribute mappings. */
  useDefaults?: boolean;
  /**
   * You can use this operation to add principal tags. The PrincipalTagsoperation enables you to
   * reference user attributes in your IAM permissions policy.
   */
  principalTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setPrincipalTagAttributeMapResponseSchema: Schema<SetPrincipalTagAttributeMapResponse> =
  s.object<SetPrincipalTagAttributeMapResponse>(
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
