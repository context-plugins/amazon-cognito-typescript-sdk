import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitTypeSchema, type LimitType } from "./limit-type.js";

export type GetProvisionedLimitResponse = {
  limit: LimitType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProvisionedLimitResponseSchema: Schema<GetProvisionedLimitResponse> =
  s.object<GetProvisionedLimitResponse>(
    {
      limit: limitTypeSchema,
      _keysMap: {
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
