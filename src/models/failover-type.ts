import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailoverType = {
  /**
   * The secondary Amazon Web Services Region to use for failover when the primary region becomes
   * unavailable.
   */
  secondaryRegion: string;
  /**
   * The ID of the Amazon Web Services Route53 healthcheck that controls routing. If the healthcheck
   * is healthy, traffic will be routed to the primary replica, and if the healthcheck is unhealthy,
   * traffic will be routed to the secondary region.
   */
  primaryRoute53HealthCheckId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverTypeSchema: Schema<FailoverType> = s.object<FailoverType>(
  {
    secondaryRegion: s.string(),
    primaryRoute53HealthCheckId: s.string(),
    _keysMap: {
      secondaryRegion: "SecondaryRegion",
      primaryRoute53HealthCheckId: "PrimaryRoute53HealthCheckId",
    },
  },
  { additionalProperties: s.json() },
);
