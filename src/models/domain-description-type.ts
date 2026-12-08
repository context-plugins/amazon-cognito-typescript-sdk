import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDomainConfigTypeSchema, type CustomDomainConfigType } from "./custom-domain-config-type.js";
import { routingTypeSchema, type RoutingType } from "./routing-type.js";
import {
  statusDomainDescriptionTypeSchema,
  type StatusDomainDescriptionType,
} from "./status-domain-description-type.js";

export type DomainDescriptionType = {
  /** The ID of the user pool that the domain is attached to. */
  userPoolId?: string;
  /** The Amazon Web Services account that you created the user pool in. */
  awsAccountId?: string;
  /**
   * The domain string. For custom domains, this is the fully-qualified domain name, such as
   * auth.example.com. For Amazon Cognito prefix domains, this is the prefix alone, such as auth.
   */
  domain?: string;
  /** The Amazon S3 bucket where the static files for this domain are stored. */
  s3Bucket?: string;
  /** The Amazon CloudFront endpoint that hosts your custom domain. */
  cloudFrontDistribution?: string;
  /** The app version. */
  version?: string;
  /** The domain status. */
  status?: StatusDomainDescriptionType;
  customDomainConfig?: CustomDomainConfigType;
  /**
   * The version of managed login branding that you want to apply to your domain. A value of 1
   * indicates hosted UI (classic) branding and a version of 2 indicates managed login branding.
   * Managed login requires that your user pool be configured for any feature plan other than Lite.
   */
  managedLoginVersion?: number;
  routing?: RoutingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainDescriptionTypeSchema: Schema<DomainDescriptionType> = s.object<DomainDescriptionType>(
  {
    userPoolId: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    domain: s.optional(s.string()),
    s3Bucket: s.optional(s.string()),
    cloudFrontDistribution: s.optional(s.string()),
    version: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDomainDescriptionTypeSchema)),
    customDomainConfig: s.optional(s.lazy(() => customDomainConfigTypeSchema)),
    managedLoginVersion: s.optional(s.int()),
    routing: s.optional(s.lazy(() => routingTypeSchema)),
    _keysMap: {
      userPoolId: "UserPoolId",
      awsAccountId: "AWSAccountId",
      domain: "Domain",
      s3Bucket: "S3Bucket",
      cloudFrontDistribution: "CloudFrontDistribution",
      version: "Version",
      status: "Status",
      customDomainConfig: "CustomDomainConfig",
      managedLoginVersion: "ManagedLoginVersion",
      routing: "Routing",
    },
  },
  { additionalProperties: s.json() },
);
