import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The role of the user pool replica that determines which API operations are enabled. PRIMARY The
 * primary replica supports all end user and administrator operations. SECONDARY The secondary
 * replica supports a limited set of end user and administrator operations. Generally, only
 * administrator operations that set configurations specific to the replica, and only end-user
 * operations that do not create or change attributes of a user are supported.
 */
export const Role = {
  Primary: "PRIMARY",
  Secondary: "SECONDARY",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);
