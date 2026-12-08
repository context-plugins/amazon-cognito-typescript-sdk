import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventActionSchema, type EventAction } from "./event-action.js";

export type AccountTakeoverActionType = {
  /**
   * Determines whether Amazon Cognito sends a user a notification message when your user pools
   * assesses a user's session at the associated risk level.
   */
  notify: boolean;
  /**
   * The action to take for the attempted account takeover action for the associated risk level.
   * Valid values are as follows: BLOCK: Block the request. MFA_IF_CONFIGURED: Present an MFA
   * challenge if possible. MFA is possible if the user pool has active MFA methods that the user
   * can set up. For example, if the user pool only supports SMS message MFA but the user doesn't
   * have a phone number attribute, MFA setup isn't possible. If MFA setup isn't possible, allow the
   * request. MFA_REQUIRED: Present an MFA challenge if possible. Block the request if a user hasn't
   * set up MFA. To sign in with required MFA,
   */
  eventAction: EventAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountTakeoverActionTypeSchema: Schema<AccountTakeoverActionType> =
  s.object<AccountTakeoverActionType>(
    {
      notify: s.boolean(),
      eventAction: eventActionSchema,
      _keysMap: {
        notify: "Notify",
        eventAction: "EventAction",
      },
    },
    { additionalProperties: s.json() },
  );
