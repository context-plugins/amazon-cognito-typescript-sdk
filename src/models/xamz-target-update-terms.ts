import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTerms = {
  AwsCognitoIdentityProviderServiceUpdateTerms: "AWSCognitoIdentityProviderService.UpdateTerms",
} as const;
export type XAmzTargetUpdateTerms =
  | (typeof XAmzTargetUpdateTerms)[keyof typeof XAmzTargetUpdateTerms]
  | (string & {});

export const xAmzTargetUpdateTermsSchema: EnumSchema<XAmzTargetUpdateTerms> =
  s.enumOf<XAmzTargetUpdateTerms>(XAmzTargetUpdateTerms);
