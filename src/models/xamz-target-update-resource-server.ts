import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateResourceServer = {
  AwsCognitoIdentityProviderServiceUpdateResourceServer:
    "AWSCognitoIdentityProviderService.UpdateResourceServer",
} as const;
export type XAmzTargetUpdateResourceServer =
  | (typeof XAmzTargetUpdateResourceServer)[keyof typeof XAmzTargetUpdateResourceServer]
  | (string & {});

export const xAmzTargetUpdateResourceServerSchema: EnumSchema<XAmzTargetUpdateResourceServer> =
  s.enumOf<XAmzTargetUpdateResourceServer>(XAmzTargetUpdateResourceServer);
