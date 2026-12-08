import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceServerTypeSchema, type ResourceServerType } from "./resource-server-type.js";

export type UpdateResourceServerResponse = {
  resourceServer: ResourceServerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateResourceServerResponseSchema: Schema<UpdateResourceServerResponse> =
  s.object<UpdateResourceServerResponse>(
    {
      resourceServer: resourceServerTypeSchema,
      _keysMap: {
        resourceServer: "ResourceServer",
      },
    },
    { additionalProperties: s.json() },
  );
