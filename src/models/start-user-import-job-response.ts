import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userImportJobTypeSchema, type UserImportJobType } from "./user-import-job-type.js";

export type StartUserImportJobResponse = {
  userImportJob?: UserImportJobType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startUserImportJobResponseSchema: Schema<StartUserImportJobResponse> =
  s.object<StartUserImportJobResponse>(
    {
      userImportJob: s.optional(s.lazy(() => userImportJobTypeSchema)),
      _keysMap: {
        userImportJob: "UserImportJob",
      },
    },
    { additionalProperties: s.json() },
  );
