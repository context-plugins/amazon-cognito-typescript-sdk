import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPoolRequest = {
  /** The ID of the user pool that you want to delete. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolRequestSchema: Schema<DeleteUserPoolRequest> = s.object<DeleteUserPoolRequest>(
  {
    userPoolId: s.string(),
    _keysMap: {
      userPoolId: "UserPoolId",
    },
  },
  { additionalProperties: s.json() },
);
