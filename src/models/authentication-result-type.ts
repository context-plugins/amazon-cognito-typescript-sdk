import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { newDeviceMetadataTypeSchema, type NewDeviceMetadataType } from "./new-device-metadata-type.js";

export type AuthenticationResultType = {
  /** Your user's access token. */
  accessToken?: string;
  /** The expiration period of the authentication result in seconds. */
  expiresIn?: number;
  /** The intended use of the token, for example Bearer. */
  tokenType?: string;
  /** Your user's refresh token. */
  refreshToken?: string;
  /** Your user's ID token. */
  idToken?: string;
  newDeviceMetadata?: NewDeviceMetadataType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationResultTypeSchema: Schema<AuthenticationResultType> =
  s.object<AuthenticationResultType>(
    {
      accessToken: s.optional(s.string()),
      expiresIn: s.optional(s.int()),
      tokenType: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      idToken: s.optional(s.string()),
      newDeviceMetadata: s.optional(s.lazy(() => newDeviceMetadataTypeSchema)),
      _keysMap: {
        accessToken: "AccessToken",
        expiresIn: "ExpiresIn",
        tokenType: "TokenType",
        refreshToken: "RefreshToken",
        idToken: "IdToken",
        newDeviceMetadata: "NewDeviceMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
