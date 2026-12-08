import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceServerTypeSchema, type ResourceServerType } from "./resource-server-type.js";

export type ListResourceServersResponse = {
  /**
   * An array of resource servers and the details of their configuration. For each, the response
   * includes names, identifiers, and custom scopes.
   */
  resourceServers: ResourceServerType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceServersResponseSchema: Schema<ListResourceServersResponse> =
  s.object<ListResourceServersResponse>(
    {
      resourceServers: s.array(s.lazy(() => resourceServerTypeSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceServers: "ResourceServers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
