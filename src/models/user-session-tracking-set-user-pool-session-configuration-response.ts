import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The session tracking setting that was applied to the user pool. */
export const UserSessionTrackingSetUserPoolSessionConfigurationResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type UserSessionTrackingSetUserPoolSessionConfigurationResponse =
  | (typeof UserSessionTrackingSetUserPoolSessionConfigurationResponse)[keyof typeof UserSessionTrackingSetUserPoolSessionConfigurationResponse]
  | (string & {});

export const userSessionTrackingSetUserPoolSessionConfigurationResponseSchema: EnumSchema<UserSessionTrackingSetUserPoolSessionConfigurationResponse> =
  s.enumOf<UserSessionTrackingSetUserPoolSessionConfigurationResponse>(
    UserSessionTrackingSetUserPoolSessionConfigurationResponse,
  );
