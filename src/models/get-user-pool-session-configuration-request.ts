import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUserPoolSessionConfigurationRequest = {
  /** The ID of the user pool where you want to retrieve the session configuration. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserPoolSessionConfigurationRequestSchema: Schema<GetUserPoolSessionConfigurationRequest> =
  s.object<GetUserPoolSessionConfigurationRequest>(
    {
      userPoolId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
