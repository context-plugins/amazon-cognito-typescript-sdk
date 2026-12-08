import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetSchema, type Dataset } from "./dataset.js";

export type DeleteDatasetResponse = {
  dataset?: Dataset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDatasetResponseSchema: Schema<DeleteDatasetResponse> = s.object<DeleteDatasetResponse>(
  {
    dataset: s.optional(s.lazy(() => datasetSchema)),
    _keysMap: {
      dataset: "Dataset",
    },
  },
  { additionalProperties: s.json() },
);
