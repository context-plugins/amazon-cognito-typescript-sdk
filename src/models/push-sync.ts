import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PushSync = {
  /** List of SNS platform application ARNs that could be used by clients. */
  applicationArns?: string[];
  /** A role configured to allow Cognito to call SNS on behalf of the developer. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pushSyncSchema: Schema<PushSync> = s.object<PushSync>(
  {
    applicationArns: s.optional(s.array(s.string())),
    roleArn: s.optional(s.string()),
    _keysMap: {
      applicationArns: "ApplicationArns",
      roleArn: "RoleArn",
    },
  },
  { additionalProperties: s.json() },
);
