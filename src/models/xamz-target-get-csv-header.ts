import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCsvHeader = {
  AwsCognitoIdentityProviderServiceGetCsvHeader: "AWSCognitoIdentityProviderService.GetCSVHeader",
} as const;
export type XAmzTargetGetCsvHeader =
  | (typeof XAmzTargetGetCsvHeader)[keyof typeof XAmzTargetGetCsvHeader]
  | (string & {});

export const xAmzTargetGetCsvHeaderSchema: EnumSchema<XAmzTargetGetCsvHeader> =
  s.enumOf<XAmzTargetGetCsvHeader>(XAmzTargetGetCsvHeader);
