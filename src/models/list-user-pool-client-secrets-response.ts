import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretDescriptorTypeSchema,
  type ClientSecretDescriptorType,
} from "./client-secret-descriptor-type.js";

export type ListUserPoolClientSecretsResponse = {
  /**
   * A list of client secret descriptors containing the identifier and creation date for each
   * secret. For security reasons, the response never reveals the actual secret value in
   * ClientSecretValue.
   */
  clientSecrets?: ClientSecretDescriptorType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolClientSecretsResponseSchema: Schema<ListUserPoolClientSecretsResponse> =
  s.object<ListUserPoolClientSecretsResponse>(
    {
      clientSecrets: s.optional(s.array(s.lazy(() => clientSecretDescriptorTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clientSecrets: "ClientSecrets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
