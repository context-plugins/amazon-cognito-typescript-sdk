import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerDescriptionSchema, type ProviderDescription } from "./provider-description.js";

export type ListIdentityProvidersResponse = {
  /**
   * An array of the IdPs in your user pool. For each, the response includes identifiers, the IdP
   * name and type, and trust-relationship details like the issuer URL.
   */
  providers: ProviderDescription[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityProvidersResponseSchema: Schema<ListIdentityProvidersResponse> =
  s.object<ListIdentityProvidersResponse>(
    {
      providers: s.array(s.lazy(() => providerDescriptionSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        providers: "Providers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
