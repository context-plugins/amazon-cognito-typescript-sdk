import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminInitiateAuth = {
  AwsCognitoIdentityProviderServiceAdminInitiateAuth: "AWSCognitoIdentityProviderService.AdminInitiateAuth",
} as const;
export type XAmzTargetAdminInitiateAuth =
  | (typeof XAmzTargetAdminInitiateAuth)[keyof typeof XAmzTargetAdminInitiateAuth]
  | (string & {});

export const xAmzTargetAdminInitiateAuthSchema: EnumSchema<XAmzTargetAdminInitiateAuth> =
  s.enumOf<XAmzTargetAdminInitiateAuth>(XAmzTargetAdminInitiateAuth);
