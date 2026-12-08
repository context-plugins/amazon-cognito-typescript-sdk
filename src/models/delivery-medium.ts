import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The delivery medium to send the MFA code. You can use this parameter to set only the SMS delivery
 * medium value.
 */
export const DeliveryMedium = {
  Sms: "SMS",
  Email: "EMAIL",
} as const;
export type DeliveryMedium = (typeof DeliveryMedium)[keyof typeof DeliveryMedium] | (string & {});

export const deliveryMediumSchema: EnumSchema<DeliveryMedium> = s.enumOf<DeliveryMedium>(DeliveryMedium);
