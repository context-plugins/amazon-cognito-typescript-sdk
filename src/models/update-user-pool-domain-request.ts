import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customDomainConfigTypeSchema, type CustomDomainConfigType } from "./custom-domain-config-type.js";
import { routingTypeSchema, type RoutingType } from "./routing-type.js";

export type UpdateUserPoolDomainRequest = {
  /**
   * The name of the domain that you want to update. For custom domains, this is the fully-qualified
   * domain name, for example auth.example.com. For prefix domains, this is the prefix alone, such
   * as myprefix.
   */
  domain: string;
  /** The ID of the user pool that is associated with the domain you're updating. */
  userPoolId: string;
  /**
   * A version number that indicates the state of managed login for your domain. Version 1 is hosted
   * UI (classic). Version 2 is the newer managed login with the branding editor. For more
   * information, see Managed login.
   */
  managedLoginVersion?: number;
  customDomainConfig?: CustomDomainConfigType;
  routing?: RoutingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserPoolDomainRequestSchema: Schema<UpdateUserPoolDomainRequest> =
  s.object<UpdateUserPoolDomainRequest>(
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
