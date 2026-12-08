import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTypeSchema, type DeviceType } from "./device-type.js";

export type AdminListDevicesResponse = {
  /**
   * An array of devices and their information. Each entry that's returned includes device
   * information, last-accessed and created dates, and the device key.
   */
  devices?: DeviceType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  paginationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminListDevicesResponseSchema: Schema<AdminListDevicesResponse> =
  s.object<AdminListDevicesResponse>(
    {
      devices: s.optional(s.array(s.lazy(() => deviceTypeSchema))),
      paginationToken: s.optional(s.string()),
      _keysMap: {
        devices: "Devices",
        paginationToken: "PaginationToken",
      },
    },
    { additionalProperties: s.json() },
  );
