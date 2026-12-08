import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUserImportJob = {
  AwsCognitoIdentityProviderServiceCreateUserImportJob:
    "AWSCognitoIdentityProviderService.CreateUserImportJob",
} as const;
export type XAmzTargetCreateUserImportJob =
  | (typeof XAmzTargetCreateUserImportJob)[keyof typeof XAmzTargetCreateUserImportJob]
  | (string & {});

export const xAmzTargetCreateUserImportJobSchema: EnumSchema<XAmzTargetCreateUserImportJob> =
  s.enumOf<XAmzTargetCreateUserImportJob>(XAmzTargetCreateUserImportJob);
