import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event response. */
export const EventResponse = {
  Pass: "Pass",
  Fail: "Fail",
  InProgress: "InProgress",
} as const;
export type EventResponse = (typeof EventResponse)[keyof typeof EventResponse] | (string & {});

export const eventResponseSchema: EnumSchema<EventResponse> = s.enumOf<EventResponse>(EventResponse);
