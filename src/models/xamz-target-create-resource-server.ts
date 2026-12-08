import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateResourceServer = {
  AwsCognitoIdentityProviderServiceCreateResourceServer:
    "AWSCognitoIdentityProviderService.CreateResourceServer",
} as const;
export type XAmzTargetCreateResourceServer =
  | (typeof XAmzTargetCreateResourceServer)[keyof typeof XAmzTargetCreateResourceServer]
  | (string & {});

export const xAmzTargetCreateResourceServerSchema: EnumSchema<XAmzTargetCreateResourceServer> =
  s.enumOf<XAmzTargetCreateResourceServer>(XAmzTargetCreateResourceServer);
