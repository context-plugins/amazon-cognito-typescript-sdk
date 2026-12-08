import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption key used for the user pool. AWS_OWNED_KEY A key owned by Amazon Web
 * Services in Key Management Service. CUSTOMER_MANAGED_KEY A key managed by the customer in Key
 * Management Service. You must use a multi-region key to enable multi-region replication for a user
 * pool.
 */
export const KeyType = {
  AwsOwnedKey: "AWS_OWNED_KEY",
  CustomerManagedKey: "CUSTOMER_MANAGED_KEY",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);
