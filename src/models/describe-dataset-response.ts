import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetSchema, type Dataset } from "./dataset.js";

export type DescribeDatasetResponse = {
  dataset?: Dataset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDatasetResponseSchema: Schema<DescribeDatasetResponse> =
  s.object<DescribeDatasetResponse>(
    {
      dataset: s.optional(s.lazy(() => datasetSchema)),
      _keysMap: {
        dataset: "Dataset",
      },
    },
    { additionalProperties: s.json() },
  );
