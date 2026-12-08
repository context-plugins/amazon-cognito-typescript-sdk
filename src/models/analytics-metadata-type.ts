import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsMetadataType = {
  /**
   * The endpoint ID. Information that you want to pass to Amazon Pinpoint about where to send
   * notifications.
   */
  analyticsEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsMetadataTypeSchema: Schema<AnalyticsMetadataType> = s.object<AnalyticsMetadataType>(
  {
    analyticsEndpointId: s.optional(s.string()),
    _keysMap: {
      analyticsEndpointId: "AnalyticsEndpointId",
    },
  },
  { additionalProperties: s.json() },
);
