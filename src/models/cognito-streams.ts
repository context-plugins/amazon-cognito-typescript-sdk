import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamingStatusSchema, type StreamingStatus } from "./streaming-status.js";

export type CognitoStreams = {
  /**
   * The name of the Cognito stream to receive updates. This stream must be in the developers
   * account and in the same region as the identity pool.
   */
  streamName?: string;
  /**
   * The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must
   * grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.
   */
  roleArn?: string;
  /**
   * Status of the Cognito streams. Valid values are: ENABLED - Streaming of updates to identity
   * pool is enabled. DISABLED - Streaming of updates to identity pool is disabled. Bulk publish
   * will also fail if StreamingStatus is DISABLED.
   */
  streamingStatus?: StreamingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoStreamsSchema: Schema<CognitoStreams> = s.object<CognitoStreams>(
  {
    streamName: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    streamingStatus: s.optional(s.lazy(() => streamingStatusSchema)),
    _keysMap: {
      streamName: "StreamName",
      roleArn: "RoleArn",
      streamingStatus: "StreamingStatus",
    },
  },
  { additionalProperties: s.json() },
);
