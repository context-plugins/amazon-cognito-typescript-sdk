import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminDeleteUserAttributesRequest = {
  /** The ID of the user pool where you want to delete user attributes. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /**
   * An array of strings representing the user attribute names you want to delete. For custom
   * attributes, you must prepend the custom: prefix to the attribute name.
   */
  userAttributeNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminDeleteUserAttributesRequestSchema: Schema<AdminDeleteUserAttributesRequest> =
  s.object<AdminDeleteUserAttributesRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      userAttributeNames: s.array(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        userAttributeNames: "UserAttributeNames",
      },
    },
    { additionalProperties: s.json() },
  );
