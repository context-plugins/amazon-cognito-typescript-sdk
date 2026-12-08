import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that Amazon Cognito takes when it detects compromised credentials. */
export const EventActionCompromisedCredentialsActionsType = {
  Block: "BLOCK",
  NoAction: "NO_ACTION",
} as const;
export type EventActionCompromisedCredentialsActionsType =
  | (typeof EventActionCompromisedCredentialsActionsType)[keyof typeof EventActionCompromisedCredentialsActionsType]
  | (string & {});

export const eventActionCompromisedCredentialsActionsTypeSchema: EnumSchema<EventActionCompromisedCredentialsActionsType> =
  s.enumOf<EventActionCompromisedCredentialsActionsType>(EventActionCompromisedCredentialsActionsType);
