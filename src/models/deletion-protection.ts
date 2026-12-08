import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When active, DeletionProtection prevents accidental deletion of your user pool. Before you can
 * delete a user pool that you have protected against deletion, you must deactivate this feature.
 * When you try to delete a protected user pool in a DeleteUserPool API request, Amazon Cognito
 * returns an InvalidParameterException error. To delete a protected user pool, send a new
 * DeleteUserPool request after you deactivate deletion protection in an UpdateUserPool API request.
 */
export const DeletionProtection = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type DeletionProtection = (typeof DeletionProtection)[keyof typeof DeletionProtection] | (string & {});

export const deletionProtectionSchema: EnumSchema<DeletionProtection> =
  s.enumOf<DeletionProtection>(DeletionProtection);
