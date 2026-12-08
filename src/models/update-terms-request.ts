import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enforcementSchema, type Enforcement } from "./enforcement.js";
import { termsSourceSchema, type TermsSource } from "./terms-source.js";

export type UpdateTermsRequest = {
  /** The ID of the terms document that you want to update. */
  termsId: string;
  /** The ID of the user pool that contains the terms that you want to update. */
  userPoolId: string;
  /** The new name that you want to apply to the requested terms documents. */
  termsName?: string;
  /** This parameter is reserved for future use and currently accepts only one value. */
  termsSource?: TermsSource;
  /** This parameter is reserved for future use and currently accepts only one value. */
  enforcement?: Enforcement;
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

export const updateTermsRequestSchema: Schema<UpdateTermsRequest> = s.object<UpdateTermsRequest>(
  {
    termsId: s.string(),
    userPoolId: s.string(),
    termsName: s.optional(s.string()),
    termsSource: s.optional(s.lazy(() => termsSourceSchema)),
    enforcement: s.optional(s.lazy(() => enforcementSchema)),
    links: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      termsId: "TermsId",
      userPoolId: "UserPoolId",
      termsName: "TermsName",
      termsSource: "TermsSource",
      enforcement: "Enforcement",
      links: "Links",
    },
  },
  { additionalProperties: s.json() },
);
