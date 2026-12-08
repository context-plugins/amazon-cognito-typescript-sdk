import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionDescriptionTypeSchema, type SessionDescriptionType } from "./session-description-type.js";

export type AdminListUserSessionsResponse = {
  /**
   * A list of the user's active sessions. Each element describes one token session or SSO session.
   */
  sessions?: SessionDescriptionType[];
  /** The pagination token to use in a subsequent request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminListUserSessionsResponseSchema: Schema<AdminListUserSessionsResponse> =
  s.object<AdminListUserSessionsResponse>(
    {
      sessions: s.optional(s.array(s.lazy(() => sessionDescriptionTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        sessions: "Sessions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
