import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceServers = {
  AwsCognitoIdentityProviderServiceListResourceServers:
    "AWSCognitoIdentityProviderService.ListResourceServers",
} as const;
export type XAmzTargetListResourceServers =
  | (typeof XAmzTargetListResourceServers)[keyof typeof XAmzTargetListResourceServers]
  | (string & {});

export const xAmzTargetListResourceServersSchema: EnumSchema<XAmzTargetListResourceServers> =
  s.enumOf<XAmzTargetListResourceServers>(XAmzTargetListResourceServers);
