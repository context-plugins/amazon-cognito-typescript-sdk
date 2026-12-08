import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type UnprocessedIdentityId = {
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /** The error code indicating the type of error that occurred. */
  errorCode?: ErrorCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedIdentityIdSchema: Schema<UnprocessedIdentityId> = s.object<UnprocessedIdentityId>(
  {
    identityId: s.optional(s.string()),
    errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    _keysMap: {
      identityId: "IdentityId",
      errorCode: "ErrorCode",
    },
  },
  { additionalProperties: s.json() },
);
