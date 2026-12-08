import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerUserIdentifierTypeSchema,
  type ProviderUserIdentifierType,
} from "./provider-user-identifier-type.js";

export type AdminLinkProviderForUserRequest = {
  /** The ID of the user pool where you want to link a federated identity. */
  userPoolId: string;
  destinationUser: ProviderUserIdentifierType;
  sourceUser: ProviderUserIdentifierType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminLinkProviderForUserRequestSchema: Schema<AdminLinkProviderForUserRequest> =
  s.object<AdminLinkProviderForUserRequest>(
    {
      userPoolId: s.string(),
      destinationUser: providerUserIdentifierTypeSchema,
      sourceUser: providerUserIdentifierTypeSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        destinationUser: "DestinationUser",
        sourceUser: "SourceUser",
      },
    },
    { additionalProperties: s.json() },
  );
