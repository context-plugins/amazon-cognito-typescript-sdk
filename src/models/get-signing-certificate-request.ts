import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSigningCertificateRequest = {
  /** The ID of the user pool where you want to view the signing certificate. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSigningCertificateRequestSchema: Schema<GetSigningCertificateRequest> =
  s.object<GetSigningCertificateRequest>(
    {
      userPoolId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
