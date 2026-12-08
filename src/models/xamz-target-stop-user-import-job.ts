import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopUserImportJob = {
  AwsCognitoIdentityProviderServiceStopUserImportJob: "AWSCognitoIdentityProviderService.StopUserImportJob",
} as const;
export type XAmzTargetStopUserImportJob =
  | (typeof XAmzTargetStopUserImportJob)[keyof typeof XAmzTargetStopUserImportJob]
  | (string & {});

export const xAmzTargetStopUserImportJobSchema: EnumSchema<XAmzTargetStopUserImportJob> =
  s.enumOf<XAmzTargetStopUserImportJob>(XAmzTargetStopUserImportJob);
