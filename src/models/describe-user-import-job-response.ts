import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userImportJobTypeSchema, type UserImportJobType } from "./user-import-job-type.js";

export type DescribeUserImportJobResponse = {
  userImportJob?: UserImportJobType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserImportJobResponseSchema: Schema<DescribeUserImportJobResponse> =
  s.object<DescribeUserImportJobResponse>(
    {
      userImportJob: s.optional(s.lazy(() => userImportJobTypeSchema)),
      _keysMap: {
        userImportJob: "UserImportJob",
      },
    },
    { additionalProperties: s.json() },
  );
