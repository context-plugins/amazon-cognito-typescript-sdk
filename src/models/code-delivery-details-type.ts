import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryMediumCodeDeliveryDetailsTypeSchema,
  type DeliveryMediumCodeDeliveryDetailsType,
} from "./delivery-medium-code-delivery-details-type.js";

export type CodeDeliveryDetailsType = {
  /** The email address or phone number destination where Amazon Cognito sent the code. */
  destination?: string;
  /** The method that Amazon Cognito used to send the code. */
  deliveryMedium?: DeliveryMediumCodeDeliveryDetailsType;
  /** The name of the attribute that Amazon Cognito verifies with the code. */
  attributeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeDeliveryDetailsTypeSchema: Schema<CodeDeliveryDetailsType> =
  s.object<CodeDeliveryDetailsType>(
    {
      destination: s.optional(s.string()),
      deliveryMedium: s.optional(s.lazy(() => deliveryMediumCodeDeliveryDetailsTypeSchema)),
      attributeName: s.optional(s.string()),
      _keysMap: {
        destination: "Destination",
        deliveryMedium: "DeliveryMedium",
        attributeName: "AttributeName",
      },
    },
    { additionalProperties: s.json() },
  );
