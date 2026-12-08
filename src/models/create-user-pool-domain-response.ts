import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingTypeSchema, type RoutingType } from "./routing-type.js";

export type CreateUserPoolDomainResponse = {
  /**
   * The version of managed login branding applied your domain. A value of 1 indicates hosted UI
   * (classic) and a version of 2 indicates managed login.
   */
  managedLoginVersion?: number;
  /**
   * The fully-qualified domain name (FQDN) of the Amazon CloudFront distribution that hosts your
   * managed login or classic hosted UI pages. Your domain-name authority must have an alias record
   * that points requests for your custom domain to this FQDN. Amazon Cognito returns this value if
   * you set a custom domain with CustomDomainConfig. If you set an Amazon Cognito prefix domain,
   * this parameter returns null.
   */
  cloudFrontDomain?: string;
  routing?: RoutingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolDomainResponseSchema: Schema<CreateUserPoolDomainResponse> =
  s.object<CreateUserPoolDomainResponse>(
    {
      managedLoginVersion: s.optional(s.int()),
      cloudFrontDomain: s.optional(s.string()),
      routing: s.optional(s.lazy(() => routingTypeSchema)),
      _keysMap: {
        managedLoginVersion: "ManagedLoginVersion",
        cloudFrontDomain: "CloudFrontDomain",
        routing: "Routing",
      },
    },
    { additionalProperties: s.json() },
  );
