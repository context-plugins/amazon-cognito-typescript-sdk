<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonCognitoIdentityProvider — operations

Accessor: `client.amazonCognitoIdentityProvider` · Source: `src/resources/amazon-cognito-identity-provider.ts` · 103 operations · Request and error types: namespace `AmazonCognitoIdentityProvider`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addCustomAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addCustomAttributes(request: AmazonCognitoIdentityProvider.AddCustomAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AddCustomAttributesError>`
- **Wire**: `POST /#AddCustomAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AddCustomAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AddCustomAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi` | `xAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema` | `src/models/xamz-target-amazon-cognito-identity-provider-amazon-cognito-identity-provider-api.ts` |

### adminAddUserToGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminAddUserToGroup(request: AmazonCognitoIdentityProvider.AdminAddUserToGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminAddUserToGroupError>`
- **Wire**: `POST /#AdminAddUserToGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminAddUserToGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminAddUserToGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminAddUserToGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminAddUserToGroup` | `xAmzTargetAdminAddUserToGroupSchema` | `src/models/xamz-target-admin-add-user-to-group.ts` |

### adminConfirmSignUp

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminConfirmSignUp(request: AmazonCognitoIdentityProvider.AdminConfirmSignUpRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminConfirmSignUpError>`
- **Wire**: `POST /#AdminConfirmSignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminConfirmSignUpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminConfirmSignUpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminConfirmSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminConfirmSignUp` | `xAmzTargetAdminConfirmSignUpSchema` | `src/models/xamz-target-admin-confirm-sign-up.ts` |

### adminCreateUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminCreateUser(request: AmazonCognitoIdentityProvider.AdminCreateUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminCreateUserError>`
- **Wire**: `POST /#AdminCreateUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminCreateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminCreateUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminCreateUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminCreateUser` | `xAmzTargetAdminCreateUserSchema` | `src/models/xamz-target-admin-create-user.ts` |

### adminDeleteUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDeleteUser(request: AmazonCognitoIdentityProvider.AdminDeleteUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDeleteUserError>`
- **Wire**: `POST /#AdminDeleteUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminDeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminDeleteUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDeleteUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDeleteUser` | `xAmzTargetAdminDeleteUserSchema` | `src/models/xamz-target-admin-delete-user.ts` |

### adminDeleteUserAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDeleteUserAttributes(request: AmazonCognitoIdentityProvider.AdminDeleteUserAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError>`
- **Wire**: `POST /#AdminDeleteUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminDeleteUserAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDeleteUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDeleteUserAttributes` | `xAmzTargetAdminDeleteUserAttributesSchema` | `src/models/xamz-target-admin-delete-user-attributes.ts` |

### adminDisableProviderForUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDisableProviderForUser(request: AmazonCognitoIdentityProvider.AdminDisableProviderForUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDisableProviderForUserError>`
- **Wire**: `POST /#AdminDisableProviderForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminDisableProviderForUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminDisableProviderForUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDisableProviderForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDisableProviderForUser` | `xAmzTargetAdminDisableProviderForUserSchema` | `src/models/xamz-target-admin-disable-provider-for-user.ts` |

### adminDisableUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminDisableUser(request: AmazonCognitoIdentityProvider.AdminDisableUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDisableUserError>`
- **Wire**: `POST /#AdminDisableUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminDisableUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminDisableUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminDisableUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminDisableUser` | `xAmzTargetAdminDisableUserSchema` | `src/models/xamz-target-admin-disable-user.ts` |

### adminEnableUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminEnableUser(request: AmazonCognitoIdentityProvider.AdminEnableUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminEnableUserError>`
- **Wire**: `POST /#AdminEnableUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminEnableUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminEnableUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminEnableUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminEnableUser` | `xAmzTargetAdminEnableUserSchema` | `src/models/xamz-target-admin-enable-user.ts` |

### adminForgetDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminForgetDevice(request: AmazonCognitoIdentityProvider.AdminForgetDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminForgetDeviceError>`
- **Wire**: `POST /#AdminForgetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminForgetDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminForgetDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminForgetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminForgetDevice` | `xAmzTargetAdminForgetDeviceSchema` | `src/models/xamz-target-admin-forget-device.ts` |

### adminGetDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminGetDevice(request: AmazonCognitoIdentityProvider.AdminGetDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminGetDeviceError>`
- **Wire**: `POST /#AdminGetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminGetDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminGetDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminGetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminGetDevice` | `xAmzTargetAdminGetDeviceSchema` | `src/models/xamz-target-admin-get-device.ts` |

### adminGetUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminGetUser(request: AmazonCognitoIdentityProvider.AdminGetUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminGetUserError>`
- **Wire**: `POST /#AdminGetUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminGetUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminGetUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminGetUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminGetUser` | `xAmzTargetAdminGetUserSchema` | `src/models/xamz-target-admin-get-user.ts` |

### adminInitiateAuth

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminInitiateAuth(request: AmazonCognitoIdentityProvider.AdminInitiateAuthRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminInitiateAuthError>`
- **Wire**: `POST /#AdminInitiateAuth`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminInitiateAuthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminInitiateAuthRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminInitiateAuth` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminInitiateAuth` | `xAmzTargetAdminInitiateAuthSchema` | `src/models/xamz-target-admin-initiate-auth.ts` |

### adminLinkProviderForUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminLinkProviderForUser(request: AmazonCognitoIdentityProvider.AdminLinkProviderForUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminLinkProviderForUserError>`
- **Wire**: `POST /#AdminLinkProviderForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminLinkProviderForUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminLinkProviderForUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminLinkProviderForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminLinkProviderForUser` | `xAmzTargetAdminLinkProviderForUserSchema` | `src/models/xamz-target-admin-link-provider-for-user.ts` |

### adminListDevices

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListDevices(request: AmazonCognitoIdentityProvider.AdminListDevicesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListDevicesError>`
- **Wire**: `POST /#AdminListDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminListDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminListDevicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListDevices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListDevices` | `xAmzTargetAdminListDevicesSchema` | `src/models/xamz-target-admin-list-devices.ts` |

### adminListGroupsForUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListGroupsForUser(request: AmazonCognitoIdentityProvider.AdminListGroupsForUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListGroupsForUserError>`
- **Wire**: `POST /#AdminListGroupsForUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminListGroupsForUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminListGroupsForUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListGroupsForUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListGroupsForUser` | `xAmzTargetAdminListGroupsForUserSchema` | `src/models/xamz-target-admin-list-groups-for-user.ts` |

### adminListUserAuthEvents

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminListUserAuthEvents(request: AmazonCognitoIdentityProvider.AdminListUserAuthEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListUserAuthEventsError>`
- **Wire**: `POST /#AdminListUserAuthEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminListUserAuthEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminListUserAuthEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminListUserAuthEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminListUserAuthEvents` | `xAmzTargetAdminListUserAuthEventsSchema` | `src/models/xamz-target-admin-list-user-auth-events.ts` |

### adminRemoveUserFromGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminRemoveUserFromGroup(request: AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError>`
- **Wire**: `POST /#AdminRemoveUserFromGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminRemoveUserFromGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminRemoveUserFromGroup` | `xAmzTargetAdminRemoveUserFromGroupSchema` | `src/models/xamz-target-admin-remove-user-from-group.ts` |

### adminResetUserPassword

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminResetUserPassword(request: AmazonCognitoIdentityProvider.AdminResetUserPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminResetUserPasswordError>`
- **Wire**: `POST /#AdminResetUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminResetUserPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminResetUserPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminResetUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminResetUserPassword` | `xAmzTargetAdminResetUserPasswordSchema` | `src/models/xamz-target-admin-reset-user-password.ts` |

### adminRespondToAuthChallenge

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminRespondToAuthChallenge(request: AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError>`
- **Wire**: `POST /#AdminRespondToAuthChallenge`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminRespondToAuthChallenge` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminRespondToAuthChallenge` | `xAmzTargetAdminRespondToAuthChallengeSchema` | `src/models/xamz-target-admin-respond-to-auth-challenge.ts` |

### adminSetUserMfaPreference

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserMfaPreference(request: AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError>`
- **Wire**: `POST /#AdminSetUserMFAPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserMfaPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserMfaPreference` | `xAmzTargetAdminSetUserMfaPreferenceSchema` | `src/models/xamz-target-admin-set-user-mfa-preference.ts` |

### adminSetUserPassword

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserPassword(request: AmazonCognitoIdentityProvider.AdminSetUserPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserPasswordError>`
- **Wire**: `POST /#AdminSetUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminSetUserPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminSetUserPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserPassword` | `xAmzTargetAdminSetUserPasswordSchema` | `src/models/xamz-target-admin-set-user-password.ts` |

### adminSetUserSettings

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminSetUserSettings(request: AmazonCognitoIdentityProvider.AdminSetUserSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserSettingsError>`
- **Wire**: `POST /#AdminSetUserSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminSetUserSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminSetUserSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminSetUserSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminSetUserSettings` | `xAmzTargetAdminSetUserSettingsSchema` | `src/models/xamz-target-admin-set-user-settings.ts` |

### adminUpdateAuthEventFeedback

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateAuthEventFeedback(request: AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError>`
- **Wire**: `POST /#AdminUpdateAuthEventFeedback`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateAuthEventFeedback` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateAuthEventFeedback` | `xAmzTargetAdminUpdateAuthEventFeedbackSchema` | `src/models/xamz-target-admin-update-auth-event-feedback.ts` |

### adminUpdateDeviceStatus

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateDeviceStatus(request: AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError>`
- **Wire**: `POST /#AdminUpdateDeviceStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateDeviceStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateDeviceStatus` | `xAmzTargetAdminUpdateDeviceStatusSchema` | `src/models/xamz-target-admin-update-device-status.ts` |

### adminUpdateUserAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUpdateUserAttributes(request: AmazonCognitoIdentityProvider.AdminUpdateUserAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError>`
- **Wire**: `POST /#AdminUpdateUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminUpdateUserAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUpdateUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUpdateUserAttributes` | `xAmzTargetAdminUpdateUserAttributesSchema` | `src/models/xamz-target-admin-update-user-attributes.ts` |

### adminUserGlobalSignOut

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `adminUserGlobalSignOut(request: AmazonCognitoIdentityProvider.AdminUserGlobalSignOutRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError>`
- **Wire**: `POST /#AdminUserGlobalSignOut`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AdminUserGlobalSignOutRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAdminUserGlobalSignOut` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAdminUserGlobalSignOut` | `xAmzTargetAdminUserGlobalSignOutSchema` | `src/models/xamz-target-admin-user-global-sign-out.ts` |

### associateSoftwareToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateSoftwareToken(request: AmazonCognitoIdentityProvider.AssociateSoftwareTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.AssociateSoftwareTokenError>`
- **Wire**: `POST /#AssociateSoftwareToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.AssociateSoftwareTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.AssociateSoftwareTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateSoftwareToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateSoftwareToken` | `xAmzTargetAssociateSoftwareTokenSchema` | `src/models/xamz-target-associate-software-token.ts` |

### changePassword

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `changePassword(request: AmazonCognitoIdentityProvider.ChangePasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ChangePasswordError>`
- **Wire**: `POST /#ChangePassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ChangePasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ChangePasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetChangePassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetChangePassword` | `xAmzTargetChangePasswordSchema` | `src/models/xamz-target-change-password.ts` |

### confirmDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmDevice(request: AmazonCognitoIdentityProvider.ConfirmDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmDeviceError>`
- **Wire**: `POST /#ConfirmDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ConfirmDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ConfirmDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmDevice` | `xAmzTargetConfirmDeviceSchema` | `src/models/xamz-target-confirm-device.ts` |

### confirmForgotPassword

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmForgotPassword(request: AmazonCognitoIdentityProvider.ConfirmForgotPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmForgotPasswordError>`
- **Wire**: `POST /#ConfirmForgotPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ConfirmForgotPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ConfirmForgotPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmForgotPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmForgotPassword` | `xAmzTargetConfirmForgotPasswordSchema` | `src/models/xamz-target-confirm-forgot-password.ts` |

### confirmSignUp

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmSignUp(request: AmazonCognitoIdentityProvider.ConfirmSignUpRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmSignUpError>`
- **Wire**: `POST /#ConfirmSignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ConfirmSignUpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ConfirmSignUpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmSignUp` | `xAmzTargetConfirmSignUpSchema` | `src/models/xamz-target-confirm-sign-up.ts` |

### createGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGroup(request: AmazonCognitoIdentityProvider.CreateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateGroupError>`
- **Wire**: `POST /#CreateGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGroup` | `xAmzTargetCreateGroupSchema` | `src/models/xamz-target-create-group.ts` |

### createIdentityProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createIdentityProvider(request: AmazonCognitoIdentityProvider.CreateIdentityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateIdentityProviderError>`
- **Wire**: `POST /#CreateIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateIdentityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateIdentityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateIdentityProvider` | `xAmzTargetCreateIdentityProviderSchema` | `src/models/xamz-target-create-identity-provider.ts` |

### createResourceServer

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createResourceServer(request: AmazonCognitoIdentityProvider.CreateResourceServerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateResourceServerError>`
- **Wire**: `POST /#CreateResourceServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateResourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateResourceServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateResourceServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateResourceServer` | `xAmzTargetCreateResourceServerSchema` | `src/models/xamz-target-create-resource-server.ts` |

### createUserImportJob

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUserImportJob(request: AmazonCognitoIdentityProvider.CreateUserImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserImportJobError>`
- **Wire**: `POST /#CreateUserImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateUserImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateUserImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUserImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUserImportJob` | `xAmzTargetCreateUserImportJobSchema` | `src/models/xamz-target-create-user-import-job.ts` |

### createUserPool

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUserPool(request: AmazonCognitoIdentityProvider.CreateUserPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolError>`
- **Wire**: `POST /#CreateUserPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateUserPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateUserPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUserPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUserPool` | `xAmzTargetCreateUserPoolSchema` | `src/models/xamz-target-create-user-pool.ts` |

### createUserPoolClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUserPoolClient(request: AmazonCognitoIdentityProvider.CreateUserPoolClientRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolClientError>`
- **Wire**: `POST /#CreateUserPoolClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateUserPoolClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateUserPoolClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUserPoolClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUserPoolClient` | `xAmzTargetCreateUserPoolClientSchema` | `src/models/xamz-target-create-user-pool-client.ts` |

### createUserPoolDomain

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUserPoolDomain(request: AmazonCognitoIdentityProvider.CreateUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolDomainError>`
- **Wire**: `POST /#CreateUserPoolDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.CreateUserPoolDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.CreateUserPoolDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUserPoolDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUserPoolDomain` | `xAmzTargetCreateUserPoolDomainSchema` | `src/models/xamz-target-create-user-pool-domain.ts` |

### deleteGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroup(request: AmazonCognitoIdentityProvider.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteGroupError>`
- **Wire**: `POST /#DeleteGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGroup` | `xAmzTargetDeleteGroupSchema` | `src/models/xamz-target-delete-group.ts` |

### deleteIdentityProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteIdentityProvider(request: AmazonCognitoIdentityProvider.DeleteIdentityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteIdentityProviderError>`
- **Wire**: `POST /#DeleteIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteIdentityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIdentityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIdentityProvider` | `xAmzTargetDeleteIdentityProviderSchema` | `src/models/xamz-target-delete-identity-provider.ts` |

### deleteResourceServer

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourceServer(request: AmazonCognitoIdentityProvider.DeleteResourceServerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteResourceServerError>`
- **Wire**: `POST /#DeleteResourceServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteResourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteResourceServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourceServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourceServer` | `xAmzTargetDeleteResourceServerSchema` | `src/models/xamz-target-delete-resource-server.ts` |

### deleteUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUser(request: AmazonCognitoIdentityProvider.DeleteUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserError>`
- **Wire**: `POST /#DeleteUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUser` | `xAmzTargetDeleteUserSchema` | `src/models/xamz-target-delete-user.ts` |

### deleteUserAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserAttributes(request: AmazonCognitoIdentityProvider.DeleteUserAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserAttributesError>`
- **Wire**: `POST /#DeleteUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteUserAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteUserAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserAttributes` | `xAmzTargetDeleteUserAttributesSchema` | `src/models/xamz-target-delete-user-attributes.ts` |

### deleteUserPool

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserPool(request: AmazonCognitoIdentityProvider.DeleteUserPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolError>`
- **Wire**: `POST /#DeleteUserPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteUserPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteUserPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserPool` | `xAmzTargetDeleteUserPoolSchema` | `src/models/xamz-target-delete-user-pool.ts` |

### deleteUserPoolClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserPoolClient(request: AmazonCognitoIdentityProvider.DeleteUserPoolClientRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolClientError>`
- **Wire**: `POST /#DeleteUserPoolClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteUserPoolClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteUserPoolClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserPoolClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserPoolClient` | `xAmzTargetDeleteUserPoolClientSchema` | `src/models/xamz-target-delete-user-pool-client.ts` |

### deleteUserPoolDomain

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserPoolDomain(request: AmazonCognitoIdentityProvider.DeleteUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolDomainError>`
- **Wire**: `POST /#DeleteUserPoolDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DeleteUserPoolDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DeleteUserPoolDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserPoolDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserPoolDomain` | `xAmzTargetDeleteUserPoolDomainSchema` | `src/models/xamz-target-delete-user-pool-domain.ts` |

### describeIdentityProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeIdentityProvider(request: AmazonCognitoIdentityProvider.DescribeIdentityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeIdentityProviderError>`
- **Wire**: `POST /#DescribeIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeIdentityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeIdentityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeIdentityProvider` | `xAmzTargetDescribeIdentityProviderSchema` | `src/models/xamz-target-describe-identity-provider.ts` |

### describeResourceServer

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeResourceServer(request: AmazonCognitoIdentityProvider.DescribeResourceServerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeResourceServerError>`
- **Wire**: `POST /#DescribeResourceServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeResourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeResourceServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeResourceServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeResourceServer` | `xAmzTargetDescribeResourceServerSchema` | `src/models/xamz-target-describe-resource-server.ts` |

### describeRiskConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRiskConfiguration(request: AmazonCognitoIdentityProvider.DescribeRiskConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeRiskConfigurationError>`
- **Wire**: `POST /#DescribeRiskConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeRiskConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeRiskConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRiskConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRiskConfiguration` | `xAmzTargetDescribeRiskConfigurationSchema` | `src/models/xamz-target-describe-risk-configuration.ts` |

### describeUserImportJob

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUserImportJob(request: AmazonCognitoIdentityProvider.DescribeUserImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserImportJobError>`
- **Wire**: `POST /#DescribeUserImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeUserImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeUserImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUserImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUserImportJob` | `xAmzTargetDescribeUserImportJobSchema` | `src/models/xamz-target-describe-user-import-job.ts` |

### describeUserPool

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUserPool(request: AmazonCognitoIdentityProvider.DescribeUserPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolError>`
- **Wire**: `POST /#DescribeUserPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeUserPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeUserPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUserPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUserPool` | `xAmzTargetDescribeUserPoolSchema` | `src/models/xamz-target-describe-user-pool.ts` |

### describeUserPoolClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUserPoolClient(request: AmazonCognitoIdentityProvider.DescribeUserPoolClientRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolClientError>`
- **Wire**: `POST /#DescribeUserPoolClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeUserPoolClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeUserPoolClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUserPoolClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUserPoolClient` | `xAmzTargetDescribeUserPoolClientSchema` | `src/models/xamz-target-describe-user-pool-client.ts` |

### describeUserPoolDomain

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUserPoolDomain(request: AmazonCognitoIdentityProvider.DescribeUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolDomainError>`
- **Wire**: `POST /#DescribeUserPoolDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.DescribeUserPoolDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.DescribeUserPoolDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUserPoolDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUserPoolDomain` | `xAmzTargetDescribeUserPoolDomainSchema` | `src/models/xamz-target-describe-user-pool-domain.ts` |

### forgetDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `forgetDevice(request: AmazonCognitoIdentityProvider.ForgetDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ForgetDeviceError>`
- **Wire**: `POST /#ForgetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ForgetDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ForgetDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetForgetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetForgetDevice` | `xAmzTargetForgetDeviceSchema` | `src/models/xamz-target-forget-device.ts` |

### forgotPassword

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `forgotPassword(request: AmazonCognitoIdentityProvider.ForgotPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ForgotPasswordError>`
- **Wire**: `POST /#ForgotPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ForgotPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ForgotPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetForgotPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetForgotPassword` | `xAmzTargetForgotPasswordSchema` | `src/models/xamz-target-forgot-password.ts` |

### getCsvHeader

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCsvHeader(request: AmazonCognitoIdentityProvider.GetCsvHeaderRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetCsvHeaderError>`
- **Wire**: `POST /#GetCSVHeader`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetCsvHeaderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetCsvHeaderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCsvHeader` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCsvHeader` | `xAmzTargetGetCsvHeaderSchema` | `src/models/xamz-target-get-csv-header.ts` |

### getDevice

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDevice(request: AmazonCognitoIdentityProvider.GetDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetDeviceError>`
- **Wire**: `POST /#GetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDevice` | `xAmzTargetGetDeviceSchema` | `src/models/xamz-target-get-device.ts` |

### getGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGroup(request: AmazonCognitoIdentityProvider.GetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetGroupError>`
- **Wire**: `POST /#GetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetGroup` | `xAmzTargetGetGroupSchema` | `src/models/xamz-target-get-group.ts` |

### getIdentityProviderByIdentifier

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIdentityProviderByIdentifier(request: AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError>`
- **Wire**: `POST /#GetIdentityProviderByIdentifier`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIdentityProviderByIdentifier` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIdentityProviderByIdentifier` | `xAmzTargetGetIdentityProviderByIdentifierSchema` | `src/models/xamz-target-get-identity-provider-by-identifier.ts` |

### getLogDeliveryConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLogDeliveryConfiguration(request: AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError>`
- **Wire**: `POST /#GetLogDeliveryConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogDeliveryConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogDeliveryConfiguration` | `xAmzTargetGetLogDeliveryConfigurationSchema` | `src/models/xamz-target-get-log-delivery-configuration.ts` |

### getSigningCertificate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSigningCertificate(request: AmazonCognitoIdentityProvider.GetSigningCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetSigningCertificateError>`
- **Wire**: `POST /#GetSigningCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetSigningCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetSigningCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSigningCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSigningCertificate` | `xAmzTargetGetSigningCertificateSchema` | `src/models/xamz-target-get-signing-certificate.ts` |

### getUiCustomization

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUiCustomization(request: AmazonCognitoIdentityProvider.GetUiCustomizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUiCustomizationError>`
- **Wire**: `POST /#GetUICustomization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetUiCustomizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetUiCustomizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUiCustomization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUiCustomization` | `xAmzTargetGetUiCustomizationSchema` | `src/models/xamz-target-get-ui-customization.ts` |

### getUser

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUser(request: AmazonCognitoIdentityProvider.GetUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserError>`
- **Wire**: `POST /#GetUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUser` | `xAmzTargetGetUserSchema` | `src/models/xamz-target-get-user.ts` |

### getUserAttributeVerificationCode

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserAttributeVerificationCode(request: AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError>`
- **Wire**: `POST /#GetUserAttributeVerificationCode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserAttributeVerificationCode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserAttributeVerificationCode` | `xAmzTargetGetUserAttributeVerificationCodeSchema` | `src/models/xamz-target-get-user-attribute-verification-code.ts` |

### getUserPoolMfaConfig

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserPoolMfaConfig(request: AmazonCognitoIdentityProvider.GetUserPoolMfaConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError>`
- **Wire**: `POST /#GetUserPoolMfaConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GetUserPoolMfaConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserPoolMfaConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserPoolMfaConfig` | `xAmzTargetGetUserPoolMfaConfigSchema` | `src/models/xamz-target-get-user-pool-mfa-config.ts` |

### globalSignOut

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `globalSignOut(request: AmazonCognitoIdentityProvider.GlobalSignOutRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.GlobalSignOutError>`
- **Wire**: `POST /#GlobalSignOut`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.GlobalSignOutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.GlobalSignOutRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGlobalSignOut` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGlobalSignOut` | `xAmzTargetGlobalSignOutSchema` | `src/models/xamz-target-global-sign-out.ts` |

### initiateAuth

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `initiateAuth(request: AmazonCognitoIdentityProvider.InitiateAuthRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.InitiateAuthError>`
- **Wire**: `POST /#InitiateAuth`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.InitiateAuthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.InitiateAuthRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInitiateAuth` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInitiateAuth` | `xAmzTargetInitiateAuthSchema` | `src/models/xamz-target-initiate-auth.ts` |

### listDevices

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDevices(request: AmazonCognitoIdentityProvider.ListDevicesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListDevicesError>`
- **Wire**: `POST /#ListDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListDevicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDevices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDevices` | `xAmzTargetListDevicesSchema` | `src/models/xamz-target-list-devices.ts` |

### listGroups

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroups(request: AmazonCognitoIdentityProvider.ListGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListGroupsError>`
- **Wire**: `POST /#ListGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGroups` | `xAmzTargetListGroupsSchema` | `src/models/xamz-target-list-groups.ts` |

### listIdentityProviders

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIdentityProviders(request: AmazonCognitoIdentityProvider.ListIdentityProvidersRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListIdentityProvidersError>`
- **Wire**: `POST /#ListIdentityProviders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListIdentityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListIdentityProvidersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIdentityProviders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIdentityProviders` | `xAmzTargetListIdentityProvidersSchema` | `src/models/xamz-target-list-identity-providers.ts` |

### listResourceServers

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listResourceServers(request: AmazonCognitoIdentityProvider.ListResourceServersRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListResourceServersError>`
- **Wire**: `POST /#ListResourceServers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListResourceServersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListResourceServersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResourceServers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResourceServers` | `xAmzTargetListResourceServersSchema` | `src/models/xamz-target-list-resource-servers.ts` |

### listTagsForResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource2(request: AmazonCognitoIdentityProvider.ListTagsForResource2Request, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListTagsForResource2Error>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListTagsForResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListTagsForResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listUserImportJobs

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserImportJobs(request: AmazonCognitoIdentityProvider.ListUserImportJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserImportJobsError>`
- **Wire**: `POST /#ListUserImportJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListUserImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListUserImportJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserImportJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserImportJobs` | `xAmzTargetListUserImportJobsSchema` | `src/models/xamz-target-list-user-import-jobs.ts` |

### listUserPoolClients

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserPoolClients(request: AmazonCognitoIdentityProvider.ListUserPoolClientsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserPoolClientsError>`
- **Wire**: `POST /#ListUserPoolClients`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListUserPoolClientsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListUserPoolClientsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserPoolClients` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserPoolClients` | `xAmzTargetListUserPoolClientsSchema` | `src/models/xamz-target-list-user-pool-clients.ts` |

### listUserPools

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserPools(request: AmazonCognitoIdentityProvider.ListUserPoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserPoolsError>`
- **Wire**: `POST /#ListUserPools`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListUserPoolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListUserPoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserPools` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserPools` | `xAmzTargetListUserPoolsSchema` | `src/models/xamz-target-list-user-pools.ts` |

### listUsers

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUsers(request: AmazonCognitoIdentityProvider.ListUsersRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUsersError>`
- **Wire**: `POST /#ListUsers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListUsersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUsers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUsers` | `xAmzTargetListUsersSchema` | `src/models/xamz-target-list-users.ts` |

### listUsersInGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUsersInGroup(request: AmazonCognitoIdentityProvider.ListUsersInGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUsersInGroupError>`
- **Wire**: `POST /#ListUsersInGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ListUsersInGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ListUsersInGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUsersInGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUsersInGroup` | `xAmzTargetListUsersInGroupSchema` | `src/models/xamz-target-list-users-in-group.ts` |

### resendConfirmationCode

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resendConfirmationCode(request: AmazonCognitoIdentityProvider.ResendConfirmationCodeRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.ResendConfirmationCodeError>`
- **Wire**: `POST /#ResendConfirmationCode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.ResendConfirmationCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.ResendConfirmationCodeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResendConfirmationCode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResendConfirmationCode` | `xAmzTargetResendConfirmationCodeSchema` | `src/models/xamz-target-resend-confirmation-code.ts` |

### respondToAuthChallenge

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `respondToAuthChallenge(request: AmazonCognitoIdentityProvider.RespondToAuthChallengeRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.RespondToAuthChallengeError>`
- **Wire**: `POST /#RespondToAuthChallenge`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.RespondToAuthChallengeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.RespondToAuthChallengeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRespondToAuthChallenge` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRespondToAuthChallenge` | `xAmzTargetRespondToAuthChallengeSchema` | `src/models/xamz-target-respond-to-auth-challenge.ts` |

### revokeToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeToken(request: AmazonCognitoIdentityProvider.RevokeTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.RevokeTokenError>`
- **Wire**: `POST /#RevokeToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.RevokeTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.RevokeTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRevokeToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRevokeToken` | `xAmzTargetRevokeTokenSchema` | `src/models/xamz-target-revoke-token.ts` |

### setLogDeliveryConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setLogDeliveryConfiguration(request: AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError>`
- **Wire**: `POST /#SetLogDeliveryConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetLogDeliveryConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetLogDeliveryConfiguration` | `xAmzTargetSetLogDeliveryConfigurationSchema` | `src/models/xamz-target-set-log-delivery-configuration.ts` |

### setRiskConfiguration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setRiskConfiguration(request: AmazonCognitoIdentityProvider.SetRiskConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetRiskConfigurationError>`
- **Wire**: `POST /#SetRiskConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetRiskConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetRiskConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetRiskConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetRiskConfiguration` | `xAmzTargetSetRiskConfigurationSchema` | `src/models/xamz-target-set-risk-configuration.ts` |

### setUiCustomization

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUiCustomization(request: AmazonCognitoIdentityProvider.SetUiCustomizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUiCustomizationError>`
- **Wire**: `POST /#SetUICustomization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetUiCustomizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetUiCustomizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUiCustomization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUiCustomization` | `xAmzTargetSetUiCustomizationSchema` | `src/models/xamz-target-set-ui-customization.ts` |

### setUserMfaPreference

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUserMfaPreference(request: AmazonCognitoIdentityProvider.SetUserMfaPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserMfaPreferenceError>`
- **Wire**: `POST /#SetUserMFAPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetUserMfaPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetUserMfaPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUserMfaPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUserMfaPreference` | `xAmzTargetSetUserMfaPreferenceSchema` | `src/models/xamz-target-set-user-mfa-preference.ts` |

### setUserPoolMfaConfig

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUserPoolMfaConfig(request: AmazonCognitoIdentityProvider.SetUserPoolMfaConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError>`
- **Wire**: `POST /#SetUserPoolMfaConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetUserPoolMfaConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUserPoolMfaConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUserPoolMfaConfig` | `xAmzTargetSetUserPoolMfaConfigSchema` | `src/models/xamz-target-set-user-pool-mfa-config.ts` |

### setUserSettings

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUserSettings(request: AmazonCognitoIdentityProvider.SetUserSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserSettingsError>`
- **Wire**: `POST /#SetUserSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SetUserSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SetUserSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUserSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUserSettings` | `xAmzTargetSetUserSettingsSchema` | `src/models/xamz-target-set-user-settings.ts` |

### signUp

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `signUp(request: AmazonCognitoIdentityProvider.SignUpRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.SignUpError>`
- **Wire**: `POST /#SignUp`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.SignUpError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.SignUpRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSignUp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSignUp` | `xAmzTargetSignUpSchema` | `src/models/xamz-target-sign-up.ts` |

### startUserImportJob

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startUserImportJob(request: AmazonCognitoIdentityProvider.StartUserImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.StartUserImportJobError>`
- **Wire**: `POST /#StartUserImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.StartUserImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.StartUserImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartUserImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartUserImportJob` | `xAmzTargetStartUserImportJobSchema` | `src/models/xamz-target-start-user-import-job.ts` |

### stopUserImportJob

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopUserImportJob(request: AmazonCognitoIdentityProvider.StopUserImportJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.StopUserImportJobError>`
- **Wire**: `POST /#StopUserImportJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.StopUserImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.StopUserImportJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopUserImportJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopUserImportJob` | `xAmzTargetStopUserImportJobSchema` | `src/models/xamz-target-stop-user-import-job.ts` |

### tagResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource2(request: AmazonCognitoIdentityProvider.TagResource2Request, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.TagResource2Error>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.TagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.TagResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource2(request: AmazonCognitoIdentityProvider.UntagResource2Request, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UntagResource2Error>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UntagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UntagResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateAuthEventFeedback

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAuthEventFeedback(request: AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError>`
- **Wire**: `POST /#UpdateAuthEventFeedback`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAuthEventFeedback` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAuthEventFeedback` | `xAmzTargetUpdateAuthEventFeedbackSchema` | `src/models/xamz-target-update-auth-event-feedback.ts` |

### updateDeviceStatus

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDeviceStatus(request: AmazonCognitoIdentityProvider.UpdateDeviceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateDeviceStatusError>`
- **Wire**: `POST /#UpdateDeviceStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateDeviceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateDeviceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDeviceStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDeviceStatus` | `xAmzTargetUpdateDeviceStatusSchema` | `src/models/xamz-target-update-device-status.ts` |

### updateGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGroup(request: AmazonCognitoIdentityProvider.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateGroupError>`
- **Wire**: `POST /#UpdateGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGroup` | `xAmzTargetUpdateGroupSchema` | `src/models/xamz-target-update-group.ts` |

### updateIdentityProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateIdentityProvider(request: AmazonCognitoIdentityProvider.UpdateIdentityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateIdentityProviderError>`
- **Wire**: `POST /#UpdateIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateIdentityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateIdentityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateIdentityProvider` | `xAmzTargetUpdateIdentityProviderSchema` | `src/models/xamz-target-update-identity-provider.ts` |

### updateResourceServer

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateResourceServer(request: AmazonCognitoIdentityProvider.UpdateResourceServerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateResourceServerError>`
- **Wire**: `POST /#UpdateResourceServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateResourceServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateResourceServerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateResourceServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateResourceServer` | `xAmzTargetUpdateResourceServerSchema` | `src/models/xamz-target-update-resource-server.ts` |

### updateUserAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUserAttributes(request: AmazonCognitoIdentityProvider.UpdateUserAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserAttributesError>`
- **Wire**: `POST /#UpdateUserAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateUserAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateUserAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUserAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUserAttributes` | `xAmzTargetUpdateUserAttributesSchema` | `src/models/xamz-target-update-user-attributes.ts` |

### updateUserPool

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUserPool(request: AmazonCognitoIdentityProvider.UpdateUserPoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolError>`
- **Wire**: `POST /#UpdateUserPool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateUserPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateUserPoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUserPool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUserPool` | `xAmzTargetUpdateUserPoolSchema` | `src/models/xamz-target-update-user-pool.ts` |

### updateUserPoolClient

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUserPoolClient(request: AmazonCognitoIdentityProvider.UpdateUserPoolClientRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolClientError>`
- **Wire**: `POST /#UpdateUserPoolClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateUserPoolClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateUserPoolClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUserPoolClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUserPoolClient` | `xAmzTargetUpdateUserPoolClientSchema` | `src/models/xamz-target-update-user-pool-client.ts` |

### updateUserPoolDomain

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUserPoolDomain(request: AmazonCognitoIdentityProvider.UpdateUserPoolDomainRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolDomainError>`
- **Wire**: `POST /#UpdateUserPoolDomain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.UpdateUserPoolDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.UpdateUserPoolDomainRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUserPoolDomain` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUserPoolDomain` | `xAmzTargetUpdateUserPoolDomainSchema` | `src/models/xamz-target-update-user-pool-domain.ts` |

### verifySoftwareToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `verifySoftwareToken(request: AmazonCognitoIdentityProvider.VerifySoftwareTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.VerifySoftwareTokenError>`
- **Wire**: `POST /#VerifySoftwareToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.VerifySoftwareTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.VerifySoftwareTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifySoftwareToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifySoftwareToken` | `xAmzTargetVerifySoftwareTokenSchema` | `src/models/xamz-target-verify-software-token.ts` |

### verifyUserAttribute

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `verifyUserAttribute(request: AmazonCognitoIdentityProvider.VerifyUserAttributeRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCognitoIdentityProvider.VerifyUserAttributeError>`
- **Wire**: `POST /#VerifyUserAttribute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `AmazonCognitoIdentityProvider.VerifyUserAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCognitoIdentityProvider.VerifyUserAttributeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyUserAttribute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyUserAttribute` | `xAmzTargetVerifyUserAttributeSchema` | `src/models/xamz-target-verify-user-attribute.ts` |

