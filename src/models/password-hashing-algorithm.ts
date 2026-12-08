import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The password hashing algorithm used to generate the hashes in the CSV file for this import job.
 * Valid values: BCRYPT | SCRYPT | ARGON2ID | PBKDF2_SHA256
 */
export const PasswordHashingAlgorithm = {
  Bcrypt: "BCRYPT",
  Scrypt: "SCRYPT",
  Argon2Id: "ARGON2ID",
  Pbkdf2Sha256: "PBKDF2_SHA256",
} as const;
export type PasswordHashingAlgorithm =
  | (typeof PasswordHashingAlgorithm)[keyof typeof PasswordHashingAlgorithm]
  | (string & {});

export const passwordHashingAlgorithmSchema: EnumSchema<PasswordHashingAlgorithm> =
  s.enumOf<PasswordHashingAlgorithm>(PasswordHashingAlgorithm);
