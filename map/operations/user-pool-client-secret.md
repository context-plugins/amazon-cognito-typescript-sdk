<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserPoolClientSecret — operations

Accessor: `client.userPoolClientSecret` · Source: `src/resources/user-pool-client-secret.ts` · 3 operations · Request and error types: namespace `UserPoolClientSecret`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cognito`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addUserPoolClientSecret

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addUserPoolClientSecret(request: UserPoolClientSecret.AddUserPoolClientSecretRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolClientSecret.AddUserPoolClientSecretError>`
- **Wire**: `POST /#AddUserPoolClientSecret`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolClientSecret.AddUserPoolClientSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolClientSecret.AddUserPoolClientSecretRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi` | `xAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApiSchema` | `src/models/xamz-target-amazon-cognito-identity-provider-user-pool-client-secret-api.ts` |

### deleteUserPoolClientSecret

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUserPoolClientSecret(request: UserPoolClientSecret.DeleteUserPoolClientSecretRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolClientSecret.DeleteUserPoolClientSecretError>`
- **Wire**: `POST /#DeleteUserPoolClientSecret`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolClientSecret.DeleteUserPoolClientSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolClientSecret.DeleteUserPoolClientSecretRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUserPoolClientSecret` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUserPoolClientSecret` | `xAmzTargetDeleteUserPoolClientSecretSchema` | `src/models/xamz-target-delete-user-pool-client-secret.ts` |

### listUserPoolClientSecrets

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserPoolClientSecrets(request: UserPoolClientSecret.ListUserPoolClientSecretsRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPoolClientSecret.ListUserPoolClientSecretsError>`
- **Wire**: `POST /#ListUserPoolClientSecrets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCognitoError` with `kind: "api"`, an instance of `UserPoolClientSecret.ListUserPoolClientSecretsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPoolClientSecret.ListUserPoolClientSecretsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUserPoolClientSecrets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUserPoolClientSecrets` | `xAmzTargetListUserPoolClientSecretsSchema` | `src/models/xamz-target-list-user-pool-client-secrets.ts` |

