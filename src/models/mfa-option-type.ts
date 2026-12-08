import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryMediumSchema, type DeliveryMedium } from "./delivery-medium.js";

export type MfaOptionType = {
  /**
   * The delivery medium to send the MFA code. You can use this parameter to set only the SMS
   * delivery medium value.
   */
  deliveryMedium?: DeliveryMedium;
  /** The attribute name of the MFA option type. The only valid value is phone_number. */
  attributeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mfaOptionTypeSchema: Schema<MfaOptionType> = s.object<MfaOptionType>(
  {
    deliveryMedium: s.optional(s.lazy(() => deliveryMediumSchema)),
    attributeName: s.optional(s.string()),
    _keysMap: {
      deliveryMedium: "DeliveryMedium",
      attributeName: "AttributeName",
    },
  },
  { additionalProperties: s.json() },
);
