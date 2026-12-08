import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeDeliveryDetailsTypeSchema, type CodeDeliveryDetailsType } from "./code-delivery-details-type.js";

export type ResendConfirmationCodeResponse = {
  codeDeliveryDetails?: CodeDeliveryDetailsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resendConfirmationCodeResponseSchema: Schema<ResendConfirmationCodeResponse> =
  s.object<ResendConfirmationCodeResponse>(
    {
      codeDeliveryDetails: s.optional(s.lazy(() => codeDeliveryDetailsTypeSchema)),
      _keysMap: {
        codeDeliveryDetails: "CodeDeliveryDetails",
      },
    },
    { additionalProperties: s.json() },
  );
