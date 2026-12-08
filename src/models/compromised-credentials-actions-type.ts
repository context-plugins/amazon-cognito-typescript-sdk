import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventActionCompromisedCredentialsActionsTypeSchema,
  type EventActionCompromisedCredentialsActionsType,
} from "./event-action-compromised-credentials-actions-type.js";

export type CompromisedCredentialsActionsType = {
  /** The action that Amazon Cognito takes when it detects compromised credentials. */
  eventAction: EventActionCompromisedCredentialsActionsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compromisedCredentialsActionsTypeSchema: Schema<CompromisedCredentialsActionsType> =
  s.object<CompromisedCredentialsActionsType>(
    {
      eventAction: eventActionCompromisedCredentialsActionsTypeSchema,
      _keysMap: {
        eventAction: "EventAction",
      },
    },
    { additionalProperties: s.json() },
  );
