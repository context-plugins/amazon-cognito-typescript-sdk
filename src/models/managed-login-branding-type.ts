import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";

export type ManagedLoginBrandingType = {
  /** The ID of the managed login branding style. */
  managedLoginBrandingId?: string;
  /** The user pool where the branding style is assigned. */
  userPoolId?: string;
  /**
   * When true, applies the default branding style options. This option reverts to default style
   * options that are managed by Amazon Cognito. You can modify them later in the branding editor.
   * When you specify true for this option, you must also omit values for Settings and Assets in the
   * request.
   */
  useCognitoProvidedValues?: boolean;
  /**
   * A JSON file, encoded as a Document type, with the the settings that you want to apply to your
   * style. The following components are not currently implemented and reserved for future use:
   * signUp instructions sessionTimerDisplay languageSelector (for localization, see Managed login
   * localization)
   */
  settings?: Record<string, unknown>;
  /**
   * An array of image files that you want to apply to roles like backgrounds, logos, and icons.
   * Each object must also indicate whether it is for dark mode, light mode, or browser-adaptive
   * mode.
   */
  assets?: AssetType[];
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedLoginBrandingTypeSchema: Schema<ManagedLoginBrandingType> =
  s.object<ManagedLoginBrandingType>(
    {
      managedLoginBrandingId: s.optional(s.string()),
      userPoolId: s.optional(s.string()),
      useCognitoProvidedValues: s.optional(s.boolean()),
      settings: s.optional(s.record(s.string(), s.unknown())),
      assets: s.optional(s.array(s.lazy(() => assetTypeSchema))),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      _keysMap: {
        managedLoginBrandingId: "ManagedLoginBrandingId",
        userPoolId: "UserPoolId",
        useCognitoProvidedValues: "UseCognitoProvidedValues",
        settings: "Settings",
        assets: "Assets",
        creationDate: "CreationDate",
        lastModifiedDate: "LastModifiedDate",
      },
    },
    { additionalProperties: s.json() },
  );
