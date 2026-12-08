import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminUpdateAuthEventFeedback = {
  AwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback:
    "AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback",
} as const;
export type XAmzTargetAdminUpdateAuthEventFeedback =
  | (typeof XAmzTargetAdminUpdateAuthEventFeedback)[keyof typeof XAmzTargetAdminUpdateAuthEventFeedback]
  | (string & {});

export const xAmzTargetAdminUpdateAuthEventFeedbackSchema: EnumSchema<XAmzTargetAdminUpdateAuthEventFeedback> =
  s.enumOf<XAmzTargetAdminUpdateAuthEventFeedback>(XAmzTargetAdminUpdateAuthEventFeedback);
