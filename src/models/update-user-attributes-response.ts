import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeDeliveryDetailsTypeSchema, type CodeDeliveryDetailsType } from "./code-delivery-details-type.js";

export type UpdateUserAttributesResponse = {
  /**
   * When the attribute-update request includes an email address or phone number attribute, Amazon
   * Cognito sends a message to users with a code that confirms ownership of the new value that they
   * entered. The CodeDeliveryDetails object is information about the delivery destination for that
   * link or code. This behavior happens in user pools configured to automatically verify changes to
   * those attributes. For more information, see Verifying when users change their email or phone
   * number.
   */
  codeDeliveryDetailsList?: CodeDeliveryDetailsType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserAttributesResponseSchema: Schema<UpdateUserAttributesResponse> =
  s.object<UpdateUserAttributesResponse>(
    {
      codeDeliveryDetailsList: s.optional(s.array(s.lazy(() => codeDeliveryDetailsTypeSchema))),
      _keysMap: {
        codeDeliveryDetailsList: "CodeDeliveryDetailsList",
      },
    },
    { additionalProperties: s.json() },
  );
