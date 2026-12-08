import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to RESEND to resend the invitation message to a user that already exists, and to reset the
 * temporary-password duration with a new temporary password. Set to SUPPRESS to suppress sending
 * the message. You can specify only one value.
 */
export const MessageAction = {
  Resend: "RESEND",
  Suppress: "SUPPRESS",
} as const;
export type MessageAction = (typeof MessageAction)[keyof typeof MessageAction] | (string & {});

export const messageActionSchema: EnumSchema<MessageAction> = s.enumOf<MessageAction>(MessageAction);
