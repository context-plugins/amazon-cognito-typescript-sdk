import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userTypeSchema, type UserType } from "./user-type.js";

export type AdminCreateUserResponse = {
  user?: UserType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminCreateUserResponseSchema: Schema<AdminCreateUserResponse> =
  s.object<AdminCreateUserResponse>(
    {
      user: s.optional(s.lazy(() => userTypeSchema)),
      _keysMap: {
        user: "User",
      },
    },
    { additionalProperties: s.json() },
  );
