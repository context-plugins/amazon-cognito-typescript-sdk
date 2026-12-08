import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserPoolClientDescription = {
  /** The app client ID. */
  clientId?: string;
  /** The ID of the user pool that's associated with the app client. */
  userPoolId?: string;
  /** The app client name. */
  clientName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolClientDescriptionSchema: Schema<UserPoolClientDescription> =
  s.object<UserPoolClientDescription>(
    {
      clientId: s.optional(s.string()),
      userPoolId: s.optional(s.string()),
      clientName: s.optional(s.string()),
      _keysMap: {
        clientId: "ClientId",
        userPoolId: "UserPoolId",
        clientName: "ClientName",
      },
    },
    { additionalProperties: s.json() },
  );
