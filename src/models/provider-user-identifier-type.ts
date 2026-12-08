import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderUserIdentifierType = {
  /** The name of the provider, such as Facebook, Google, or Login with Amazon. */
  providerName?: string;
  /** The name of the provider attribute to link to, such as NameID. */
  providerAttributeName?: string;
  /** The value of the provider attribute to link to, such as xxxxx_account. */
  providerAttributeValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerUserIdentifierTypeSchema: Schema<ProviderUserIdentifierType> =
  s.object<ProviderUserIdentifierType>(
    {
      providerName: s.optional(s.string()),
      providerAttributeName: s.optional(s.string()),
      providerAttributeValue: s.optional(s.string()),
      _keysMap: {
        providerName: "ProviderName",
        providerAttributeName: "ProviderAttributeName",
        providerAttributeValue: "ProviderAttributeValue",
      },
    },
    { additionalProperties: s.json() },
  );
