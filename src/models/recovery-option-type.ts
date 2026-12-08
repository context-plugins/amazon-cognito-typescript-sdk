import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type RecoveryOptionType = {
  /**
   * Your priority preference for using the specified attribute in account recovery. The highest
   * priority is 1.
   */
  priority: number;
  /** The recovery method that this object sets a recovery option for. */
  name: Name;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recoveryOptionTypeSchema: Schema<RecoveryOptionType> = s.object<RecoveryOptionType>(
  {
    priority: s.int(),
    name: nameSchema,
    _keysMap: {
      priority: "Priority",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
