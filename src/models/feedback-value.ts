import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Your feedback to the authentication event. When you provide a FeedbackValue value of valid, you
 * tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level
 * of risk. When you provide a FeedbackValue value of invalid, you tell Amazon Cognito that you
 * don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk
 * level.
 */
export const FeedbackValue = {
  Valid: "Valid",
  Invalid: "Invalid",
} as const;
export type FeedbackValue = (typeof FeedbackValue)[keyof typeof FeedbackValue] | (string & {});

export const feedbackValueSchema: EnumSchema<FeedbackValue> = s.enumOf<FeedbackValue>(FeedbackValue);
