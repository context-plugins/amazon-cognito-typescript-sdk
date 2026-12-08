import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { colorModeSchema, type ColorMode } from "./color-mode.js";
import { extensionSchema, type Extension } from "./extension.js";

export type AssetType = {
  /**
   * The category that the image corresponds to in your managed login configuration. Managed login
   * has asset categories for different types of logos, backgrounds, and icons.
   */
  category: Category;
  /**
   * The display-mode target of the asset: light, dark, or browser-adaptive. For example, Amazon
   * Cognito displays a dark-mode image only when the browser or application is in dark mode, but
   * displays a browser-adaptive file in all contexts.
   */
  colorMode: ColorMode;
  /** The file type of the image file. */
  extension: Extension;
  /** The image file, in Base64-encoded binary. */
  bytes?: string;
  /** The ID of the asset. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetTypeSchema: Schema<AssetType> = s.object<AssetType>(
  {
    category: categorySchema,
    colorMode: colorModeSchema,
    extension: extensionSchema,
    bytes: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    _keysMap: {
      category: "Category",
      colorMode: "ColorMode",
      extension: "Extension",
      bytes: "Bytes",
      resourceId: "ResourceId",
    },
  },
  { additionalProperties: s.json() },
);
