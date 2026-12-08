import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerTypeProviderDescriptionSchema,
  type ProviderTypeProviderDescription,
} from "./provider-type-provider-description.js";

export type ProviderDescription = {
  /** The name of the IdP, for example MySAMLProvider. */
  providerName?: string;
  /**
   * The type of the provider, for example SAML. Amazon Cognito supports SAML 2.0, OIDC, and social
   * IdPs. User pools list supported social IdPs by name in this response parameter: Facebook,
   * Google, Login with Amazon, and Sign in with Apple.
   */
  providerType?: ProviderTypeProviderDescription;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerDescriptionSchema: Schema<ProviderDescription> = s.object<ProviderDescription>(
  {
    providerName: s.optional(s.string()),
    providerType: s.optional(s.lazy(() => providerTypeProviderDescriptionSchema)),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    _keysMap: {
      providerName: "ProviderName",
      providerType: "ProviderType",
      lastModifiedDate: "LastModifiedDate",
      creationDate: "CreationDate",
    },
  },
  { additionalProperties: s.json() },
);
