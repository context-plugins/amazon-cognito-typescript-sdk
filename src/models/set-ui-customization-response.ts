import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uiCustomizationTypeSchema, type UiCustomizationType } from "./ui-customization-type.js";

export type SetUiCustomizationResponse = {
  uiCustomization: UiCustomizationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUiCustomizationResponseSchema: Schema<SetUiCustomizationResponse> =
  s.object<SetUiCustomizationResponse>(
    {
      uiCustomization: uiCustomizationTypeSchema,
      _keysMap: {
        uiCustomization: "UICustomization",
      },
    },
    { additionalProperties: s.json() },
  );
