import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The security policy for the custom domain. Defines the minimum TLS version and cipher suites that
 * Amazon CloudFront supports when communicating with clients. For specific guidance, see Supported
 * protocols and ciphers between viewers and CloudFront. Valid values are as follows: TLS_V1_3_2025
 * (strictest): A post-quantum-ready policy requiring TLS 1.3. It provides the strongest security
 * posture and is ideal for workloads where all clients and browsers are updated to the latest
 * versions. Supported protocols and ciphers for TLSv1.3_2025. TLS_V1_2_2021 (recommended): A
 * post-quantum-ready policy whic
 */
export const SecurityPolicy = {
  TlsV1: "TLS_V1",
  TlsV122021: "TLS_V1_2_2021",
  TlsV132025: "TLS_V1_3_2025",
} as const;
export type SecurityPolicy = (typeof SecurityPolicy)[keyof typeof SecurityPolicy] | (string & {});

export const securityPolicySchema: EnumSchema<SecurityPolicy> = s.enumOf<SecurityPolicy>(SecurityPolicy);
