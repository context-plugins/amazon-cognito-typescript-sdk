import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkPublishStatusSchema, type BulkPublishStatus } from "./bulk-publish-status.js";

export type GetBulkPublishDetailsResponse = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityPoolId?: string;
  /** The date/time at which the last bulk publish was initiated. */
  bulkPublishStartTime?: Date;
  /** If BulkPublishStatus is SUCCEEDED, the time the last bulk publish operation completed. */
  bulkPublishCompleteTime?: Date;
  /**
   * Status of the last bulk publish operation, valid values are: NOT_STARTED - No bulk publish has
   * been requested for this identity pool IN_PROGRESS - Data is being published to the configured
   * stream SUCCEEDED - All data for the identity pool has been published to the configured stream
   * FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.
   */
  bulkPublishStatus?: BulkPublishStatus;
  /**
   * If BulkPublishStatus is FAILED this field will contain the error message that caused the bulk
   * publish to fail.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBulkPublishDetailsResponseSchema: Schema<GetBulkPublishDetailsResponse> =
  s.object<GetBulkPublishDetailsResponse>(
    {
      identityPoolId: s.optional(s.string()),
      bulkPublishStartTime: s.optional(s.dateTime()),
      bulkPublishCompleteTime: s.optional(s.dateTime()),
      bulkPublishStatus: s.optional(s.lazy(() => bulkPublishStatusSchema)),
      failureMessage: s.optional(s.string()),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        bulkPublishStartTime: "BulkPublishStartTime",
        bulkPublishCompleteTime: "BulkPublishCompleteTime",
        bulkPublishStatus: "BulkPublishStatus",
        failureMessage: "FailureMessage",
      },
    },
    { additionalProperties: s.json() },
  );
