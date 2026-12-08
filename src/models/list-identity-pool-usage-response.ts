import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityPoolUsageSchema, type IdentityPoolUsage } from "./identity-pool-usage.js";

export type ListIdentityPoolUsageResponse = {
  /** Usage information for the identity pools. */
  identityPoolUsages?: IdentityPoolUsage[];
  /** The maximum number of results to be returned. */
  maxResults?: number;
  /** Total number of identities for the identity pool. */
  count?: number;
  /** A pagination token for obtaining the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityPoolUsageResponseSchema: Schema<ListIdentityPoolUsageResponse> =
  s.object<ListIdentityPoolUsageResponse>(
    {
      identityPoolUsages: s.optional(s.array(s.lazy(() => identityPoolUsageSchema))),
      maxResults: s.optional(s.int()),
      count: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityPoolUsages: "IdentityPoolUsages",
        maxResults: "MaxResults",
        count: "Count",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
