import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkPublishResponse = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkPublishResponseSchema: Schema<BulkPublishResponse> = s.object<BulkPublishResponse>(
  {
    identityPoolId: s.optional(s.string()),
    _keysMap: {
      identityPoolId: "IdentityPoolId",
    },
  },
  { additionalProperties: s.json() },
);
