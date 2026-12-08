import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TermsDescriptionType = {
  /** The ID of the requested terms documents. */
  termsId: string;
  /** The type and friendly name of the requested terms documents. */
  termsName: string;
  /** This parameter is reserved for future use and currently accepts one value. @default "NONE" */
  enforcement?: "NONE";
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

export const termsDescriptionTypeSchema: Schema<TermsDescriptionType> = s.object<TermsDescriptionType>(
  {
    termsId: s.string(),
    termsName: s.string(),
    enforcement: s.defaulted(s.literal("NONE"), "NONE"),
    creationDate: s.dateTime(),
    lastModifiedDate: s.dateTime(),
    _keysMap: {
      termsId: "TermsId",
      termsName: "TermsName",
      enforcement: "Enforcement",
      creationDate: "CreationDate",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
