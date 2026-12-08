import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolClientTypeSchema, type UserPoolClientType } from "./user-pool-client-type.js";

export type DescribeUserPoolClientResponse = {
  userPoolClient?: UserPoolClientType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolClientResponseSchema: Schema<DescribeUserPoolClientResponse> =
  s.object<DescribeUserPoolClientResponse>(
    {
      userPoolClient: s.optional(s.lazy(() => userPoolClientTypeSchema)),
      _keysMap: {
        userPoolClient: "UserPoolClient",
      },
    },
    { additionalProperties: s.json() },
  );
