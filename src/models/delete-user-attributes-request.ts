import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserAttributesRequest = {
  /**
   * An array of strings representing the user attribute names you want to delete. For custom
   * attributes, you must prepend the custom: prefix to the attribute name, for example
   * custom:department.
   */
  userAttributeNames: string[];
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserAttributesRequestSchema: Schema<DeleteUserAttributesRequest> =
  s.object<DeleteUserAttributesRequest>(
    {
      userAttributeNames: s.array(s.string()),
      accessToken: s.string(),
      _keysMap: {
        userAttributeNames: "UserAttributeNames",
        accessToken: "AccessToken",
      },
    },
    { additionalProperties: s.json() },
  );
