import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The domain status. */
export const StatusDomainDescriptionType = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type StatusDomainDescriptionType =
  | (typeof StatusDomainDescriptionType)[keyof typeof StatusDomainDescriptionType]
  | (string & {});

export const statusDomainDescriptionTypeSchema: EnumSchema<StatusDomainDescriptionType> =
  s.enumOf<StatusDomainDescriptionType>(StatusDomainDescriptionType);
