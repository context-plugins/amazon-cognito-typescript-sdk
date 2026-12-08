import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUserPoolMfaConfigRequest = {
  /** The ID of the user pool where you want to query WebAuthn and MFA configuration. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserPoolMfaConfigRequestSchema: Schema<GetUserPoolMfaConfigRequest> =
  s.object<GetUserPoolMfaConfigRequest>(
    {
      userPoolId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
