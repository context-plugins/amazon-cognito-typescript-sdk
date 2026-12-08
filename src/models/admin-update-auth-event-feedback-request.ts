import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedbackValueSchema, type FeedbackValue } from "./feedback-value.js";

export type AdminUpdateAuthEventFeedbackRequest = {
  /** The ID of the user pool where you want to submit authentication-event feedback. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** The ID of the threat protection authentication event that you want to update. */
  eventId: string;
  /**
   * Your feedback to the authentication event. When you provide a FeedbackValue value of valid, you
   * tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level
   * of risk. When you provide a FeedbackValue value of invalid, you tell Amazon Cognito that you
   * don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough
   * risk level.
   */
  feedbackValue: FeedbackValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminUpdateAuthEventFeedbackRequestSchema: Schema<AdminUpdateAuthEventFeedbackRequest> =
  s.object<AdminUpdateAuthEventFeedbackRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      eventId: s.string(),
      feedbackValue: feedbackValueSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        eventId: "EventId",
        feedbackValue: "FeedbackValue",
      },
    },
    { additionalProperties: s.json() },
  );
