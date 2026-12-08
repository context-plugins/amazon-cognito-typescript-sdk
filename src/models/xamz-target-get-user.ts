import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUser = {
  AwsCognitoIdentityProviderServiceGetUser: "AWSCognitoIdentityProviderService.GetUser",
} as const;
export type XAmzTargetGetUser = (typeof XAmzTargetGetUser)[keyof typeof XAmzTargetGetUser] | (string & {});

export const xAmzTargetGetUserSchema: EnumSchema<XAmzTargetGetUser> =
  s.enumOf<XAmzTargetGetUser>(XAmzTargetGetUser);
