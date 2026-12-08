import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetUiCustomizationRequest = {
  /** The ID of the user pool where you want to apply branding to the classic hosted UI. */
  userPoolId: string;
  /**
   * The ID of the app client that you want to customize. To apply a default style to all app
   * clients not configured with client-level branding, set this parameter value to ALL.
   */
  clientId?: string;
  /**
   * A plaintext CSS file that contains the custom fields that you want to apply to your user pool
   * or app client. To download a template, go to the Amazon Cognito console. Navigate to your user
   * pool App clients tab, select Login pages, edit Hosted UI (classic) style, and select the link
   * to CSS template.css.
   */
  css?: string;
  /**
   * The image that you want to set as your login in the classic hosted UI, as a Base64-formatted
   * binary object.
   */
  imageFile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUiCustomizationRequestSchema: Schema<SetUiCustomizationRequest> =
  s.object<SetUiCustomizationRequest>(
    {
      userPoolId: s.string(),
      clientId: s.optional(s.string()),
      css: s.optional(s.string()),
      imageFile: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        css: "CSS",
        imageFile: "ImageFile",
      },
    },
    { additionalProperties: s.json() },
  );
