import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaConfigTypeSchema, type LambdaConfigType } from "./lambda-config-type.js";
import {
  statusUserPoolDescriptionTypeSchema,
  type StatusUserPoolDescriptionType,
} from "./status-user-pool-description-type.js";

export type UserPoolDescriptionType = {
  /** The user pool ID. */
  id?: string;
  /** The user pool name. */
  name?: string;
  lambdaConfig?: LambdaConfigType;
  /** The user pool status. */
  status?: StatusUserPoolDescriptionType;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** A list of Amazon Web Services Regions where replicas of this user pool exist. */
  replicaRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolDescriptionTypeSchema: Schema<UserPoolDescriptionType> =
  s.object<UserPoolDescriptionType>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      lambdaConfig: s.optional(s.lazy(() => lambdaConfigTypeSchema)),
      status: s.optional(s.lazy(() => statusUserPoolDescriptionTypeSchema)),
      lastModifiedDate: s.optional(s.dateTime()),
      creationDate: s.optional(s.dateTime()),
      replicaRegions: s.optional(s.array(s.string())),
      _keysMap: {
        id: "Id",
        name: "Name",
        lambdaConfig: "LambdaConfig",
        status: "Status",
        lastModifiedDate: "LastModifiedDate",
        creationDate: "CreationDate",
        replicaRegions: "ReplicaRegions",
      },
    },
    { additionalProperties: s.json() },
  );
