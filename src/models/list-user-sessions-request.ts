import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUserSessionsRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the user whose sessions you want to list.
   * Amazon Cognito derives the user pool and username from this token.
   */
  accessToken: string;
  /**
   * A pagination token that Amazon Cognito returned in a previous response. Use this value to
   * retrieve the next page of results if a NextToken was included in a prior response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserSessionsRequestSchema: Schema<ListUserSessionsRequest> =
  s.object<ListUserSessionsRequest>(
    {
      accessToken: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accessToken: "AccessToken",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
