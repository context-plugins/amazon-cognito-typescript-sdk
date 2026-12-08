import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userPoolClientDescriptionSchema,
  type UserPoolClientDescription,
} from "./user-pool-client-description.js";

export type ListUserPoolClientsResponse = {
  /** An array of app clients and their details. Includes app client ID and name. */
  userPoolClients?: UserPoolClientDescription[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolClientsResponseSchema: Schema<ListUserPoolClientsResponse> =
  s.object<ListUserPoolClientsResponse>(
    {
      userPoolClients: s.optional(s.array(s.lazy(() => userPoolClientDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolClients: "UserPoolClients",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
