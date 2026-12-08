import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminResetUserPasswordRequest = {
  /** The ID of the user pool where you want to reset the user's password. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /**
   * A map of custom key-value pairs that you can provide as input for any custom workflows that
   * this action triggers. You create custom workflows by assigning Lambda functions to user pool
   * triggers. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which
   * the function receives as input. This payload contains a clientMetadata attribute that provides
   * the data that you assigned to the ClientMetadata parameter in your request. In your function
   * code, you can process the clientMetadata value to enhance your workflow for your specific
   * needs. To review the Lambda trigger types t
   */
  clientMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminResetUserPasswordRequestSchema: Schema<AdminResetUserPasswordRequest> =
  s.object<AdminResetUserPasswordRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
