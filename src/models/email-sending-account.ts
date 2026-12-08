import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether Amazon Cognito uses its built-in functionality to send your users email
 * messages, or uses your Amazon Simple Email Service email configuration. Specify one of the
 * following values: COGNITO_DEFAULT When Amazon Cognito emails your users, it uses its built-in
 * email functionality. When you use the default option, Amazon Cognito allows only a limited number
 * of emails each day for your user pool. For typical production environments, the default email
 * limit is less than the required delivery volume. To achieve a higher delivery volume, specify
 * DEVELOPER to use your Amazon SES email
 */
export const EmailSendingAccount = {
  CognitoDefault: "COGNITO_DEFAULT",
  Developer: "DEVELOPER",
} as const;
export type EmailSendingAccount =
  | (typeof EmailSendingAccount)[keyof typeof EmailSendingAccount]
  | (string & {});

export const emailSendingAccountSchema: EnumSchema<EmailSendingAccount> =
  s.enumOf<EmailSendingAccount>(EmailSendingAccount);
