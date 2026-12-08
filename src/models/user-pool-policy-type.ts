import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { passwordPolicyTypeSchema, type PasswordPolicyType } from "./password-policy-type.js";
import { signInPolicyTypeSchema, type SignInPolicyType } from "./sign-in-policy-type.js";

export type UserPoolPolicyType = {
  passwordPolicy?: PasswordPolicyType;
  signInPolicy?: SignInPolicyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolPolicyTypeSchema: Schema<UserPoolPolicyType> = s.object<UserPoolPolicyType>(
  {
    passwordPolicy: s.optional(s.lazy(() => passwordPolicyTypeSchema)),
    signInPolicy: s.optional(s.lazy(() => signInPolicyTypeSchema)),
    _keysMap: {
      passwordPolicy: "PasswordPolicy",
      signInPolicy: "SignInPolicy",
    },
  },
  { additionalProperties: s.json() },
);
