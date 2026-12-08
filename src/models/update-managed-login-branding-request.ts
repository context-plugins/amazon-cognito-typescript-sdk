import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";

export type UpdateManagedLoginBrandingRequest = {
  /**
   * The ID of the user pool that contains the managed login branding style that you want to update.
   */
  userPoolId?: string;
  /** The ID of the managed login branding style that you want to update. */
  managedLoginBrandingId?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateManagedLoginBrandingRequestSchema: Schema<UpdateManagedLoginBrandingRequest> =
  s.object<UpdateManagedLoginBrandingRequest>(
    {
      userPoolId: s.optional(s.string()),
      managedLoginBrandingId: s.optional(s.string()),
      useCognitoProvidedValues: s.optional(s.boolean()),
      settings: s.optional(s.record(s.string(), s.unknown())),
      assets: s.optional(s.array(s.lazy(() => assetTypeSchema))),
      _keysMap: {
        userPoolId: "UserPoolId",
        managedLoginBrandingId: "ManagedLoginBrandingId",
        useCognitoProvidedValues: "UseCognitoProvidedValues",
        settings: "Settings",
        assets: "Assets",
      },
    },
    { additionalProperties: s.json() },
  );
