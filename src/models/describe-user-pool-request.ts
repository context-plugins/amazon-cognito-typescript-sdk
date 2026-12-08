import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeUserPoolRequest = {
  /** The ID of the user pool you want to describe. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolRequestSchema: Schema<DescribeUserPoolRequest> =
  s.object<DescribeUserPoolRequest>(
    {
      userPoolId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
