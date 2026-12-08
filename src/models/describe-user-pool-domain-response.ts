import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainDescriptionTypeSchema, type DomainDescriptionType } from "./domain-description-type.js";

export type DescribeUserPoolDomainResponse = {
  domainDescription?: DomainDescriptionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserPoolDomainResponseSchema: Schema<DescribeUserPoolDomainResponse> =
  s.object<DescribeUserPoolDomainResponse>(
    {
      domainDescription: s.optional(s.lazy(() => domainDescriptionTypeSchema)),
      _keysMap: {
        domainDescription: "DomainDescription",
      },
    },
    { additionalProperties: s.json() },
  );
