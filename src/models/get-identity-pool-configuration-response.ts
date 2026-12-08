import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cognitoStreamsSchema, type CognitoStreams } from "./cognito-streams.js";
import { pushSyncSchema, type PushSync } from "./push-sync.js";

export type GetIdentityPoolConfigurationResponse = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito.
   */
  identityPoolId?: string;
  pushSync?: PushSync;
  cognitoStreams?: CognitoStreams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityPoolConfigurationResponseSchema: Schema<GetIdentityPoolConfigurationResponse> =
  s.object<GetIdentityPoolConfigurationResponse>(
    {
      identityPoolId: s.optional(s.string()),
      pushSync: s.optional(s.lazy(() => pushSyncSchema)),
      cognitoStreams: s.optional(s.lazy(() => cognitoStreamsSchema)),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        pushSync: "PushSync",
        cognitoStreams: "CognitoStreams",
      },
    },
    { additionalProperties: s.json() },
  );
