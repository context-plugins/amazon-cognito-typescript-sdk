import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category that the image corresponds to in your managed login configuration. Managed login has
 * asset categories for different types of logos, backgrounds, and icons.
 */
export const Category = {
  FaviconIco: "FAVICON_ICO",
  FaviconSvg: "FAVICON_SVG",
  EmailGraphic: "EMAIL_GRAPHIC",
  SmsGraphic: "SMS_GRAPHIC",
  AuthAppGraphic: "AUTH_APP_GRAPHIC",
  PasswordGraphic: "PASSWORD_GRAPHIC",
  PasskeyGraphic: "PASSKEY_GRAPHIC",
  PageHeaderLogo: "PAGE_HEADER_LOGO",
  PageHeaderBackground: "PAGE_HEADER_BACKGROUND",
  PageFooterLogo: "PAGE_FOOTER_LOGO",
  PageFooterBackground: "PAGE_FOOTER_BACKGROUND",
  PageBackground: "PAGE_BACKGROUND",
  FormBackground: "FORM_BACKGROUND",
  FormLogo: "FORM_LOGO",
  IdpButtonIcon: "IDP_BUTTON_ICON",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
