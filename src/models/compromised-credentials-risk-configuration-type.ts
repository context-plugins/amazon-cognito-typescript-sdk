import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compromisedCredentialsActionsTypeSchema,
  type CompromisedCredentialsActionsType,
} from "./compromised-credentials-actions-type.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type CompromisedCredentialsRiskConfigurationType = {
  /**
   * Settings for the sign-in activity where you want to configure compromised-credentials actions.
   * Defaults to all events.
   */
  eventFilter?: EventFilter[];
  actions: CompromisedCredentialsActionsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compromisedCredentialsRiskConfigurationTypeSchema: Schema<CompromisedCredentialsRiskConfigurationType> =
  s.object<CompromisedCredentialsRiskConfigurationType>(
    {
      eventFilter: s.optional(s.array(s.lazy(() => eventFilterSchema))),
      actions: compromisedCredentialsActionsTypeSchema,
      _keysMap: {
        eventFilter: "EventFilter",
        actions: "Actions",
      },
    },
    { additionalProperties: s.json() },
  );
