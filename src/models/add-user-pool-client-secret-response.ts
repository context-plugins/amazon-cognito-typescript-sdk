import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretDescriptorTypeSchema,
  type ClientSecretDescriptorType,
} from "./client-secret-descriptor-type.js";

export type AddUserPoolClientSecretResponse = {
  clientSecretDescriptor?: ClientSecretDescriptorType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addUserPoolClientSecretResponseSchema: Schema<AddUserPoolClientSecretResponse> =
  s.object<AddUserPoolClientSecretResponse>(
    {
      clientSecretDescriptor: s.optional(s.lazy(() => clientSecretDescriptorTypeSchema)),
      _keysMap: {
        clientSecretDescriptor: "ClientSecretDescriptor",
      },
    },
    { additionalProperties: s.json() },
  );
