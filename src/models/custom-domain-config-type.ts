import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityPolicySchema, type SecurityPolicy } from "./security-policy.js";

export type CustomDomainConfigType = {
  /**
   * The Amazon Resource Name (ARN) of an Certificate Manager SSL certificate. You use this
   * certificate for the subdomain of your custom domain.
   */
  certificateArn: string;
  /**
   * The security policy for the custom domain. Defines the minimum TLS version and cipher suites
   * that Amazon CloudFront supports when communicating with clients. For specific guidance, see
   * Supported protocols and ciphers between viewers and CloudFront. Valid values are as follows:
   * TLS_V1_3_2025 (strictest): A post-quantum-ready policy requiring TLS 1.3. It provides the
   * strongest security posture and is ideal for workloads where all clients and browsers are
   * updated to the latest versions. Supported protocols and ciphers for TLSv1.3_2025. TLS_V1_2_2021
   * (recommended): A post-quantum-ready policy whic
   */
  securityPolicy?: SecurityPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDomainConfigTypeSchema: Schema<CustomDomainConfigType> = s.object<CustomDomainConfigType>(
  {
    certificateArn: s.string(),
    securityPolicy: s.optional(s.lazy(() => securityPolicySchema)),
    _keysMap: {
      certificateArn: "CertificateArn",
      securityPolicy: "SecurityPolicy",
    },
  },
  { additionalProperties: s.json() },
);
