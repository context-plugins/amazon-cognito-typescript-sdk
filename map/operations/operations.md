<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 75 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### adminAddUserToGroup2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminAddUserToGroup2(request: Operations.AdminAddUserToGroup2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminAddUserToGroup2Error>`
- **Wire**: `POST /#AdminAddUserToGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminAddUserToGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminAddUserToGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminAddUserToGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminAddUserToGroup` | `xAmzTargetAdminAddUserToGroupSchema` | `src/models/xamz-target-admin-add-user-to-group.ts` |

### adminConfirmSignUp2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminConfirmSignUp2(request: Operations.AdminConfirmSignUp2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminConfirmSignUp2Error>`
- **Wire**: `POST /#AdminConfirmSignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminConfirmSignUp2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminConfirmSignUp2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminConfirmSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminConfirmSignUp` | `xAmzTargetAdminConfirmSignUpSchema` | `src/models/xamz-target-admin-confirm-sign-up.ts` |

### adminCreateUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminCreateUser2(request: Operations.AdminCreateUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminCreateUser2Error>`
- **Wire**: `POST /#AdminCreateUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminCreateUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminCreateUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminCreateUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminCreateUser` | `xAmzTargetAdminCreateUserSchema` | `src/models/xamz-target-admin-create-user.ts` |

### adminDeleteSoftwareToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDeleteSoftwareToken(request: Operations.AdminDeleteSoftwareTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AdminDeleteSoftwareTokenError>`
- **Wire**: `POST /#AdminDeleteSoftwareToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminDeleteSoftwareTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminDeleteSoftwareTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDeleteSoftwareToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDeleteSoftwareToken` | `xAmzTargetAdminDeleteSoftwareTokenSchema` | `src/models/xamz-target-admin-delete-software-token.ts` |

### adminDeleteUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDeleteUser2(request: Operations.AdminDeleteUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminDeleteUser2Error>`
- **Wire**: `POST /#AdminDeleteUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminDeleteUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminDeleteUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDeleteUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDeleteUser` | `xAmzTargetAdminDeleteUserSchema` | `src/models/xamz-target-admin-delete-user.ts` |

### adminDeleteUserAttributes2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDeleteUserAttributes2(request: Operations.AdminDeleteUserAttributes2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminDeleteUserAttributes2Error>`
- **Wire**: `POST /#AdminDeleteUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminDeleteUserAttributes2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminDeleteUserAttributes2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDeleteUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDeleteUserAttributes` | `xAmzTargetAdminDeleteUserAttributesSchema` | `src/models/xamz-target-admin-delete-user-attributes.ts` |

### adminDisableProviderForUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDisableProviderForUser2(request: Operations.AdminDisableProviderForUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminDisableProviderForUser2Error>`
- **Wire**: `POST /#AdminDisableProviderForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminDisableProviderForUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminDisableProviderForUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDisableProviderForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDisableProviderForUser` | `xAmzTargetAdminDisableProviderForUserSchema` | `src/models/xamz-target-admin-disable-provider-for-user.ts` |

### adminDisableUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDisableUser2(request: Operations.AdminDisableUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminDisableUser2Error>`
- **Wire**: `POST /#AdminDisableUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminDisableUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminDisableUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDisableUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDisableUser` | `xAmzTargetAdminDisableUserSchema` | `src/models/xamz-target-admin-disable-user.ts` |

### adminEnableUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminEnableUser2(request: Operations.AdminEnableUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminEnableUser2Error>`
- **Wire**: `POST /#AdminEnableUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminEnableUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminEnableUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminEnableUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminEnableUser` | `xAmzTargetAdminEnableUserSchema` | `src/models/xamz-target-admin-enable-user.ts` |

### adminForgetDevice2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminForgetDevice2(request: Operations.AdminForgetDevice2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminForgetDevice2Error>`
- **Wire**: `POST /#AdminForgetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminForgetDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminForgetDevice2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminForgetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminForgetDevice` | `xAmzTargetAdminForgetDeviceSchema` | `src/models/xamz-target-admin-forget-device.ts` |

### adminGetDevice2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminGetDevice2(request: Operations.AdminGetDevice2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminGetDevice2Error>`
- **Wire**: `POST /#AdminGetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminGetDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminGetDevice2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminGetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminGetDevice` | `xAmzTargetAdminGetDeviceSchema` | `src/models/xamz-target-admin-get-device.ts` |

### adminGetUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminGetUser2(request: Operations.AdminGetUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminGetUser2Error>`
- **Wire**: `POST /#AdminGetUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminGetUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminGetUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminGetUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminGetUser` | `xAmzTargetAdminGetUserSchema` | `src/models/xamz-target-admin-get-user.ts` |

### adminGetUserAuthFactors

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminGetUserAuthFactors(request: Operations.AdminGetUserAuthFactorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AdminGetUserAuthFactorsError>`
- **Wire**: `POST /#AdminGetUserAuthFactors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminGetUserAuthFactorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminGetUserAuthFactorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminGetUserAuthFactors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminGetUserAuthFactors` | `xAmzTargetAdminGetUserAuthFactorsSchema` | `src/models/xamz-target-admin-get-user-auth-factors.ts` |

### adminInitiateAuth2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminInitiateAuth2(request: Operations.AdminInitiateAuth2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminInitiateAuth2Error>`
- **Wire**: `POST /#AdminInitiateAuth`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminInitiateAuth2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminInitiateAuth2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminInitiateAuth` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminInitiateAuth` | `xAmzTargetAdminInitiateAuthSchema` | `src/models/xamz-target-admin-initiate-auth.ts` |

### adminLinkProviderForUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminLinkProviderForUser2(request: Operations.AdminLinkProviderForUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminLinkProviderForUser2Error>`
- **Wire**: `POST /#AdminLinkProviderForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminLinkProviderForUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminLinkProviderForUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminLinkProviderForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminLinkProviderForUser` | `xAmzTargetAdminLinkProviderForUserSchema` | `src/models/xamz-target-admin-link-provider-for-user.ts` |

### adminListDevices2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListDevices2(request: Operations.AdminListDevices2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminListDevices2Error>`
- **Wire**: `POST /#AdminListDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminListDevices2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminListDevices2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListDevices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListDevices` | `xAmzTargetAdminListDevicesSchema` | `src/models/xamz-target-admin-list-devices.ts` |

### adminListGroupsForUser2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListGroupsForUser2(request: Operations.AdminListGroupsForUser2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminListGroupsForUser2Error>`
- **Wire**: `POST /#AdminListGroupsForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminListGroupsForUser2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminListGroupsForUser2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListGroupsForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListGroupsForUser` | `xAmzTargetAdminListGroupsForUserSchema` | `src/models/xamz-target-admin-list-groups-for-user.ts` |

### adminListUserAuthEvents2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListUserAuthEvents2(request: Operations.AdminListUserAuthEvents2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminListUserAuthEvents2Error>`
- **Wire**: `POST /#AdminListUserAuthEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminListUserAuthEvents2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminListUserAuthEvents2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListUserAuthEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListUserAuthEvents` | `xAmzTargetAdminListUserAuthEventsSchema` | `src/models/xamz-target-admin-list-user-auth-events.ts` |

### adminListUserSessions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListUserSessions(request: Operations.AdminListUserSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AdminListUserSessionsError>`
- **Wire**: `POST /#AdminListUserSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminListUserSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminListUserSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListUserSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListUserSessions` | `xAmzTargetAdminListUserSessionsSchema` | `src/models/xamz-target-admin-list-user-sessions.ts` |

### adminRemoveUserFromGroup2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminRemoveUserFromGroup2(request: Operations.AdminRemoveUserFromGroup2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminRemoveUserFromGroup2Error>`
- **Wire**: `POST /#AdminRemoveUserFromGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminRemoveUserFromGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminRemoveUserFromGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminRemoveUserFromGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminRemoveUserFromGroup` | `xAmzTargetAdminRemoveUserFromGroupSchema` | `src/models/xamz-target-admin-remove-user-from-group.ts` |

### adminResetUserPassword2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminResetUserPassword2(request: Operations.AdminResetUserPassword2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminResetUserPassword2Error>`
- **Wire**: `POST /#AdminResetUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminResetUserPassword2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminResetUserPassword2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminResetUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminResetUserPassword` | `xAmzTargetAdminResetUserPasswordSchema` | `src/models/xamz-target-admin-reset-user-password.ts` |

### adminRespondToAuthChallenge2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminRespondToAuthChallenge2(request: Operations.AdminRespondToAuthChallenge2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminRespondToAuthChallenge2Error>`
- **Wire**: `POST /#AdminRespondToAuthChallenge`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminRespondToAuthChallenge2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminRespondToAuthChallenge2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminRespondToAuthChallenge` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminRespondToAuthChallenge` | `xAmzTargetAdminRespondToAuthChallengeSchema` | `src/models/xamz-target-admin-respond-to-auth-challenge.ts` |

### adminRevokeUserSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminRevokeUserSession(request: Operations.AdminRevokeUserSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AdminRevokeUserSessionError>`
- **Wire**: `POST /#AdminRevokeUserSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminRevokeUserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminRevokeUserSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminRevokeUserSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminRevokeUserSession` | `xAmzTargetAdminRevokeUserSessionSchema` | `src/models/xamz-target-admin-revoke-user-session.ts` |

### adminSetUserMfaPreference2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserMfaPreference2(request: Operations.AdminSetUserMfaPreference2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminSetUserMfaPreference2Error>`
- **Wire**: `POST /#AdminSetUserMFAPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminSetUserMfaPreference2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminSetUserMfaPreference2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserMfaPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserMfaPreference` | `xAmzTargetAdminSetUserMfaPreferenceSchema` | `src/models/xamz-target-admin-set-user-mfa-preference.ts` |

### adminSetUserPassword2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserPassword2(request: Operations.AdminSetUserPassword2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminSetUserPassword2Error>`
- **Wire**: `POST /#AdminSetUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminSetUserPassword2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminSetUserPassword2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserPassword` | `xAmzTargetAdminSetUserPasswordSchema` | `src/models/xamz-target-admin-set-user-password.ts` |

### adminSetUserSettings2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserSettings2(request: Operations.AdminSetUserSettings2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminSetUserSettings2Error>`
- **Wire**: `POST /#AdminSetUserSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminSetUserSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminSetUserSettings2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserSettings` | `xAmzTargetAdminSetUserSettingsSchema` | `src/models/xamz-target-admin-set-user-settings.ts` |

### adminUpdateAuthEventFeedback2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateAuthEventFeedback2(request: Operations.AdminUpdateAuthEventFeedback2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminUpdateAuthEventFeedback2Error>`
- **Wire**: `POST /#AdminUpdateAuthEventFeedback`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminUpdateAuthEventFeedback2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminUpdateAuthEventFeedback2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateAuthEventFeedback` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateAuthEventFeedback` | `xAmzTargetAdminUpdateAuthEventFeedbackSchema` | `src/models/xamz-target-admin-update-auth-event-feedback.ts` |

### adminUpdateDeviceStatus2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateDeviceStatus2(request: Operations.AdminUpdateDeviceStatus2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminUpdateDeviceStatus2Error>`
- **Wire**: `POST /#AdminUpdateDeviceStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminUpdateDeviceStatus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminUpdateDeviceStatus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateDeviceStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateDeviceStatus` | `xAmzTargetAdminUpdateDeviceStatusSchema` | `src/models/xamz-target-admin-update-device-status.ts` |

### adminUpdateUserAttributes2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateUserAttributes2(request: Operations.AdminUpdateUserAttributes2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminUpdateUserAttributes2Error>`
- **Wire**: `POST /#AdminUpdateUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminUpdateUserAttributes2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminUpdateUserAttributes2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateUserAttributes` | `xAmzTargetAdminUpdateUserAttributesSchema` | `src/models/xamz-target-admin-update-user-attributes.ts` |

### adminUserGlobalSignOut2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUserGlobalSignOut2(request: Operations.AdminUserGlobalSignOut2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AdminUserGlobalSignOut2Error>`
- **Wire**: `POST /#AdminUserGlobalSignOut`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.AdminUserGlobalSignOut2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AdminUserGlobalSignOut2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUserGlobalSignOut` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUserGlobalSignOut` | `xAmzTargetAdminUserGlobalSignOutSchema` | `src/models/xamz-target-admin-user-global-sign-out.ts` |

### bulkPublish

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `bulkPublish(request: Operations.BulkPublishRequest, options?: RequestOptions): ApiPromise<BulkPublishResponse, Operations.BulkPublishError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/bulkpublish`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BulkPublishResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.BulkPublishError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"alreadyStreamedException"` [400] `AlreadyStreamedException` · `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BulkPublishRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BulkPublishResponse` | `bulkPublishResponseSchema` | `src/models/bulk-publish-response.ts` |
| `AlreadyStreamedException` | `alreadyStreamedExceptionSchema` | `src/models/already-streamed-exception.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |

### changePassword2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `changePassword2(request: Operations.ChangePassword2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ChangePassword2Error>`
- **Wire**: `POST /#ChangePassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ChangePassword2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ChangePassword2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetChangePassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetChangePassword` | `xAmzTargetChangePasswordSchema` | `src/models/xamz-target-change-password.ts` |

### completeWebAuthnRegistration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `completeWebAuthnRegistration(request: Operations.CompleteWebAuthnRegistrationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CompleteWebAuthnRegistrationError>`
- **Wire**: `POST /#CompleteWebAuthnRegistration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.CompleteWebAuthnRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CompleteWebAuthnRegistrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCompleteWebAuthnRegistration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCompleteWebAuthnRegistration` | `xAmzTargetCompleteWebAuthnRegistrationSchema` | `src/models/xamz-target-complete-web-authn-registration.ts` |

### confirmDevice2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmDevice2(request: Operations.ConfirmDevice2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmDevice2Error>`
- **Wire**: `POST /#ConfirmDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ConfirmDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmDevice2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmDevice` | `xAmzTargetConfirmDeviceSchema` | `src/models/xamz-target-confirm-device.ts` |

### confirmForgotPassword2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmForgotPassword2(request: Operations.ConfirmForgotPassword2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmForgotPassword2Error>`
- **Wire**: `POST /#ConfirmForgotPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ConfirmForgotPassword2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmForgotPassword2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmForgotPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmForgotPassword` | `xAmzTargetConfirmForgotPasswordSchema` | `src/models/xamz-target-confirm-forgot-password.ts` |

### confirmSignUp2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmSignUp2(request: Operations.ConfirmSignUp2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmSignUp2Error>`
- **Wire**: `POST /#ConfirmSignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ConfirmSignUp2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmSignUp2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmSignUp` | `xAmzTargetConfirmSignUpSchema` | `src/models/xamz-target-confirm-sign-up.ts` |

### deleteWebAuthnCredential

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWebAuthnCredential(request: Operations.DeleteWebAuthnCredentialRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteWebAuthnCredentialError>`
- **Wire**: `POST /#DeleteWebAuthnCredential`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.DeleteWebAuthnCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteWebAuthnCredentialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteWebAuthnCredential` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteWebAuthnCredential` | `xAmzTargetDeleteWebAuthnCredentialSchema` | `src/models/xamz-target-delete-web-authn-credential.ts` |

### describeIdentityPoolUsage

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeIdentityPoolUsage(request: Operations.DescribeIdentityPoolUsageRequest, options?: RequestOptions): ApiPromise<DescribeIdentityPoolUsageResponse, Operations.DescribeIdentityPoolUsageError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeIdentityPoolUsageResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.DescribeIdentityPoolUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeIdentityPoolUsageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeIdentityPoolUsageResponse` | `describeIdentityPoolUsageResponseSchema` | `src/models/describe-identity-pool-usage-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### describeIdentityUsage

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeIdentityUsage(request: Operations.DescribeIdentityUsageRequest, options?: RequestOptions): ApiPromise<DescribeIdentityUsageResponse, Operations.DescribeIdentityUsageError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/identities/{IdentityId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeIdentityUsageResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.DescribeIdentityUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeIdentityUsageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeIdentityUsageResponse` | `describeIdentityUsageResponseSchema` | `src/models/describe-identity-usage-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### forgetDevice2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `forgetDevice2(request: Operations.ForgetDevice2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ForgetDevice2Error>`
- **Wire**: `POST /#ForgetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ForgetDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ForgetDevice2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetForgetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetForgetDevice` | `xAmzTargetForgetDeviceSchema` | `src/models/xamz-target-forget-device.ts` |

### forgotPassword2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `forgotPassword2(request: Operations.ForgotPassword2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ForgotPassword2Error>`
- **Wire**: `POST /#ForgotPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ForgotPassword2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ForgotPassword2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetForgotPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetForgotPassword` | `xAmzTargetForgotPasswordSchema` | `src/models/xamz-target-forgot-password.ts` |

### getBulkPublishDetails

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBulkPublishDetails(request: Operations.GetBulkPublishDetailsRequest, options?: RequestOptions): ApiPromise<GetBulkPublishDetailsResponse, Operations.GetBulkPublishDetailsError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/getBulkPublishDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBulkPublishDetailsResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetBulkPublishDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBulkPublishDetailsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBulkPublishDetailsResponse` | `getBulkPublishDetailsResponseSchema` | `src/models/get-bulk-publish-details-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |

### getClientToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getClientToken(request: Operations.GetClientTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetClientTokenError>`
- **Wire**: `POST /#GetClientToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetClientTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetClientTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetClientToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetClientToken` | `xAmzTargetGetClientTokenSchema` | `src/models/xamz-target-get-client-token.ts` |

### getCognitoEvents

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCognitoEvents(request: Operations.GetCognitoEventsRequest, options?: RequestOptions): ApiPromise<GetCognitoEventsResponse, Operations.GetCognitoEventsError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/events`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCognitoEventsResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetCognitoEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCognitoEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCognitoEventsResponse` | `getCognitoEventsResponseSchema` | `src/models/get-cognito-events-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### getIdentityPoolConfiguration

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIdentityPoolConfiguration(request: Operations.GetIdentityPoolConfigurationRequest, options?: RequestOptions): ApiPromise<GetIdentityPoolConfigurationResponse, Operations.GetIdentityPoolConfigurationError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdentityPoolConfigurationResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetIdentityPoolConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetIdentityPoolConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdentityPoolConfigurationResponse` | `getIdentityPoolConfigurationResponseSchema` | `src/models/get-identity-pool-configuration-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### getProvisionedLimit

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProvisionedLimit(request: Operations.GetProvisionedLimitRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetProvisionedLimitError>`
- **Wire**: `POST /#GetProvisionedLimit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetProvisionedLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProvisionedLimitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProvisionedLimit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProvisionedLimit` | `xAmzTargetGetProvisionedLimitSchema` | `src/models/xamz-target-get-provisioned-limit.ts` |

### getTokensFromRefreshToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTokensFromRefreshToken(request: Operations.GetTokensFromRefreshTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetTokensFromRefreshTokenError>`
- **Wire**: `POST /#GetTokensFromRefreshToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetTokensFromRefreshTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTokensFromRefreshTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTokensFromRefreshToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTokensFromRefreshToken` | `xAmzTargetGetTokensFromRefreshTokenSchema` | `src/models/xamz-target-get-tokens-from-refresh-token.ts` |

### getUserAuthFactors

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserAuthFactors(request: Operations.GetUserAuthFactorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetUserAuthFactorsError>`
- **Wire**: `POST /#GetUserAuthFactors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetUserAuthFactorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUserAuthFactorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserAuthFactors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserAuthFactors` | `xAmzTargetGetUserAuthFactorsSchema` | `src/models/xamz-target-get-user-auth-factors.ts` |

### getUserPoolClientSessionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserPoolClientSessionConfiguration(request: Operations.GetUserPoolClientSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetUserPoolClientSessionConfigurationError>`
- **Wire**: `POST /#GetUserPoolClientSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetUserPoolClientSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUserPoolClientSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserPoolClientSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserPoolClientSessionConfiguration` | `xAmzTargetGetUserPoolClientSessionConfigurationSchema` | `src/models/xamz-target-get-user-pool-client-session-configuration.ts` |

### getUserPoolSessionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserPoolSessionConfiguration(request: Operations.GetUserPoolSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetUserPoolSessionConfigurationError>`
- **Wire**: `POST /#GetUserPoolSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GetUserPoolSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUserPoolSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserPoolSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserPoolSessionConfiguration` | `xAmzTargetGetUserPoolSessionConfigurationSchema` | `src/models/xamz-target-get-user-pool-session-configuration.ts` |

### globalSignOut2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `globalSignOut2(request: Operations.GlobalSignOut2Request, options?: RequestOptions): ApiPromise<undefined, Operations.GlobalSignOut2Error>`
- **Wire**: `POST /#GlobalSignOut`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.GlobalSignOut2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GlobalSignOut2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGlobalSignOut` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGlobalSignOut` | `xAmzTargetGlobalSignOutSchema` | `src/models/xamz-target-global-sign-out.ts` |

### initiateAuth2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `initiateAuth2(request: Operations.InitiateAuth2Request, options?: RequestOptions): ApiPromise<undefined, Operations.InitiateAuth2Error>`
- **Wire**: `POST /#InitiateAuth`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.InitiateAuth2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InitiateAuth2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInitiateAuth` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInitiateAuth` | `xAmzTargetInitiateAuthSchema` | `src/models/xamz-target-initiate-auth.ts` |

### listIdentityPoolUsage

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIdentityPoolUsage(request?: Operations.ListIdentityPoolUsageRequest, options?: RequestOptions): ApiPromise<ListIdentityPoolUsageResponse, Operations.ListIdentityPoolUsageError>`
- **Wire**: `GET /identitypools`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdentityPoolUsageResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ListIdentityPoolUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListIdentityPoolUsageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdentityPoolUsageResponse` | `listIdentityPoolUsageResponseSchema` | `src/models/list-identity-pool-usage-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### listRecords

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecords(request: Operations.ListRecordsRequest, options?: RequestOptions): ApiPromise<ListRecordsResponse, Operations.ListRecordsError>`
- **Wire**: `GET /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/records`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecordsResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ListRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecordsRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |
| `lastSyncCount` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `syncSessionToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecordsResponse` | `listRecordsResponseSchema` | `src/models/list-records-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### listUserSessions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserSessions(request: Operations.ListUserSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListUserSessionsError>`
- **Wire**: `POST /#ListUserSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ListUserSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUserSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserSessions` | `xAmzTargetListUserSessionsSchema` | `src/models/xamz-target-list-user-sessions.ts` |

### listWebAuthnCredentials

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWebAuthnCredentials(request: Operations.ListWebAuthnCredentialsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListWebAuthnCredentialsError>`
- **Wire**: `POST /#ListWebAuthnCredentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ListWebAuthnCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWebAuthnCredentialsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWebAuthnCredentials` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWebAuthnCredentials` | `xAmzTargetListWebAuthnCredentialsSchema` | `src/models/xamz-target-list-web-authn-credentials.ts` |

### lookupDeveloperIdentity2

- **Signature**: `lookupDeveloperIdentity2(request: Operations.LookupDeveloperIdentity2Request, options?: RequestOptions): ApiPromise<undefined, Operations.LookupDeveloperIdentity2Error>`
- **Wire**: `POST /#LookupDeveloperIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.LookupDeveloperIdentity2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.LookupDeveloperIdentity2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetLookupDeveloperIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetLookupDeveloperIdentity` | `xAmzTargetLookupDeveloperIdentitySchema` | `src/models/xamz-target-lookup-developer-identity.ts` |

### mergeDeveloperIdentities2

- **Signature**: `mergeDeveloperIdentities2(request: Operations.MergeDeveloperIdentities2Request, options?: RequestOptions): ApiPromise<undefined, Operations.MergeDeveloperIdentities2Error>`
- **Wire**: `POST /#MergeDeveloperIdentities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.MergeDeveloperIdentities2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergeDeveloperIdentities2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergeDeveloperIdentities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergeDeveloperIdentities` | `xAmzTargetMergeDeveloperIdentitiesSchema` | `src/models/xamz-target-merge-developer-identities.ts` |

### registerDevice

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerDevice(request: Operations.RegisterDeviceRequest, options?: RequestOptions): ApiPromise<RegisterDeviceResponse, Operations.RegisterDeviceError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/identity/{IdentityId}/device`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterDeviceResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.RegisterDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"invalidConfigurationException"` [400] `InvalidConfigurationException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterDeviceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `body` | `body` | — | `IdentitypoolsIdentityDeviceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitypoolsIdentityDeviceRequest` | `identitypoolsIdentityDeviceRequestSchema` | `src/models/identitypools-identity-device-request.ts` |
| `RegisterDeviceResponse` | `registerDeviceResponseSchema` | `src/models/register-device-response.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `InvalidConfigurationException` | `invalidConfigurationExceptionSchema` | `src/models/invalid-configuration-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### resendConfirmationCode2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resendConfirmationCode2(request: Operations.ResendConfirmationCode2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ResendConfirmationCode2Error>`
- **Wire**: `POST /#ResendConfirmationCode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.ResendConfirmationCode2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResendConfirmationCode2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResendConfirmationCode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResendConfirmationCode` | `xAmzTargetResendConfirmationCodeSchema` | `src/models/xamz-target-resend-confirmation-code.ts` |

### respondToAuthChallenge2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `respondToAuthChallenge2(request: Operations.RespondToAuthChallenge2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RespondToAuthChallenge2Error>`
- **Wire**: `POST /#RespondToAuthChallenge`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.RespondToAuthChallenge2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RespondToAuthChallenge2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRespondToAuthChallenge` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRespondToAuthChallenge` | `xAmzTargetRespondToAuthChallengeSchema` | `src/models/xamz-target-respond-to-auth-challenge.ts` |

### revokeUserSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeUserSession(request: Operations.RevokeUserSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RevokeUserSessionError>`
- **Wire**: `POST /#RevokeUserSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.RevokeUserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RevokeUserSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRevokeUserSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRevokeUserSession` | `xAmzTargetRevokeUserSessionSchema` | `src/models/xamz-target-revoke-user-session.ts` |

### setCognitoEvents

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setCognitoEvents(request: Operations.SetCognitoEventsRequest, options?: RequestOptions): ApiPromise<string, Operations.SetCognitoEventsError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/events`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SetCognitoEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncInvalidParameterException"` [400] `CognitoSyncInvalidParameterException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetCognitoEventsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `body` | `body` | — | `IdentitypoolsEventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitypoolsEventsRequest` | `identitypoolsEventsRequestSchema` | `src/models/identitypools-events-request.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncInvalidParameterException` | `cognitoSyncInvalidParameterExceptionSchema` | `src/models/cognito-sync-invalid-parameter-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### setIdentityPoolConfiguration

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setIdentityPoolConfiguration(request: Operations.SetIdentityPoolConfigurationRequest, options?: RequestOptions): ApiPromise<SetIdentityPoolConfigurationResponse, Operations.SetIdentityPoolConfigurationError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetIdentityPoolConfigurationResponse`
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SetIdentityPoolConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncConcurrentModificationException"` [400] `CognitoSyncConcurrentModificationException` · `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetIdentityPoolConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `body` | `body` | — | `IdentitypoolsConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitypoolsConfigurationRequest` | `identitypoolsConfigurationRequestSchema` | `src/models/identitypools-configuration-request.ts` |
| `SetIdentityPoolConfigurationResponse` | `setIdentityPoolConfigurationResponseSchema` | `src/models/set-identity-pool-configuration-response.ts` |
| `CognitoSyncConcurrentModificationException` | `cognitoSyncConcurrentModificationExceptionSchema` | `src/models/cognito-sync-concurrent-modification-exception.ts` |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### setUserPoolClientSessionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUserPoolClientSessionConfiguration(request: Operations.SetUserPoolClientSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SetUserPoolClientSessionConfigurationError>`
- **Wire**: `POST /#SetUserPoolClientSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SetUserPoolClientSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetUserPoolClientSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUserPoolClientSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUserPoolClientSessionConfiguration` | `xAmzTargetSetUserPoolClientSessionConfigurationSchema` | `src/models/xamz-target-set-user-pool-client-session-configuration.ts` |

### setUserPoolSessionConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUserPoolSessionConfiguration(request: Operations.SetUserPoolSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SetUserPoolSessionConfigurationError>`
- **Wire**: `POST /#SetUserPoolSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SetUserPoolSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetUserPoolSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUserPoolSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUserPoolSessionConfiguration` | `xAmzTargetSetUserPoolSessionConfigurationSchema` | `src/models/xamz-target-set-user-pool-session-configuration.ts` |

### signUp2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `signUp2(request: Operations.SignUp2Request, options?: RequestOptions): ApiPromise<undefined, Operations.SignUp2Error>`
- **Wire**: `POST /#SignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SignUp2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SignUp2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSignUp` | `xAmzTargetSignUpSchema` | `src/models/xamz-target-sign-up.ts` |

### startWebAuthnRegistration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startWebAuthnRegistration(request: Operations.StartWebAuthnRegistrationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartWebAuthnRegistrationError>`
- **Wire**: `POST /#StartWebAuthnRegistration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.StartWebAuthnRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartWebAuthnRegistrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartWebAuthnRegistration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartWebAuthnRegistration` | `xAmzTargetStartWebAuthnRegistrationSchema` | `src/models/xamz-target-start-web-authn-registration.ts` |

### subscribeToDataset

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `subscribeToDataset(request: Operations.SubscribeToDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.SubscribeToDatasetError>`
- **Wire**: `POST /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.SubscribeToDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"invalidConfigurationException"` [400] `InvalidConfigurationException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubscribeToDatasetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |
| `deviceId` | `path` | `DeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `InvalidConfigurationException` | `invalidConfigurationExceptionSchema` | `src/models/invalid-configuration-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### unlinkDeveloperIdentity2

- **Signature**: `unlinkDeveloperIdentity2(request: Operations.UnlinkDeveloperIdentity2Request, options?: RequestOptions): ApiPromise<undefined, Operations.UnlinkDeveloperIdentity2Error>`
- **Wire**: `POST /#UnlinkDeveloperIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.UnlinkDeveloperIdentity2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnlinkDeveloperIdentity2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnlinkDeveloperIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnlinkDeveloperIdentity` | `xAmzTargetUnlinkDeveloperIdentitySchema` | `src/models/xamz-target-unlink-developer-identity.ts` |

### unlinkIdentity2

- **Signature**: `unlinkIdentity2(request: Operations.UnlinkIdentity2Request, options?: RequestOptions): ApiPromise<undefined, Operations.UnlinkIdentity2Error>`
- **Wire**: `POST /#UnlinkIdentity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.UnlinkIdentity2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnlinkIdentity2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnlinkIdentity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnlinkIdentity` | `xAmzTargetUnlinkIdentitySchema` | `src/models/xamz-target-unlink-identity.ts` |

### unsubscribeFromDataset

- **Server**: `defaultAmazonCognitoIdentityProviderDatasetsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `unsubscribeFromDataset(request: Operations.UnsubscribeFromDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UnsubscribeFromDatasetError>`
- **Wire**: `DELETE /identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.UnsubscribeFromDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"cognitoSyncInternalErrorException"` [500] `CognitoSyncInternalErrorException` · `"invalidConfigurationException"` [400] `InvalidConfigurationException` · `"cognitoSyncNotAuthorizedException"` [403] `CognitoSyncNotAuthorizedException` · `"cognitoSyncResourceNotFoundException"` [404] `CognitoSyncResourceNotFoundException` · `"cognitoSyncTooManyRequestsException"` [429] `CognitoSyncTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnsubscribeFromDatasetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identityPoolId` | `path` | `IdentityPoolId` | `string` | yes |
| `identityId` | `path` | `IdentityId` | `string` | yes |
| `datasetName` | `path` | `DatasetName` | `string` | yes |
| `deviceId` | `path` | `DeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CognitoSyncInternalErrorException` | `cognitoSyncInternalErrorExceptionSchema` | `src/models/cognito-sync-internal-error-exception.ts` |
| `InvalidConfigurationException` | `invalidConfigurationExceptionSchema` | `src/models/invalid-configuration-exception.ts` |
| `CognitoSyncNotAuthorizedException` | `cognitoSyncNotAuthorizedExceptionSchema` | `src/models/cognito-sync-not-authorized-exception.ts` |
| `CognitoSyncResourceNotFoundException` | `cognitoSyncResourceNotFoundExceptionSchema` | `src/models/cognito-sync-resource-not-found-exception.ts` |
| `CognitoSyncTooManyRequestsException` | `cognitoSyncTooManyRequestsExceptionSchema` | `src/models/cognito-sync-too-many-requests-exception.ts` |

### updateProvisionedLimit

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProvisionedLimit(request: Operations.UpdateProvisionedLimitRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateProvisionedLimitError>`
- **Wire**: `POST /#UpdateProvisionedLimit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.UpdateProvisionedLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateProvisionedLimitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProvisionedLimit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProvisionedLimit` | `xAmzTargetUpdateProvisionedLimitSchema` | `src/models/xamz-target-update-provisioned-limit.ts` |

### verifySoftwareToken2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `verifySoftwareToken2(request: Operations.VerifySoftwareToken2Request, options?: RequestOptions): ApiPromise<undefined, Operations.VerifySoftwareToken2Error>`
- **Wire**: `POST /#VerifySoftwareToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.VerifySoftwareToken2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.VerifySoftwareToken2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifySoftwareToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifySoftwareToken` | `xAmzTargetVerifySoftwareTokenSchema` | `src/models/xamz-target-verify-software-token.ts` |

### verifyUserAttribute2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `verifyUserAttribute2(request: Operations.VerifyUserAttribute2Request, options?: RequestOptions): ApiPromise<undefined, Operations.VerifyUserAttribute2Error>`
- **Wire**: `POST /#VerifyUserAttribute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `Operations.VerifyUserAttribute2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.VerifyUserAttribute2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyUserAttribute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyUserAttribute` | `xAmzTargetVerifyUserAttributeSchema` | `src/models/xamz-target-verify-user-attribute.ts` |

