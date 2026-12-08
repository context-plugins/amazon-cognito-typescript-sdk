import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TermsType = {
  /** The ID of the terms documents. */
  termsId: string;
  /** The ID of the user pool that contains the terms documents. */
  userPoolId: string;
  /** The ID of the app client that the terms documents are assigned to. */
  clientId: string;
  /** The type and friendly name of the terms documents. */
  termsName: string;
  /** This parameter is reserved for future use and currently accepts one value. @default "LINK" */
  termsSource?: "LINK";
  /** This parameter is reserved for future use and currently accepts one value. @default "NONE" */
  enforcement?: "NONE";
  /**
   * A map of URLs to languages. For each localized language that will view the requested TermsName,
   * assign a URL. A selection of cognito:default displays for all languages that don't have a
   * language-specific URL. For example, "cognito:default": "https://terms.example.com",
   * "cognito:spanish": "https://terms.example.com/es".
   */
  links: Record<string, string>;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate: Date;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const termsTypeSchema: Schema<TermsType> = s.object<TermsType>(
  {
    termsId: s.string(),
    userPoolId: s.string(),
    clientId: s.string(),
    termsName: s.string(),
    termsSource: s.defaulted(s.literal("LINK"), "LINK"),
    enforcement: s.defaulted(s.literal("NONE"), "NONE"),
    links: s.record(s.string(), s.string()),
    creationDate: s.dateTime(),
    lastModifiedDate: s.dateTime(),
    _keysMap: {
      termsId: "TermsId",
      userPoolId: "UserPoolId",
      clientId: "ClientId",
      termsName: "TermsName",
      termsSource: "TermsSource",
      enforcement: "Enforcement",
      links: "Links",
      creationDate: "CreationDate",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
