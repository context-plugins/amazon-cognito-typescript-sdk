import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCsvHeaderResponse = {
  /** The ID of the requested user pool. */
  userPoolId?: string;
  /**
   * A comma-separated list of attributes from your user pool. Save this output to a .csv file and
   * populate it with the attributes of the users that you want to import.
   */
  csvHeader?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCsvHeaderResponseSchema: Schema<GetCsvHeaderResponse> = s.object<GetCsvHeaderResponse>(
  {
    userPoolId: s.optional(s.string()),
    csvHeader: s.optional(s.array(s.string())),
    _keysMap: {
      userPoolId: "UserPoolId",
      csvHeader: "CSVHeader",
    },
  },
  { additionalProperties: s.json() },
);
