import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountTakeoverActionTypeSchema,
  type AccountTakeoverActionType,
} from "./account-takeover-action-type.js";

export type AccountTakeoverActionsType = {
  lowAction?: AccountTakeoverActionType;
  mediumAction?: AccountTakeoverActionType;
  highAction?: AccountTakeoverActionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountTakeoverActionsTypeSchema: Schema<AccountTakeoverActionsType> =
  s.object<AccountTakeoverActionsType>(
    {
      lowAction: s.optional(s.lazy(() => accountTakeoverActionTypeSchema)),
      mediumAction: s.optional(s.lazy(() => accountTakeoverActionTypeSchema)),
      highAction: s.optional(s.lazy(() => accountTakeoverActionTypeSchema)),
      _keysMap: {
        lowAction: "LowAction",
        mediumAction: "MediumAction",
        highAction: "HighAction",
      },
    },
    { additionalProperties: s.json() },
  );
