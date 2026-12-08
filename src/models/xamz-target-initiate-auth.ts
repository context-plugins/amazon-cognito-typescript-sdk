import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInitiateAuth = {
  AwsCognitoIdentityProviderServiceInitiateAuth: "AWSCognitoIdentityProviderService.InitiateAuth",
} as const;
export type XAmzTargetInitiateAuth =
  | (typeof XAmzTargetInitiateAuth)[keyof typeof XAmzTargetInitiateAuth]
  | (string & {});

export const xAmzTargetInitiateAuthSchema: EnumSchema<XAmzTargetInitiateAuth> =
  s.enumOf<XAmzTargetInitiateAuth>(XAmzTargetInitiateAuth);
