import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityPoolUsageSchema, type IdentityPoolUsage } from "./identity-pool-usage.js";

export type DescribeIdentityPoolUsageResponse = {
  identityPoolUsage?: IdentityPoolUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityPoolUsageResponseSchema: Schema<DescribeIdentityPoolUsageResponse> =
  s.object<DescribeIdentityPoolUsageResponse>(
    {
      identityPoolUsage: s.optional(s.lazy(() => identityPoolUsageSchema)),
      _keysMap: {
        identityPoolUsage: "IdentityPoolUsage",
      },
    },
    { additionalProperties: s.json() },
  );
