import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userImportJobTypeSchema, type UserImportJobType } from "./user-import-job-type.js";

export type ListUserImportJobsResponse = {
  /**
   * An array of user import jobs from the requested user pool. For each, the response includes
   * logging destination, status, and the Amazon S3 pre-signed URL for CSV upload.
   */
  userImportJobs?: UserImportJobType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  paginationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserImportJobsResponseSchema: Schema<ListUserImportJobsResponse> =
  s.object<ListUserImportJobsResponse>(
    {
      userImportJobs: s.optional(s.array(s.lazy(() => userImportJobTypeSchema))),
      paginationToken: s.optional(s.string()),
      _keysMap: {
        userImportJobs: "UserImportJobs",
        paginationToken: "PaginationToken",
      },
    },
    { additionalProperties: s.json() },
  );
