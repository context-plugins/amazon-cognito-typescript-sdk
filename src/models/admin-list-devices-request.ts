import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminListDevicesRequest = {
  /** The ID of the user pool where the device owner is a user. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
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

export const adminListDevicesRequestSchema: Schema<AdminListDevicesRequest> =
  s.object<AdminListDevicesRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      limit: s.optional(s.int()),
      paginationToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        limit: "Limit",
        paginationToken: "PaginationToken",
      },
    },
    { additionalProperties: s.json() },
  );
