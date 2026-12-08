import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingTypeSchema, type RoutingType } from "./routing-type.js";

export type UpdateUserPoolDomainResponse = {
  /**
   * A version number that indicates the state of managed login for your domain. Version 1 is hosted
   * UI (classic). Version 2 is the newer managed login with the branding editor. For more
   * information, see Managed login.
   */
  managedLoginVersion?: number;
  /**
   * The fully-qualified domain name (FQDN) of the Amazon CloudFront distribution that hosts your
   * managed login or classic hosted UI pages. You domain-name authority must have an alias record
   * that points requests for your custom domain to this FQDN. Amazon Cognito returns this value if
   * you set a custom domain with CustomDomainConfig. If you set an Amazon Cognito prefix domain,
   * this operation returns a blank response.
   */
  cloudFrontDomain?: string;
  routing?: RoutingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserPoolDomainResponseSchema: Schema<UpdateUserPoolDomainResponse> =
  s.object<UpdateUserPoolDomainResponse>(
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
