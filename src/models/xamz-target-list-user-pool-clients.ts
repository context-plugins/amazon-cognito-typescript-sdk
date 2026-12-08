import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserPoolClients = {
  AwsCognitoIdentityProviderServiceListUserPoolClients:
    "AWSCognitoIdentityProviderService.ListUserPoolClients",
} as const;
export type XAmzTargetListUserPoolClients =
  | (typeof XAmzTargetListUserPoolClients)[keyof typeof XAmzTargetListUserPoolClients]
  | (string & {});

export const xAmzTargetListUserPoolClientsSchema: EnumSchema<XAmzTargetListUserPoolClients> =
  s.enumOf<XAmzTargetListUserPoolClients>(XAmzTargetListUserPoolClients);
