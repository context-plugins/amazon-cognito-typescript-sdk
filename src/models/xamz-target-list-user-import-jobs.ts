import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserImportJobs = {
  AwsCognitoIdentityProviderServiceListUserImportJobs: "AWSCognitoIdentityProviderService.ListUserImportJobs",
} as const;
export type XAmzTargetListUserImportJobs =
  | (typeof XAmzTargetListUserImportJobs)[keyof typeof XAmzTargetListUserImportJobs]
  | (string & {});

export const xAmzTargetListUserImportJobsSchema: EnumSchema<XAmzTargetListUserImportJobs> =
  s.enumOf<XAmzTargetListUserImportJobs>(XAmzTargetListUserImportJobs);
