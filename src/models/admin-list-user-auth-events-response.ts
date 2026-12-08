import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authEventTypeSchema, type AuthEventType } from "./auth-event-type.js";

export type AdminListUserAuthEventsResponse = {
  /**
   * The response object. It includes the EventID, EventType, CreationDate, EventRisk, and
   * EventResponse.
   */
  authEvents?: AuthEventType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminListUserAuthEventsResponseSchema: Schema<AdminListUserAuthEventsResponse> =
  s.object<AdminListUserAuthEventsResponse>(
    {
      authEvents: s.optional(s.array(s.lazy(() => authEventTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        authEvents: "AuthEvents",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
