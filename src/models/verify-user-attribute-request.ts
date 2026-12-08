import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyUserAttributeRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** The name of the attribute that you want to verify. */
  attributeName: string;
  /**
   * The verification code that your user pool sent to the added or changed attribute, for example
   * the user's email address.
   */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyUserAttributeRequestSchema: Schema<VerifyUserAttributeRequest> =
  s.object<VerifyUserAttributeRequest>(
    {
      accessToken: s.string(),
      attributeName: s.string(),
      code: s.string(),
      _keysMap: {
        accessToken: "AccessToken",
        attributeName: "AttributeName",
        code: "Code",
      },
    },
    { additionalProperties: s.json() },
  );
