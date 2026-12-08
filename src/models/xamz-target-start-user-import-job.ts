import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartUserImportJob = {
  AwsCognitoIdentityProviderServiceStartUserImportJob: "AWSCognitoIdentityProviderService.StartUserImportJob",
} as const;
export type XAmzTargetStartUserImportJob =
  | (typeof XAmzTargetStartUserImportJob)[keyof typeof XAmzTargetStartUserImportJob]
  | (string & {});

export const xAmzTargetStartUserImportJobSchema: EnumSchema<XAmzTargetStartUserImportJob> =
  s.enumOf<XAmzTargetStartUserImportJob>(XAmzTargetStartUserImportJob);
