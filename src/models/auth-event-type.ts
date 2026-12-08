import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { challengeResponseTypeSchema, type ChallengeResponseType } from "./challenge-response-type.js";
import { eventContextDataTypeSchema, type EventContextDataType } from "./event-context-data-type.js";
import { eventFeedbackTypeSchema, type EventFeedbackType } from "./event-feedback-type.js";
import { eventResponseSchema, type EventResponse } from "./event-response.js";
import { eventRiskTypeSchema, type EventRiskType } from "./event-risk-type.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type AuthEventType = {
  /** The event ID. */
  eventId?: string;
  /** The type of authentication event. */
  eventType?: EventType;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** The event response. */
  eventResponse?: EventResponse;
  eventRisk?: EventRiskType;
  /**
   * A list of the challenges that the user was requested to answer, for example Password, and the
   * result, for example Success.
   */
  challengeResponses?: ChallengeResponseType[];
  eventContextData?: EventContextDataType;
  eventFeedback?: EventFeedbackType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authEventTypeSchema: Schema<AuthEventType> = s.object<AuthEventType>(
  {
    eventId: s.optional(s.string()),
    eventType: s.optional(s.lazy(() => eventTypeSchema)),
    creationDate: s.optional(s.dateTime()),
    eventResponse: s.optional(s.lazy(() => eventResponseSchema)),
    eventRisk: s.optional(s.lazy(() => eventRiskTypeSchema)),
    challengeResponses: s.optional(s.array(s.lazy(() => challengeResponseTypeSchema))),
    eventContextData: s.optional(s.lazy(() => eventContextDataTypeSchema)),
    eventFeedback: s.optional(s.lazy(() => eventFeedbackTypeSchema)),
    _keysMap: {
      eventId: "EventId",
      eventType: "EventType",
      creationDate: "CreationDate",
      eventResponse: "EventResponse",
      eventRisk: "EventRisk",
      challengeResponses: "ChallengeResponses",
      eventContextData: "EventContextData",
      eventFeedback: "EventFeedback",
    },
  },
  { additionalProperties: s.json() },
);
