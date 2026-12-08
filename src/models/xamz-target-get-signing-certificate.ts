import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSigningCertificate = {
  AwsCognitoIdentityProviderServiceGetSigningCertificate:
    "AWSCognitoIdentityProviderService.GetSigningCertificate",
} as const;
export type XAmzTargetGetSigningCertificate =
  | (typeof XAmzTargetGetSigningCertificate)[keyof typeof XAmzTargetGetSigningCertificate]
  | (string & {});

export const xAmzTargetGetSigningCertificateSchema: EnumSchema<XAmzTargetGetSigningCertificate> =
  s.enumOf<XAmzTargetGetSigningCertificate>(XAmzTargetGetSigningCertificate);
