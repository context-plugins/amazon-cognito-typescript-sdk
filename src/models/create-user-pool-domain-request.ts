import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDomainConfigTypeSchema, type CustomDomainConfigType } from "./custom-domain-config-type.js";
import { routingTypeSchema, type RoutingType } from "./routing-type.js";

export type CreateUserPoolDomainRequest = {
  /**
   * The domain string. For custom domains, this is the fully-qualified domain name, such as
   * auth.example.com. For prefix domains, this is the prefix alone, such as myprefix. A prefix
   * value of myprefix for a user pool in the us-east-1 Region results in a domain of
   * myprefix.auth.us-east-1.amazoncognito.com.
   */
  domain: string;
  /** The ID of the user pool where you want to add a domain. */
  userPoolId: string;
  /**
   * The version of managed login branding that you want to apply to your domain. A value of 1
   * indicates hosted UI (classic) and a version of 2 indicates managed login. Managed login
   * requires that your user pool be configured for any feature plan other than Lite. A
   * ManagedLoginVersion value of 2 does not activate managed login pages for your app client. When
   * you create an app client programmatically, your app client has no branding style. To use
   * managed login, create a branding style using the CreateManagedLoginBranding operation. When you
   * use the console, Amazon Cognito assigns a default branding
   */
  managedLoginVersion?: number;
  customDomainConfig?: CustomDomainConfigType;
  routing?: RoutingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolDomainRequestSchema: Schema<CreateUserPoolDomainRequest> =
  s.object<CreateUserPoolDomainRequest>(
    {
      domain: s.string(),
      userPoolId: s.string(),
      managedLoginVersion: s.optional(s.int()),
      customDomainConfig: s.optional(s.lazy(() => customDomainConfigTypeSchema)),
      routing: s.optional(s.lazy(() => routingTypeSchema)),
      _keysMap: {
        domain: "Domain",
        userPoolId: "UserPoolId",
        managedLoginVersion: "ManagedLoginVersion",
        customDomainConfig: "CustomDomainConfig",
        routing: "Routing",
      },
    },
    { additionalProperties: s.json() },
  );
