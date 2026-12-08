import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAuthEventFeedback = {
  AwsCognitoIdentityProviderServiceUpdateAuthEventFeedback:
    "AWSCognitoIdentityProviderService.UpdateAuthEventFeedback",
} as const;
export type XAmzTargetUpdateAuthEventFeedback =
  | (typeof XAmzTargetUpdateAuthEventFeedback)[keyof typeof XAmzTargetUpdateAuthEventFeedback]
  | (string & {});

export const xAmzTargetUpdateAuthEventFeedbackSchema: EnumSchema<XAmzTargetUpdateAuthEventFeedback> =
  s.enumOf<XAmzTargetUpdateAuthEventFeedback>(XAmzTargetUpdateAuthEventFeedback);
