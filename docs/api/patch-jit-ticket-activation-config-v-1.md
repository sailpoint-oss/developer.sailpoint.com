# Update a jit ticket configuration

> Updates one ticket configuration by applying one or more **replace** operations.

## OpenAPI

```yaml PATCH /jit-activation-config/v1/ticket/{configId}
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
  /jit-activation-config/v1/ticket/{configId}:
    patch:
      description: |
        Updates one ticket configuration by applying one or more **replace** operations.

        **configId** must be a UUID. A missing row returns **404** with an empty body.
        The response is the updated row.

        Requires **idn:jit-config:update**. 

        **User level:** ORG_ADMIN.
      operationId: patchJitTicketActivationConfigV1
      security:
        - userAuth:
            - idn:jit-config:update
      parameters:
        - in: path
          name: configId
          required: true
          x-sailpoint-resource-operation-id: getJitTicketActivationConfigV1
          schema:
            type: string
            format: uuid
          description: Ticket configuration id.
          example: 6d38a587-302a-41d1-a3b1-ffae2c25c960
        - name: X-SailPoint-Experimental
          in: header
          description: Use this header to enable this experimental API.
          example: 'true'
          schema:
            type: string
            default: true
          required: true
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: array
              minItems: 1
              items:
                type: object
                title: JIT Activation Config Resource Patch Operation
                description: |
                  One replace operation for a ticket or notification config row.
                  Only replace is supported. When op is omitted, the service treats it as replace.

                  Ticket paths: /name, /authenticationType, /integrationType, /ticketType, /connectionType,
                  /serviceNowUrl, /enabled.
                  Ticket values: BASIC or OAUTH for /authenticationType, SERVICE_NOW_TICKET_LOOKUP for
                  /integrationType, SAAS or ON_PREM for /connectionType, a non-blank name of at most 128 characters,
                  a non-blank ticketType, and an absolute http(s) URL for /serviceNowUrl.
                  spsParameterId, spsParameterType, and spsReferenceId cannot be patched.

                  Notification paths: /sendTo, /identities, /governanceGroups, /enabled.
                  subType cannot be patched.
                required:
                  - path
                  - value
                properties:
                  op:
                    x-sailpoint-lint-ignore:
                      schema-enum-values-must-be-upper-snake-case: The service accepts replace, the JSON Patch operation name.
                    type: string
                    description: Operation type. Defaults to replace when omitted. Any other value is rejected.
                    default: replace
                    enum:
                      - replace
                    example: replace
                  path:
                    x-sailpoint-lint-ignore:
                      schema-enum-values-must-be-upper-snake-case: These values are JSON Pointer paths. The service matches them exactly.
                    type: string
                    description: |
                      JSON Pointer-style field to replace. Ticket and notification accept different paths.
                      A path for the other config type is rejected.
                    enum:
                      - /name
                      - /authenticationType
                      - /integrationType
                      - /ticketType
                      - /connectionType
                      - /serviceNowUrl
                      - /enabled
                      - /sendTo
                      - /identities
                      - /governanceGroups
                    example: /name
                  value:
                    description: |
                      New value. String for ticket text fields, boolean for /enabled, and an array of strings for
                      /sendTo, /identities, and /governanceGroups. A single string on those list paths is stored as
                      a one-element list.
                    oneOf:
                      - type: string
                        example: ServiceNow
                      - type: boolean
                        example: true
                      - type: array
                        items:
                          type: string
                          nullable: true
                        example:
                          - user
                          - userManager
      responses:
        '200':
          description: The updated ticket configuration, wrapped with type ticket. config has one element.
          content:
            application/json:
              schema:
                type: object
                title: JIT Activation Config Ticket Item
                description: |
                  Ticket entry. config is the list of ticket rows for the tenant. An empty list is a successful read
                  when no ticket config has been stored. Create, get-by-id, and patch return a one-element list.
                required:
                  - type
                  - config
                properties:
                  type:
                    x-sailpoint-lint-ignore:
                      schema-property-names-must-not-be-type: The wrapper field name is type. Clients use it to tell this entry from a notification or policy entry.
                      schema-enum-values-must-be-upper-snake-case: The stored value is ticket. The tenant-settings UI matches that string.
                    type: string
                    description: Config kind. This entry is the ticket configuration.
                    enum:
                      - ticket
                    example: ticket
                  config:
                    type: array
                    items:
                      type: object
                      title: JIT Ticket Config
                      description: One ServiceNow ticket-lookup configuration row.
                      required:
                        - id
                        - type
                      properties:
                        id:
                          type: string
                          format: uuid
                          description: Ticket configuration id.
                          example: 6d38a587-302a-41d1-a3b1-ffae2c25c960
                        type:
                          x-sailpoint-lint-ignore:
                            schema-property-names-must-not-be-type: The stored field name is type. The tenant-settings UI reads it.
                          type: string
                          description: Record type stored on the ticket config. New rows use TICKET.
                          example: TICKET
                        authenticationType:
                          type: string
                          nullable: true
                          description: ServiceNow authentication type. Create and update accept BASIC or OAUTH.
                          example: OAUTH
                        name:
                          type: string
                          nullable: true
                          maxLength: 128
                          description: Display name of the ticket integration.
                          example: ServiceNow
                        integrationType:
                          type: string
                          nullable: true
                          description: Integration kind. Create and update accept SERVICE_NOW_TICKET_LOOKUP.
                          example: SERVICE_NOW_TICKET_LOOKUP
                        ticketType:
                          type: string
                          nullable: true
                          description: ServiceNow ticket type key, such as incident. One row per ticket type is kept for the tenant.
                          example: incident
                        connectionType:
                          type: string
                          nullable: true
                          description: Where the ServiceNow connection runs. Create and update accept SAAS or ON_PREM.
                          example: SAAS
                        serviceNowUrl:
                          type: string
                          format: uri
                          nullable: true
                          description: Absolute http or https ServiceNow instance URL, including a host.
                          example: https://acme.service-now.com
                        spsParameterId:
                          type: string
                          nullable: true
                          description: Parameter Storage parameter id that holds the ServiceNow credentials.
                          example: param-1
                        spsParameterType:
                          type: string
                          nullable: true
                          description: Parameter Storage parameter type supplied at create. Patch cannot change this field.
                          example: BASIC
                        spsReferenceId:
                          type: string
                          nullable: true
                          description: Parameter Storage reference id created for this ticket config. Not accepted on create.
                          example: 3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234
                        enabled:
                          type: boolean
                          default: true
                          description: |
                            Integration toggle. Explicit false disables remote ticket lookup. True leaves the integration
                            active. A stored row with no value is returned as true.
                          example: true
                        createdAt:
                          type: string
                          format: date-time
                          nullable: true
                          description: Time the row was created (ISO-8601).
                          example: '2026-01-15T18:30:00Z'
                        updatedAt:
                          type: string
                          format: date-time
                          nullable: true
                          description: Time the row was last updated (ISO-8601).
                          example: '2026-01-15T18:30:00Z'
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
