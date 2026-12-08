import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termsDescriptionTypeSchema, type TermsDescriptionType } from "./terms-description-type.js";

export type ListTermsResponse = {
  /**
   * A summary of the requested terms documents. Includes unique identifiers for later changes to
   * the terms documents.
   */
  terms: TermsDescriptionType[];
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTermsResponseSchema: Schema<ListTermsResponse> = s.object<ListTermsResponse>(
  {
    terms: s.array(s.lazy(() => termsDescriptionTypeSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      terms: "Terms",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
