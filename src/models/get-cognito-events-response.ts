import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCognitoEventsResponse = {
  /** The Cognito Events returned from the GetCognitoEvents request */
  events?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCognitoEventsResponseSchema: Schema<GetCognitoEventsResponse> =
  s.object<GetCognitoEventsResponse>(
    {
      events: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        events: "Events",
      },
    },
    { additionalProperties: s.json() },
  );
