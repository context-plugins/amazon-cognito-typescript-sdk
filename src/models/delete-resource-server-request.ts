import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourceServerRequest = {
  /** The ID of the user pool where you want to delete the resource server. */
  userPoolId: string;
  /** The identifier of the resource server that you want to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourceServerRequestSchema: Schema<DeleteResourceServerRequest> =
  s.object<DeleteResourceServerRequest>(
    {
      userPoolId: s.string(),
      identifier: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        identifier: "Identifier",
      },
    },
    { additionalProperties: s.json() },
  );
