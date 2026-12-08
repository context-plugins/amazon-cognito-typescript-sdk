import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type GetGroupResponse = {
  group?: GroupType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupResponseSchema: Schema<GetGroupResponse> = s.object<GetGroupResponse>(
  {
    group: s.optional(s.lazy(() => groupTypeSchema)),
    _keysMap: {
      group: "Group",
    },
  },
  { additionalProperties: s.json() },
);
