import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpHeaderSchema, type HttpHeader } from "./http-header.js";

export type ContextDataType = {
  /** The source IP address of your user's device. */
  ipAddress: string;
  /** The name of your application's service endpoint. */
  serverName: string;
  /** The path of your application's service endpoint. */
  serverPath: string;
  /** The HTTP headers from your user's authentication request. */
  httpHeaders: HttpHeader[];
  /**
   * Encoded device-fingerprint details that your app collected with the Amazon Cognito context data
   * collection library. For more information, see Adding user device and session data to API
   * requests.
   */
  encodedData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contextDataTypeSchema: Schema<ContextDataType> = s.object<ContextDataType>(
  {
    ipAddress: s.string(),
    serverName: s.string(),
    serverPath: s.string(),
    httpHeaders: s.array(s.lazy(() => httpHeaderSchema)),
    encodedData: s.optional(s.string()),
    _keysMap: {
      ipAddress: "IpAddress",
      serverName: "ServerName",
      serverPath: "ServerPath",
      httpHeaders: "HttpHeaders",
      encodedData: "EncodedData",
    },
  },
  { additionalProperties: s.json() },
);
