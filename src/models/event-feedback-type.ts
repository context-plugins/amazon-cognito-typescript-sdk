import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedbackValueSchema, type FeedbackValue } from "./feedback-value.js";

export type EventFeedbackType = {
  /**
   * Your feedback to the authentication event. When you provide a FeedbackValue value of valid, you
   * tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level
   * of risk. When you provide a FeedbackValue value of invalid, you tell Amazon Cognito that you
   * don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough
   * risk level.
   */
  feedbackValue: FeedbackValue;
  /**
   * The submitter of the event feedback. For example, if you submit event feedback in the Amazon
   * Cognito console, this value is Admin.
   */
  provider: string;
  /** The date that you or your user submitted the feedback. */
  feedbackDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventFeedbackTypeSchema: Schema<EventFeedbackType> = s.object<EventFeedbackType>(
  {
    feedbackValue: feedbackValueSchema,
    provider: s.string(),
    feedbackDate: s.optional(s.dateTime()),
    _keysMap: {
      feedbackValue: "FeedbackValue",
      provider: "Provider",
      feedbackDate: "FeedbackDate",
    },
  },
  { additionalProperties: s.json() },
);
