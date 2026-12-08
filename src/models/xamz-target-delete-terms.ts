import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTerms = {
  AwsCognitoIdentityProviderServiceDeleteTerms: "AWSCognitoIdentityProviderService.DeleteTerms",
} as const;
export type XAmzTargetDeleteTerms =
  | (typeof XAmzTargetDeleteTerms)[keyof typeof XAmzTargetDeleteTerms]
  | (string & {});

export const xAmzTargetDeleteTermsSchema: EnumSchema<XAmzTargetDeleteTerms> =
  s.enumOf<XAmzTargetDeleteTerms>(XAmzTargetDeleteTerms);
