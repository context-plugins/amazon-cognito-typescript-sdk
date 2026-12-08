import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTokenSchema, type AccessToken } from "./access-token.js";
import { idTokenSchema, type IdToken } from "./id-token.js";
import { refreshTokenSchema, type RefreshToken } from "./refresh-token.js";

export type TokenValidityUnitsType = {
  /**
   * A time unit for the value that you set in the AccessTokenValidity parameter. The default
   * AccessTokenValidity time unit is hours. AccessTokenValidity duration can range from five
   * minutes to one day.
   */
  accessToken?: AccessToken;
  /**
   * A time unit for the value that you set in the IdTokenValidity parameter. The default
   * IdTokenValidity time unit is hours. IdTokenValidity duration can range from five minutes to one
   * day.
   */
  idToken?: IdToken;
  /**
   * A time unit for the value that you set in the RefreshTokenValidity parameter. The default
   * RefreshTokenValidity time unit is days. RefreshTokenValidity duration can range from 60 minutes
   * to 10 years.
   */
  refreshToken?: RefreshToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenValidityUnitsTypeSchema: Schema<TokenValidityUnitsType> = s.object<TokenValidityUnitsType>(
  {
    accessToken: s.optional(s.lazy(() => accessTokenSchema)),
    idToken: s.optional(s.lazy(() => idTokenSchema)),
    refreshToken: s.optional(s.lazy(() => refreshTokenSchema)),
    _keysMap: {
      accessToken: "AccessToken",
      idToken: "IdToken",
      refreshToken: "RefreshToken",
    },
  },
  { additionalProperties: s.json() },
);
