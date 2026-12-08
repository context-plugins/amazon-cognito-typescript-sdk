import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The user pool status. */
export const StatusUserPoolDescriptionType = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type StatusUserPoolDescriptionType =
  | (typeof StatusUserPoolDescriptionType)[keyof typeof StatusUserPoolDescriptionType]
  | (string & {});

export const statusUserPoolDescriptionTypeSchema: EnumSchema<StatusUserPoolDescriptionType> =
  s.enumOf<StatusUserPoolDescriptionType>(StatusUserPoolDescriptionType);
