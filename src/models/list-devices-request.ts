import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDevicesRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** The maximum number of devices that you want Amazon Cognito to return in the response. */
  limit?: number;
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  paginationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicesRequestSchema: Schema<ListDevicesRequest> = s.object<ListDevicesRequest>(
  {
    accessToken: s.string(),
    limit: s.optional(s.int()),
    paginationToken: s.optional(s.string()),
    _keysMap: {
      accessToken: "AccessToken",
      limit: "Limit",
      paginationToken: "PaginationToken",
    },
  },
  { additionalProperties: s.json() },
);
