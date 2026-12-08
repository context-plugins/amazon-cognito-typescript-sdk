import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take for the attempted account takeover action for the associated risk level. Valid
 * values are as follows: BLOCK: Block the request. MFA_IF_CONFIGURED: Present an MFA challenge if
 * possible. MFA is possible if the user pool has active MFA methods that the user can set up. For
 * example, if the user pool only supports SMS message MFA but the user doesn't have a phone number
 * attribute, MFA setup isn't possible. If MFA setup isn't possible, allow the request.
 * MFA_REQUIRED: Present an MFA challenge if possible. Block the request if a user hasn't set up
 * MFA. To sign in with required MFA,
 */
export const EventAction = {
  Block: "BLOCK",
  MfaIfConfigured: "MFA_IF_CONFIGURED",
  MfaRequired: "MFA_REQUIRED",
  NoAction: "NO_ACTION",
} as const;
export type EventAction = (typeof EventAction)[keyof typeof EventAction] | (string & {});

export const eventActionSchema: EnumSchema<EventAction> = s.enumOf<EventAction>(EventAction);
