import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method that Amazon Cognito used to send the code. */
export const DeliveryMediumCodeDeliveryDetailsType = {
  Sms: "SMS",
  Email: "EMAIL",
} as const;
export type DeliveryMediumCodeDeliveryDetailsType =
  | (typeof DeliveryMediumCodeDeliveryDetailsType)[keyof typeof DeliveryMediumCodeDeliveryDetailsType]
  | (string & {});

export const deliveryMediumCodeDeliveryDetailsTypeSchema: EnumSchema<DeliveryMediumCodeDeliveryDetailsType> =
  s.enumOf<DeliveryMediumCodeDeliveryDetailsType>(DeliveryMediumCodeDeliveryDetailsType);
