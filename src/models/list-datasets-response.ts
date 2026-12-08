import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetSchema, type Dataset } from "./dataset.js";

export type ListDatasetsResponse = {
  /** A set of datasets. */
  datasets?: Dataset[];
  /** Number of datasets returned. */
  count?: number;
  /** A pagination token for obtaining the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetsResponseSchema: Schema<ListDatasetsResponse> = s.object<ListDatasetsResponse>(
  {
    datasets: s.optional(s.array(s.lazy(() => datasetSchema))),
    count: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      datasets: "Datasets",
      count: "Count",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
