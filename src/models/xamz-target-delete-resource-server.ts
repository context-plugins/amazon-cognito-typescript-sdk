import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourceServer = {
  AwsCognitoIdentityProviderServiceDeleteResourceServer:
    "AWSCognitoIdentityProviderService.DeleteResourceServer",
} as const;
export type XAmzTargetDeleteResourceServer =
  | (typeof XAmzTargetDeleteResourceServer)[keyof typeof XAmzTargetDeleteResourceServer]
  | (string & {});

export const xAmzTargetDeleteResourceServerSchema: EnumSchema<XAmzTargetDeleteResourceServer> =
  s.enumOf<XAmzTargetDeleteResourceServer>(XAmzTargetDeleteResourceServer);
