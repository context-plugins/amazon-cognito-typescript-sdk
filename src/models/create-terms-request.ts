import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTermsRequest = {
  /** The ID of the user pool where you want to create terms documents. */
  userPoolId: string;
  /**
   * The ID of the app client where you want to create terms documents. Must be an app client in the
   * requested user pool.
   */
  clientId: string;
  /**
   * A friendly name for the document that you want to create in the current request. Must begin
   * with terms-of-use or privacy-policy as identification of the document type. Provide URLs for
   * both terms-of-use and privacy-policy in separate requests.
   */
  termsName: string;
  /**
   * This parameter is reserved for future use and currently accepts only one value.
   *
   * @default "LINK"
   */
  termsSource?: "LINK";
  /**
   * This parameter is reserved for future use and currently accepts only one value.
   *
   * @default "NONE"
   */
  enforcement?: "NONE";
  /**
   * A map of URLs to languages. For each localized language that will view the requested TermsName,
   * assign a URL. A selection of cognito:default displays for all languages that don't have a
   * language-specific URL. For example, "cognito:default": "https://terms.example.com",
   * "cognito:spanish": "https://terms.example.com/es".
   */
  links?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTermsRequestSchema: Schema<CreateTermsRequest> = s.object<CreateTermsRequest>(
  {
    userPoolId: s.string(),
    clientId: s.string(),
    termsName: s.string(),
    termsSource: s.defaulted(s.literal("LINK"), "LINK"),
    enforcement: s.defaulted(s.literal("NONE"), "NONE"),
    links: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      userPoolId: "UserPoolId",
      clientId: "ClientId",
      termsName: "TermsName",
      termsSource: "TermsSource",
      enforcement: "Enforcement",
      links: "Links",
    },
  },
  { additionalProperties: s.json() },
);
