import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserPoolClientSecrets = {
  AwsCognitoIdentityProviderServiceListUserPoolClientSecrets:
    "AWSCognitoIdentityProviderService.ListUserPoolClientSecrets",
} as const;
export type XAmzTargetListUserPoolClientSecrets =
  | (typeof XAmzTargetListUserPoolClientSecrets)[keyof typeof XAmzTargetListUserPoolClientSecrets]
  | (string & {});

export const xAmzTargetListUserPoolClientSecretsSchema: EnumSchema<XAmzTargetListUserPoolClientSecrets> =
  s.enumOf<XAmzTargetListUserPoolClientSecrets>(XAmzTargetListUserPoolClientSecrets);
