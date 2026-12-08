import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This parameter is no longer used. */
export const StatusUserPoolType = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type StatusUserPoolType = (typeof StatusUserPoolType)[keyof typeof StatusUserPoolType] | (string & {});

export const statusUserPoolTypeSchema: EnumSchema<StatusUserPoolType> =
  s.enumOf<StatusUserPoolType>(StatusUserPoolType);
