import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUiCustomizationRequest = {
  /** The ID of the user pool that you want to query for branding settings. */
  userPoolId: string;
  /** The ID of the app client that you want to query for branding settings. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUiCustomizationRequestSchema: Schema<GetUiCustomizationRequest> =
  s.object<GetUiCustomizationRequest>(
    {
      userPoolId: s.string(),
      clientId: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
      },
    },
    { additionalProperties: s.json() },
  );
