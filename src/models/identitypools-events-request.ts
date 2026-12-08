import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitypoolsEventsRequest = {
  /** The events to configure */
  events: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitypoolsEventsRequestSchema: Schema<IdentitypoolsEventsRequest> =
  s.object<IdentitypoolsEventsRequest>(
    {
      events: s.record(s.string(), s.string()),
      _keysMap: {
        events: "Events",
      },
    },
    { additionalProperties: s.json() },
  );
