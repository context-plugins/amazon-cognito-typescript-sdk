import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitDefinitionTypeSchema, type LimitDefinitionType } from "./limit-definition-type.js";

export type UpdateProvisionedLimitRequest = {
  limitDefinition: LimitDefinitionType;
  /** The provisioned rate to set, in requests per second (RPS). */
  requestedLimitValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProvisionedLimitRequestSchema: Schema<UpdateProvisionedLimitRequest> =
  s.object<UpdateProvisionedLimitRequest>(
    {
      limitDefinition: limitDefinitionTypeSchema,
      requestedLimitValue: s.int(),
      _keysMap: {
        limitDefinition: "LimitDefinition",
        requestedLimitValue: "RequestedLimitValue",
      },
    },
    { additionalProperties: s.json() },
  );
