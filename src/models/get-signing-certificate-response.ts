import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSigningCertificateResponse = {
  /** The x.509 certificate that signs SAML 2.0 authentication requests for your user pool. */
  certificate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSigningCertificateResponseSchema: Schema<GetSigningCertificateResponse> =
  s.object<GetSigningCertificateResponse>(
    {
      certificate: s.optional(s.string()),
      _keysMap: {
        certificate: "Certificate",
      },
    },
    { additionalProperties: s.json() },
  );
