import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featureSchema, type Feature } from "./feature.js";

export type RefreshTokenRotationType = {
  /** The state of refresh token rotation for the current app client. */
  feature: Feature;
  /**
   * When you request a token refresh with GetTokensFromRefreshToken, the original refresh token
   * that you're rotating out can remain valid for a period of time of up to 60 seconds. This allows
   * for client-side retries. When RetryGracePeriodSeconds is 0, the grace period is disabled and a
   * successful request immediately invalidates the submitted refresh token.
   */
  retryGracePeriodSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshTokenRotationTypeSchema: Schema<RefreshTokenRotationType> =
  s.object<RefreshTokenRotationType>(
    {
      feature: featureSchema,
      retryGracePeriodSeconds: s.optional(s.int()),
      _keysMap: {
        feature: "Feature",
        retryGracePeriodSeconds: "RetryGracePeriodSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
