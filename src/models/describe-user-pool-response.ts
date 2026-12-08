import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolTypeSchema, type UserPoolType } from "./user-pool-type.js";

export type DescribeUserPoolResponse = {
  userPool?: UserPoolType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolResponseSchema: Schema<DescribeUserPoolResponse> =
  s.object<DescribeUserPoolResponse>(
    {
      userPool: s.optional(s.lazy(() => userPoolTypeSchema)),
      _keysMap: {
        userPool: "UserPool",
      },
    },
    { additionalProperties: s.json() },
  );
