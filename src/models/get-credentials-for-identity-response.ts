import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetCredentialsForIdentityResponse = {
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  credentials?: Credentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCredentialsForIdentityResponseSchema: Schema<GetCredentialsForIdentityResponse> =
  s.object<GetCredentialsForIdentityResponse>(
    {
      identityId: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      _keysMap: {
        identityId: "IdentityId",
        credentials: "Credentials",
      },
    },
    { additionalProperties: s.json() },
  );
