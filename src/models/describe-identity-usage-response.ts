import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityUsageSchema, type IdentityUsage } from "./identity-usage.js";

export type DescribeIdentityUsageResponse = {
  identityUsage?: IdentityUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityUsageResponseSchema: Schema<DescribeIdentityUsageResponse> =
  s.object<DescribeIdentityUsageResponse>(
    {
      identityUsage: s.optional(s.lazy(() => identityUsageSchema)),
      _keysMap: {
        identityUsage: "IdentityUsage",
      },
    },
    { additionalProperties: s.json() },
  );
