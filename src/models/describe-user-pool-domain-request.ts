import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeUserPoolDomainRequest = {
  /**
   * The domain that you want to describe. For custom domains, this is the fully-qualified domain
   * name, such as auth.example.com. For Amazon Cognito prefix domains, this is the prefix alone,
   * such as auth.
   */
  domain: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolDomainRequestSchema: Schema<DescribeUserPoolDomainRequest> =
  s.object<DescribeUserPoolDomainRequest>(
    {
      domain: s.string(),
      _keysMap: {
        domain: "Domain",
      },
    },
    { additionalProperties: s.json() },
  );
