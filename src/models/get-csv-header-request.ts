import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCsvHeaderRequest = {
  /** The ID of the user pool that you want to import users into. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCsvHeaderRequestSchema: Schema<GetCsvHeaderRequest> = s.object<GetCsvHeaderRequest>(
  {
    userPoolId: s.string(),
    _keysMap: {
      userPoolId: "UserPoolId",
    },
  },
  { additionalProperties: s.json() },
);
