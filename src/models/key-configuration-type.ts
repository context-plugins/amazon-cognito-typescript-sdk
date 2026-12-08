import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type KeyConfigurationType = {
  /**
   * The type of encryption key used for the user pool. AWS_OWNED_KEY A key owned by Amazon Web
   * Services in Key Management Service. CUSTOMER_MANAGED_KEY A key managed by the customer in Key
   * Management Service. You must use a multi-region key to enable multi-region replication for a
   * user pool.
   */
  keyType?: KeyType;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used for encryption. If not specified, Amazon Web
   * Services managed keys are used.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyConfigurationTypeSchema: Schema<KeyConfigurationType> = s.object<KeyConfigurationType>(
  {
    keyType: s.optional(s.lazy(() => keyTypeSchema)),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      keyType: "KeyType",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
