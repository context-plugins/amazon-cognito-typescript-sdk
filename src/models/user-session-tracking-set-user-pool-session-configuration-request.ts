import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether Amazon Cognito tracks sessions for users in the user pool. Set this value to
 * ENABLED to turn on server-side session tracking, or DISABLED to turn it off. When you set this
 * value to DISABLED while the user pool remains active, existing client-level session
 * configurations are retained but dormant, and are reactivated when you enable tracking again.
 */
export const UserSessionTrackingSetUserPoolSessionConfigurationRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type UserSessionTrackingSetUserPoolSessionConfigurationRequest =
  | (typeof UserSessionTrackingSetUserPoolSessionConfigurationRequest)[keyof typeof UserSessionTrackingSetUserPoolSessionConfigurationRequest]
  | (string & {});

export const userSessionTrackingSetUserPoolSessionConfigurationRequestSchema: EnumSchema<UserSessionTrackingSetUserPoolSessionConfigurationRequest> =
  s.enumOf<UserSessionTrackingSetUserPoolSessionConfigurationRequest>(
    UserSessionTrackingSetUserPoolSessionConfigurationRequest,
  );
