import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX). */
export const Platform = {
  Apns: "APNS",
  ApnsSandbox: "APNS_SANDBOX",
  Gcm: "GCM",
  Adm: "ADM",
} as const;
export type Platform = (typeof Platform)[keyof typeof Platform] | (string & {});

export const platformSchema: EnumSchema<Platform> = s.enumOf<Platform>(Platform);
