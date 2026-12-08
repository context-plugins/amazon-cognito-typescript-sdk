import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminSetUserPasswordRequest = {
  /** The ID of the user pool where you want to set the user's password. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /**
   * The new temporary or permanent password that you want to set for the user. You can't remove the
   * password for a user who already has a password so that they can only sign in with passwordless
   * methods. In this scenario, you must create a new user without a password.
   */
  password: string;
  /**
   * Set to true to set a password that the user can immediately sign in with. Set to false to set a
   * temporary password that the user must change on their next sign-in.
   */
  permanent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminSetUserPasswordRequestSchema: Schema<AdminSetUserPasswordRequest> =
  s.object<AdminSetUserPasswordRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      password: s.string(),
      permanent: s.optional(s.boolean()),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        password: "Password",
        permanent: "Permanent",
      },
    },
    { additionalProperties: s.json() },
  );
