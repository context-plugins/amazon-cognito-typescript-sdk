import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";

export type CreateManagedLoginBrandingRequest = {
  /** The ID of the user pool where you want to create a new branding style. */
  userPoolId: string;
  /**
   * The app client that you want to create the branding style for. Each style is linked to an app
   * client until you delete it.
   */
  clientId: string;
  /**
   * When true, applies the default branding style options. These default options are managed by
   * Amazon Cognito. You can modify them later in the branding editor. When you specify true for
   * this option, you must also omit values for Settings and Assets in the request.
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
   * An array of image files that you want to apply to functions like backgrounds, logos, and icons.
   * Each object must also indicate whether it is for dark mode, light mode, or browser-adaptive
   * mode.
   */
  assets?: AssetType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedLoginBrandingRequestSchema: Schema<CreateManagedLoginBrandingRequest> =
  s.object<CreateManagedLoginBrandingRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      useCognitoProvidedValues: s.optional(s.boolean()),
      settings: s.optional(s.record(s.string(), s.unknown())),
      assets: s.optional(s.array(s.lazy(() => assetTypeSchema))),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        useCognitoProvidedValues: "UseCognitoProvidedValues",
        settings: "Settings",
        assets: "Assets",
      },
    },
    { additionalProperties: s.json() },
  );
