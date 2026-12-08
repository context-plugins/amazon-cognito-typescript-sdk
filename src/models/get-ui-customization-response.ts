import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uiCustomizationTypeSchema, type UiCustomizationType } from "./ui-customization-type.js";

export type GetUiCustomizationResponse = {
  uiCustomization: UiCustomizationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUiCustomizationResponseSchema: Schema<GetUiCustomizationResponse> =
  s.object<GetUiCustomizationResponse>(
    {
      uiCustomization: uiCustomizationTypeSchema,
      _keysMap: {
        uiCustomization: "UICustomization",
      },
    },
    { additionalProperties: s.json() },
  );
