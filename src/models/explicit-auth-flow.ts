import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExplicitAuthFlow = {
  AdminNoSrpAuth: "ADMIN_NO_SRP_AUTH",
  CustomAuthFlowOnly: "CUSTOM_AUTH_FLOW_ONLY",
  UserPasswordAuth: "USER_PASSWORD_AUTH",
  AllowAdminUserPasswordAuth: "ALLOW_ADMIN_USER_PASSWORD_AUTH",
  AllowCustomAuth: "ALLOW_CUSTOM_AUTH",
  AllowUserPasswordAuth: "ALLOW_USER_PASSWORD_AUTH",
  AllowUserSrpAuth: "ALLOW_USER_SRP_AUTH",
  AllowRefreshTokenAuth: "ALLOW_REFRESH_TOKEN_AUTH",
  AllowUserAuth: "ALLOW_USER_AUTH",
} as const;
export type ExplicitAuthFlow = (typeof ExplicitAuthFlow)[keyof typeof ExplicitAuthFlow] | (string & {});

export const explicitAuthFlowSchema: EnumSchema<ExplicitAuthFlow> =
  s.enumOf<ExplicitAuthFlow>(ExplicitAuthFlow);
