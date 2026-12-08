import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeDeliveryDetailsTypeSchema, type CodeDeliveryDetailsType } from "./code-delivery-details-type.js";

export type SignUpResponse = {
  /**
   * Indicates whether the user was automatically confirmed. You can auto-confirm users with a pre
   * sign-up Lambda trigger.
   */
  userConfirmed: boolean;
  codeDeliveryDetails?: CodeDeliveryDetailsType;
  /** The unique identifier of the new user, for example a1b2c3d4-5678-90ab-cdef-EXAMPLE11111. */
  userSub: string;
  /**
   * A session Id that you can pass to ConfirmSignUp when you want to immediately sign in your user
   * with the USER_AUTH flow after they complete sign-up.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signUpResponseSchema: Schema<SignUpResponse> = s.object<SignUpResponse>(
  {
    userConfirmed: s.boolean(),
    codeDeliveryDetails: s.optional(s.lazy(() => codeDeliveryDetailsTypeSchema)),
    userSub: s.string(),
    session: s.optional(s.string()),
    _keysMap: {
      userConfirmed: "UserConfirmed",
      codeDeliveryDetails: "CodeDeliveryDetails",
      userSub: "UserSub",
      session: "Session",
    },
  },
  { additionalProperties: s.json() },
);
