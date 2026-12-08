import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolClientTypeSchema, type UserPoolClientType } from "./user-pool-client-type.js";

export type CreateUserPoolClientResponse = {
  userPoolClient?: UserPoolClientType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolClientResponseSchema: Schema<CreateUserPoolClientResponse> =
  s.object<CreateUserPoolClientResponse>(
    {
      userPoolClient: s.optional(s.lazy(() => userPoolClientTypeSchema)),
      _keysMap: {
        userPoolClient: "UserPoolClient",
      },
    },
    { additionalProperties: s.json() },
  );
