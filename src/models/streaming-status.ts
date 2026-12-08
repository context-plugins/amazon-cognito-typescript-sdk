import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the Cognito streams. Valid values are: ENABLED - Streaming of updates to identity pool
 * is enabled. DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also
 * fail if StreamingStatus is DISABLED.
 */
export const StreamingStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StreamingStatus = (typeof StreamingStatus)[keyof typeof StreamingStatus] | (string & {});

export const streamingStatusSchema: EnumSchema<StreamingStatus> = s.enumOf<StreamingStatus>(StreamingStatus);
