import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpHeader = {
  /** The header name. */
  headerName?: string;
  /** The header value. */
  headerValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpHeaderSchema: Schema<HttpHeader> = s.object<HttpHeader>(
  {
    headerName: s.optional(s.string()),
    headerValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
