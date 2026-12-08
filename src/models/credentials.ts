import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Credentials = {
  /** The Access Key portion of the credentials. */
  accessKeyId?: string;
  /** The Secret Access Key portion of the credentials */
  secretKey?: string;
  /** The Session Token portion of the credentials */
  sessionToken?: string;
  /** The date at which these credentials will expire. */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsSchema: Schema<Credentials> = s.object<Credentials>(
  {
    accessKeyId: s.optional(s.string()),
    secretKey: s.optional(s.string()),
    sessionToken: s.optional(s.string()),
    expiration: s.optional(s.dateTime()),
    _keysMap: {
      accessKeyId: "AccessKeyId",
      secretKey: "SecretKey",
      sessionToken: "SessionToken",
      expiration: "Expiration",
    },
  },
  { additionalProperties: s.json() },
);
