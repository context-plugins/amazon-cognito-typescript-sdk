import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverTypeSchema, type FailoverType } from "./failover-type.js";

export type RoutingType = {
  failover?: FailoverType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingTypeSchema: Schema<RoutingType> = s.object<RoutingType>(
  {
    failover: s.optional(s.lazy(() => failoverTypeSchema)),
    _keysMap: {
      failover: "Failover",
    },
  },
  { additionalProperties: s.json() },
);
