import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTerms = {
  AwsCognitoIdentityProviderServiceListTerms: "AWSCognitoIdentityProviderService.ListTerms",
} as const;
export type XAmzTargetListTerms =
  | (typeof XAmzTargetListTerms)[keyof typeof XAmzTargetListTerms]
  | (string & {});

export const xAmzTargetListTermsSchema: EnumSchema<XAmzTargetListTerms> =
  s.enumOf<XAmzTargetListTerms>(XAmzTargetListTerms);
