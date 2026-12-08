import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountTakeoverActionsTypeSchema,
  type AccountTakeoverActionsType,
} from "./account-takeover-actions-type.js";
import { notifyConfigurationTypeSchema, type NotifyConfigurationType } from "./notify-configuration-type.js";

export type AccountTakeoverRiskConfigurationType = {
  notifyConfiguration?: NotifyConfigurationType;
  actions: AccountTakeoverActionsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountTakeoverRiskConfigurationTypeSchema: Schema<AccountTakeoverRiskConfigurationType> =
  s.object<AccountTakeoverRiskConfigurationType>(
    {
      notifyConfiguration: s.optional(s.lazy(() => notifyConfigurationTypeSchema)),
      actions: accountTakeoverActionsTypeSchema,
      _keysMap: {
        notifyConfiguration: "NotifyConfiguration",
        actions: "Actions",
      },
    },
    { additionalProperties: s.json() },
  );
