import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerUserIdentifierTypeSchema,
  type ProviderUserIdentifierType,
} from "./provider-user-identifier-type.js";

export type AdminDisableProviderForUserRequest = {
  /** The ID of the user pool where you want to delete the user's linked identities. */
  userPoolId: string;
  user: ProviderUserIdentifierType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminDisableProviderForUserRequestSchema: Schema<AdminDisableProviderForUserRequest> =
  s.object<AdminDisableProviderForUserRequest>(
    {
      userPoolId: s.string(),
      user: providerUserIdentifierTypeSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        user: "User",
      },
    },
    { additionalProperties: s.json() },
  );
