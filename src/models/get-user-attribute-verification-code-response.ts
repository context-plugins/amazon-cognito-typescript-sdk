import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeDeliveryDetailsTypeSchema, type CodeDeliveryDetailsType } from "./code-delivery-details-type.js";

export type GetUserAttributeVerificationCodeResponse = {
  codeDeliveryDetails?: CodeDeliveryDetailsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserAttributeVerificationCodeResponseSchema: Schema<GetUserAttributeVerificationCodeResponse> =
  s.object<GetUserAttributeVerificationCodeResponse>(
    {
      codeDeliveryDetails: s.optional(s.lazy(() => codeDeliveryDetailsTypeSchema)),
      _keysMap: {
        codeDeliveryDetails: "CodeDeliveryDetails",
      },
    },
    { additionalProperties: s.json() },
  );
