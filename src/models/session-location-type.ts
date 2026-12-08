import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionLocationType = {
  /**
   * The city of the most recent activity on the session, derived from the IP address. This value
   * can be null if geo-IP resolution fails. The maximum length is 256 characters.
   */
  city?: string;
  /**
   * The country of the most recent activity on the session, derived from the IP address and
   * returned in English (for example, United States). This is a country name as returned by the
   * geo-IP database, not an ISO country code, and can be unknown if geo-IP resolution fails.
   */
  country?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionLocationTypeSchema: Schema<SessionLocationType> = s.object<SessionLocationType>(
  {
    city: s.optional(s.string()),
    country: s.optional(s.string()),
    _keysMap: {
      city: "City",
      country: "Country",
    },
  },
  { additionalProperties: s.json() },
);
