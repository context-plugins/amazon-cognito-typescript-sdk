import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DesiredDeliveryMedium = {
  Sms: "SMS",
  Email: "EMAIL",
} as const;
export type DesiredDeliveryMedium =
  | (typeof DesiredDeliveryMedium)[keyof typeof DesiredDeliveryMedium]
  | (string & {});

export const desiredDeliveryMediumSchema: EnumSchema<DesiredDeliveryMedium> =
  s.enumOf<DesiredDeliveryMedium>(DesiredDeliveryMedium);
