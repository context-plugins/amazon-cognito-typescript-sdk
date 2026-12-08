import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTemplateTypeSchema, type MessageTemplateType } from "./message-template-type.js";

export type AdminCreateUserConfigType = {
  /**
   * The setting for allowing self-service sign-up. When true, only administrators can create new
   * user profiles. When false, users can register themselves and create a new user profile with the
   * SignUp operation.
   */
  allowAdminCreateUserOnly?: boolean;
  /**
   * This parameter is no longer in use. The password expiration limit in days for
   * administrator-created users. When this time expires, the user can't sign in with their
   * temporary password. To reset the account after that time limit, you must call AdminCreateUser
   * again, specifying RESEND for the MessageAction parameter. The default value for this parameter
   * is 7.
   */
  unusedAccountValidityDays?: number;
  inviteMessageTemplate?: MessageTemplateType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminCreateUserConfigTypeSchema: Schema<AdminCreateUserConfigType> =
  s.object<AdminCreateUserConfigType>(
    {
      allowAdminCreateUserOnly: s.optional(s.boolean()),
      unusedAccountValidityDays: s.optional(s.int()),
      inviteMessageTemplate: s.optional(s.lazy(() => messageTemplateTypeSchema)),
      _keysMap: {
        allowAdminCreateUserOnly: "AllowAdminCreateUserOnly",
        unusedAccountValidityDays: "UnusedAccountValidityDays",
        inviteMessageTemplate: "InviteMessageTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
