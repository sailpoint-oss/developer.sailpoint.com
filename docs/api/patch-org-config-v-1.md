# Patch org config

> Patch the current organization's configuration, using http://jsonpatch.com/ syntax. This is commonly used to changing an organization's time zone.

## OpenAPI

```yaml PATCH /org-config/v1
openapi: 3.0.1
info:
  title: SailPoint Identity Security API
  description: Use these APIs to interact with the SailPoint Identity Security platform to achieve repeatable, automated processes with greater scalability. We encourage you to join the SailPoint Developer Community forum at https://developer.sailpoint.com/discuss to connect with other developers using our APIs.
  termsOfService: https://developer.sailpoint.com/discuss/tos
  contact:
    name: Developer Relations
    url: https://developer.sailpoint.com/discuss/api-help
  license:
    name: MIT
    url: https://opensource.org/licenses/MIT
  version: v1
servers:
  - url: https://{tenant}.api.identitynow.com
    description: This is the production API server.
    variables:
      tenant:
        default: sailpoint
        description: This is the name of your tenant, typically your company's name.
  - url: https://{apiUrl}
    description: This is the versioned API server.
    variables:
      apiUrl:
        default: sailpoint.api.identitynow.com
        description: This is the api url of your tenant
paths:
  /org-config/v1:
    patch:
      description: Patch the current organization's configuration, using http://jsonpatch.com/ syntax. This is commonly used to changing an organization's time zone.
      operationId: patchOrgConfigV1
      security:
        - userAuth:
            - idn:org-configs:manage
      requestBody:
        description: A list of schema attribute update operations according to the [JSON Patch](https://tools.ietf.org/html/rfc6902) standard.
        content:
          application/json-patch+json:
            schema:
              type: array
              items:
                type: object
                title: Json Patch Operation
                description: A JSONPatch Operation as defined by [RFC 6902 - JSON Patch](https://tools.ietf.org/html/rfc6902)
                required:
                  - op
                  - path
                properties:
                  op:
                    type: string
                    description: The operation to be performed
                    enum:
                      - add
                      - remove
                      - replace
                      - move
                      - copy
                      - test
                    example: replace
                  path:
                    type: string
                    description: A string JSON Pointer representing the target path to an element to be affected by the operation
                    example: /description
                  value:
                    nullable: true
                    oneOf:
                      - type: string
                        example: New description
                        title: string
                      - type: boolean
                        example: true
                        title: boolean
                      - type: integer
                        example: 300
                        title: integer
                      - type: object
                        title: object
                        example:
                          attributes:
                            name: philip
                      - type: array
                        title: array
                        items:
                          anyOf:
                            - type: string
                            - type: integer
                            - type: object
                          example:
                            - '001'
                            - '002'
                            - '003'
                    description: The value to be used for the operation, required for "add" and "replace" operations
                    example: New description
            example:
              - op: replace
                path: /timeZone
                value: America/Toronto
        required: true
      responses:
        '200':
          description: Successfully patched org config.
          content:
            application/json:
              schema:
                type: object
                title: Org Config
                description: |
                  OrgConfig settings accessible to external customer org admins (`ORG_ADMIN`).

                  ### Provisioning setting precedence

                  1. **Source value:** used first when set. When the request spans more than one source, the largest value among those sources wins.
                  2. **OrgConfig value:** used when no source value is set.
                  3. **Default:** used when neither is set.

                  A value outside the allowed range is ignored, and the next level is used.

                  ### Defaults

                  * **Retries:** 3
                  * **Retry interval:** 60 minutes. The actual wait varies by up to 10 percent above or below the interval, so requests that fail together do not retry at the same time.
                  * **Status check interval:** 240 minutes
                  * **Status check limit:** 180 checks

                  ### Scope

                  * **Retry count and retry interval:** account enable, disable, unlock, or delete; lifecycle changes that provision accounts; access requests; and RSA token PIN resets.
                  * **Not affected by these settings:** password changes, which use a fixed retry schedule.
                  * **Status check interval and status check limit:** queued provisioning requests.
                properties:
                  orgName:
                    type: string
                    description: The name of the org.
                    example: acme-solar
                  timeZone:
                    type: string
                    description: The selected time zone which is to be used for the org.  This directly affects when scheduled tasks are executed.  Valid options can be found at /beta/org-config/valid-time-zones
                    example: America/Toronto
                  lcsChangeHonorsSourceEnableFeature:
                    type: boolean
                    description: Flag to determine whether the LCS_CHANGE_HONORS_SOURCE_ENABLE_FEATURE flag is enabled for the current org.
                    default: false
                    example: false
                  armCustomerId:
                    type: string
                    description: ARM Customer ID
                    nullable: true
                    example: DE38E75A-5FF6-4A65-5DC7-08D64426B09E
                  armSapSystemIdMappings:
                    type: array
                    description: A list of IDN::sourceId to ARM::systemId mappings.
                    nullable: true
                    x-sailpoint-lint-ignore:
                      schema-arrays-must-not-be-nullable: Org config returns null for armSapSystemIdMappings when the stored value is absent. An empty array is not what the API returns.
                    items:
                      type: object
                      title: IDN Source To ARM System
                      description: A mapping from an IDN source id to an ARM system id.
                      properties:
                        sourceId:
                          type: string
                          description: The IDN source id.
                          example: 2c91808c791a94e501792388b0d62659
                        systemId:
                          type: string
                          description: The ARM system id.
                          example: '1556'
                    example:
                      - sourceId: 2c91808c791a94e501792388b0d62659
                        systemId: '1556'
                      - sourceId: 2_2c91808c791a94e501792388b0d62659
                        systemId: '21556'
                      - sourceId: 3_2c91808c791a94e501792388b0d62659
                        systemId: '31556'
                  armAuth:
                    type: string
                    description: ARM authentication string
                    nullable: true
                    example: epiYNTRYA2S7swisDWk1Zv4VMNgvqEjiBh5_ufuCWsma2m-5XADijqBg0ijXLby5nS6lxZNXabhGnAPGeDGc4V3jQKrhwV-UHypRLs8ZLgOjiQNus9NimS0uPdKomRW6TFWqXyfnYd-znNgbbVuwUy9GyD9ebDVJSntPastxSx7UcyGuWBqfNZYpuxKRWe_7TVY60qL55jUqyz8N4XUbbdcxdbZ0uik6ut-Bv90MKTbZexBW_PR4qcgIkaEs4kIenLyBxnGziYo7AO0tJ8bGHO8FJRkibCpAQIt7PISLo7Gg_Xf9j10dKq2YDgy4pPTvz3fE2ZHYnXCXvXFSA-vVag==
                  armDb:
                    type: string
                    description: ARM database name
                    nullable: true
                    example: EU
                  armSsoUrl:
                    type: string
                    format: uri
                    description: ARM SSO URL
                    nullable: true
                    example: https://your-arm-sso-url
                  iaiEnableCertificationRecommendations:
                    type: boolean
                    description: Flag to determine whether IAI Certification Recommendations are enabled for the current org
                    default: true
                    example: true
                  iaiEnableAccessRequestRecommendations:
                    type: boolean
                    default: false
                    description: Flag to determine whether IAI Access Request Recommendations are enabled for the current org.
                    example: true
                  segmentationEnabled:
                    type: boolean
                    default: false
                    description: Flag to determine whether segmentation is enabled for the current org.
                    example: false
                  segmentationScopes:
                    type: array
                    description: The object types that segmentation can apply to, and whether segmentation is enabled for each type.
                    items:
                      type: object
                      properties:
                        scopeType:
                          type: string
                          description: The object type that the segmentation scope applies to, for example `ROLE`, `ACCESS_PROFILE`, `IDENTITY` or `ENTITLEMENT`.
                          example: ROLE
                        enabled:
                          type: boolean
                          default: false
                          description: Flag to determine whether segmentation is enabled for this object type.
                          example: false
                    example:
                      - scopeType: ROLE
                        enabled: false
                      - scopeType: ACCESS_PROFILE
                        enabled: false
                      - scopeType: IDENTITY
                        enabled: false
                      - scopeType: ENTITLEMENT
                        enabled: false
                  harborPilotEnabled:
                    type: boolean
                    default: false
                    description: Flag to determine whether Harbor Pilot is enabled for the current org.
                    example: false
                  naturalLanguageSearchEnabled:
                    type: boolean
                    default: false
                    description: Flag to determine whether natural language search is enabled for the current org.
                    example: false
                  entitlementStickinessDisabled:
                    type: boolean
                    default: false
                    description: Flag to determine whether entitlement stickiness is disabled for the current org.
                    example: false
                  nonOrgAdminsCanManageIscEntitlements:
                    type: boolean
                    default: false
                    description: Flag to determine whether users who are not org admins can manage Identity Security Cloud entitlements.
                    example: false
                  machineAccountDiscoveryEnabled:
                    type: boolean
                    default: false
                    description: Flag to determine whether machine account discovery is enabled for the current org.
                    example: true
                  safActivated:
                    type: boolean
                    default: false
                    description: Flag to determine whether SAF is activated for the current org.
                    example: true
                  requestableAccessDefaultFilterConfig:
                    type: object
                    description: The default filter for the requestable access list in the access request user interface.
                    properties:
                      defaultAccessTypes:
                        type: array
                        description: The access types that the requestable access list shows by default. Known values are `ACCESS_PROFILE`, `APPLICATION`, `ENTITLEMENT` and `ROLE`.
                        items:
                          type: string
                        example:
                          - ACCESS_PROFILE
                          - APPLICATION
                          - ENTITLEMENT
                          - ROLE
                      filterBehavior:
                        type: string
                        description: Whether users can change the default filter, for example `CHANGEABLE`.
                        example: CHANGEABLE
                  revokeRequestRemovesDirectEntitlementAssignments:
                    type: boolean
                    default: false
                    description: Flag to determine whether a revoke access request also removes direct entitlement assignments.
                    example: false
                  certificationRevokeRemovesDirectEntitlementAssignments:
                    type: boolean
                    default: false
                    description: Flag to determine whether a certification revocation also removes direct entitlement assignments.
                    example: true
                  aiAgentDeleteRequestEnabled:
                    type: boolean
                    description: Org opt-in flag that enables AI Agent delete-at-source lifecycle requests for the current org.
                    default: false
                    example: false
                  provisioningMaxRetries:
                    type: integer
                    format: int32
                    nullable: true
                    minimum: 0
                    maximum: 24
                    description: The number of times a provisioning request is retried.
                    example: 3
                  provisioningRetryThreshold:
                    type: integer
                    format: int32
                    nullable: true
                    minimum: 1
                    maximum: 1440
                    description: The number of minutes between provisioning retries.
                    example: 60
                  provisioningStatusCheckInterval:
                    type: integer
                    format: int32
                    nullable: true
                    minimum: 1
                    maximum: 1440
                    description: The number of minutes between status checks of a queued provisioning request.
                    example: 240
                  provisioningMaxStatusChecks:
                    type: integer
                    format: int32
                    nullable: true
                    minimum: 1
                    maximum: 1000
                    description: The number of status checks that run before a queued provisioning request times out.
                    example: 180
                  sodReportConfigs:
                    type: array
                    items:
                      type: object
                      title: Report Config DTO
                      properties:
                        columnName:
                          type: string
                          description: Name of column in report
                          example: SOD Business Name
                        required:
                          type: boolean
                          description: If true, column is required in all reports, and this entry is immutable. A 400 error will result from any attempt to modify the column's definition.
                          example: true
                          default: false
                        included:
                          type: boolean
                          description: If true, column is included in the report. A 400 error will be thrown if an attempt is made to set included=false if required==true.
                          example: false
                          default: false
                        order:
                          type: integer
                          format: int32
                          minimum: 0
                          maximum: 2147483647
                          description: Relative sort order for the column. Columns will be displayed left-to-right in nondecreasing order.
                          example: 2
        '400':
          description: Client Error - Returned if the request body is invalid.
          content:
            application/json:
              schema:
                type: object
                title: Error Response Dto
                properties:
                  detailCode:
                    type: string
                    description: Fine-grained error code providing more detail of the error.
                    example: 400.1 Bad Request Content
                  trackingId:
                    type: string
                    description: Unique tracking id for the error.
                    example: e7eab60924f64aa284175b9fa3309599
                  messages:
                    type: array
                    description: Generic localized reason for error
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
                  causes:
                    type: array
                    description: Plain-text descriptive reasons to provide additional detail to the text provided in the messages field
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
        '401':
          description: Unauthorized - Returned if there is no authorization header, or if the JWT token is expired.
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    description: A message describing the error
                    example: 'JWT validation failed: JWT is expired'
                  error_description:
                    type: string
                    description: A longer description of the error, returned by some services.
                    example: Full authentication is required to access this resource
        '403':
          description: Forbidden - Returned if the user you are running as, doesn't have access to this end-point.
          content:
            application/json:
              schema:
                type: object
                title: Error Response Dto
                properties:
                  detailCode:
                    type: string
                    description: Fine-grained error code providing more detail of the error.
                    example: 400.1 Bad Request Content
                  trackingId:
                    type: string
                    description: Unique tracking id for the error.
                    example: e7eab60924f64aa284175b9fa3309599
                  messages:
                    type: array
                    description: Generic localized reason for error
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
                  causes:
                    type: array
                    description: Plain-text descriptive reasons to provide additional detail to the text provided in the messages field
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
              examples:
                '403':
                  summary: An example of a 403 response object
                  value:
                    detailCode: 403 Forbidden
                    trackingId: b21b1f7ce4da4d639f2c62a57171b427
                    messages:
                      - locale: en-US
                        localeOrigin: DEFAULT
                        text: The server understood the request but refuses to authorize it.
        '404':
          description: Not Found - returned if the request URL refers to a resource or object that does not exist
          content:
            application/json:
              schema:
                type: object
                title: Error Response Dto
                properties:
                  detailCode:
                    type: string
                    description: Fine-grained error code providing more detail of the error.
                    example: 400.1 Bad Request Content
                  trackingId:
                    type: string
                    description: Unique tracking id for the error.
                    example: e7eab60924f64aa284175b9fa3309599
                  messages:
                    type: array
                    description: Generic localized reason for error
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
                  causes:
                    type: array
                    description: Plain-text descriptive reasons to provide additional detail to the text provided in the messages field
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
              examples:
                '404':
                  summary: An example of a 404 response object
                  value:
                    detailCode: 404 Not found
                    trackingId: b21b1f7ce4da4d639f2c62a57171b427
                    messages:
                      - locale: en-US
                        localeOrigin: DEFAULT
                        text: The server did not find a current representation for the target resource.
        '429':
          description: Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again.
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    description: A message describing the error
                    example: ' Rate Limit Exceeded '
        '500':
          description: Internal Server Error - Returned if there is an unexpected error.
          content:
            application/json:
              schema:
                type: object
                title: Error Response Dto
                properties:
                  detailCode:
                    type: string
                    description: Fine-grained error code providing more detail of the error.
                    example: 400.1 Bad Request Content
                  trackingId:
                    type: string
                    description: Unique tracking id for the error.
                    example: e7eab60924f64aa284175b9fa3309599
                  messages:
                    type: array
                    description: Generic localized reason for error
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
                  causes:
                    type: array
                    description: Plain-text descriptive reasons to provide additional detail to the text provided in the messages field
                    items:
                      type: object
                      title: Error Message Dto
                      properties:
                        locale:
                          type: string
                          description: The locale for the message text, a BCP 47 language tag.
                          example: en-US
                          nullable: true
                        localeOrigin:
                          type: string
                          enum:
                            - DEFAULT
                            - REQUEST
                            - null
                          description: An indicator of how the locale was selected. *DEFAULT* means the locale is the system default. *REQUEST* means the locale was selected from the request context (i.e., best match based on the *Accept-Language* header). Additional values may be added in the future without notice.
                          example: DEFAULT
                          nullable: true
                          title: localeorigin
                        text:
                          type: string
                          description: Actual text of the error message in the indicated locale.
                          example: The request was syntactically correct but its content is semantically invalid.
              examples:
                '500':
                  summary: An example of a 500 response object
                  value:
                    detailCode: 500.0 Internal Fault
                    trackingId: b21b1f7ce4da4d639f2c62a57171b427
                    messages:
                      - locale: en-US
                        localeOrigin: DEFAULT
                        text: An internal fault occurred.
components:
  securitySchemes:
    userAuth:
      type: oauth2
      x-displayName: Personal Access Token
      description: |
        OAuth2 Bearer token (JWT) generated using either a [personal access token (PAT)](https://developer.sailpoint.com/docs/api/authentication/#generate-a-personal-access-token) or through the [authorization code flow](https://developer.sailpoint.com/docs/api/authentication/#request-access-token-with-authorization-code-grant-flow).

        Personal access tokens are associated with a user in SailPoint Identity Security and relies on the user's [user level](https://documentation.sailpoint.com/saas/help/common/users/index.html) (ex. Admin, Helpdesk, etc.) to determine a base level of access.

        See [SailPoint Identity Security REST API Authentication](https://developer.sailpoint.com/docs/api/authentication/) for more information.
      flows:
        clientCredentials:
          tokenUrl: https://example-tenant.api.identitynow.com/oauth/token
          scopes:
            sp:scopes:default: default scope
            sp:scopes:all: access to all scopes
        authorizationCode:
          authorizationUrl: https://example-tenant.login.sailpoint.com/oauth/authorize
          tokenUrl: https://example-tenant.api.identitynow.com/oauth/token
          scopes:
            sp:scopes:default: default scope
            sp:scopes:all: access to all scopes
    applicationAuth:
      type: oauth2
      x-displayName: Client Credentials
      description: |
        OAuth2 Bearer token (JWT) generated using [client credentials flow](https://developer.sailpoint.com/docs/api/authentication/#request-access-token-with-client-credentials-grant-flow).

        Client credentials refers to tokens that are not associated with a user in SailPoint Identity Security.

        See [SailPoint Identity Security REST API Authentication](https://developer.sailpoint.com/docs/api/authentication/) for more information.
      flows:
        clientCredentials:
          tokenUrl: https://example-tenant.api.identitynow.com/oauth/token
          scopes:
            sp:scopes:default: default scope
            sp:scopes:all: access to all scopes
```
