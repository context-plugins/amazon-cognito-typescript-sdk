import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitDefinitionTypeSchema, type LimitDefinitionType } from "./limit-definition-type.js";

export type GetProvisionedLimitRequest = {
  limitDefinition: LimitDefinitionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProvisionedLimitRequestSchema: Schema<GetProvisionedLimitRequest> =
  s.object<GetProvisionedLimitRequest>(
    {
      limitDefinition: limitDefinitionTypeSchema,
      _keysMap: {
        limitDefinition: "LimitDefinition",
      },
    },
    { additionalProperties: s.json() },
  );
