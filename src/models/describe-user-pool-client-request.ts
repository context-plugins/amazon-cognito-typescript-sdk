import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeUserPoolClientRequest = {
  /** The ID of the user pool that contains the app client you want to describe. */
  userPoolId: string;
  /** The ID of the app client that you want to describe. */
  clientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolClientRequestSchema: Schema<DescribeUserPoolClientRequest> =
  s.object<DescribeUserPoolClientRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
      },
    },
    { additionalProperties: s.json() },
  );
