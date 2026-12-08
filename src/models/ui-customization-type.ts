import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UiCustomizationType = {
  /** The ID of the user pool with hosted UI customizations. */
  userPoolId?: string;
  /**
   * The app client ID for your UI customization. When this value isn't present, the customization
   * applies to all user pool app clients that don't have client-level settings..
   */
  clientId?: string;
  /** A URL path to the hosted logo image of your UI customization. */
  imageUrl?: string;
  /** The CSS values in the UI customization. */
  css?: string;
  /** The CSS version number. */
  cssVersion?: string;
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

export const uiCustomizationTypeSchema: Schema<UiCustomizationType> = s.object<UiCustomizationType>(
  {
    userPoolId: s.optional(s.string()),
    clientId: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    css: s.optional(s.string()),
    cssVersion: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    _keysMap: {
      userPoolId: "UserPoolId",
      clientId: "ClientId",
      imageUrl: "ImageUrl",
      css: "CSS",
      cssVersion: "CSSVersion",
      lastModifiedDate: "LastModifiedDate",
      creationDate: "CreationDate",
    },
  },
  { additionalProperties: s.json() },
);
