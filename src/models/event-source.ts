import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of events that your user pool sends for logging. To send error-level logs about user
 * notification activity, set to userNotification. To send info-level logs about threat-protection
 * user activity in user pools with the Plus feature plan, set to userAuthEvents.
 */
export const EventSource = {
  UserNotification: "userNotification",
  UserAuthEvents: "userAuthEvents",
} as const;
export type EventSource = (typeof EventSource)[keyof typeof EventSource] | (string & {});

export const eventSourceSchema: EnumSchema<EventSource> = s.enumOf<EventSource>(EventSource);
