# Get jit activation configurations

> Returns the tenant's policy, ticket, and notification JIT activation configurations.

## OpenAPI

```yaml GET /jit-activation-config/v1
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
  /jit-activation-config/v1:
    get:
      description: |
        Returns the tenant's policy, ticket, and notification JIT activation configurations.

        The tenant comes from the authenticated request context. Requires **idn:jit-config:read**.

        A successful response is a JSON array of three entries in order: policy, ticket, and notification.
        Each entry has top-level **type** and **config**. Policy **config** is one object. Ticket and
        notification **config** are arrays of stored rows and may be empty. Notification rows are one per
        stored subtype. When the policy configuration has not been stored, the service returns **404**
        with an empty body.

        **User level:** ORG_ADMIN.
      operationId: getJitActivationConfigsV1
      security:
        - userAuth:
            - idn:jit-config:read
      parameters:
        - name: X-SailPoint-Experimental
          in: header
          description: Use this header to enable this experimental API.
          example: 'true'
          schema:
            type: string
            default: true
          required: true
      responses:
        '200':
          description: |
            Policy, ticket, and notification entries. Each entry uses **type** and **config** as documented
            on the response schema.
          content:
            application/json:
              schema:
                type: array
                title: JIT Activation Config List
                description: |
                  The tenant's JIT activation configuration as three entries in a fixed order: policy, ticket, then
                  notification. Each entry has a top-level **type** that identifies the kind and a **config** payload.
                  Policy **config** is a single object. Ticket and notification **config** are arrays of stored rows
                  and may be empty. When the policy configuration has not been stored, the service returns **404** with
                  an empty body.
                minItems: 3
                maxItems: 3
                items:
                  oneOf:
                    - type: object
                      title: JIT Activation Config Policy Item
                      description: Policy entry in the JIT activation config list. config is the policy object, not an array.
                      required:
                        - type
                        - config
                      properties:
                        type:
                          x-sailpoint-lint-ignore:
                            schema-property-names-must-not-be-type: The wrapper field name is type. Clients use it to tell this entry from a ticket or notification entry.
                            schema-enum-values-must-be-upper-snake-case: The stored value is policy. The tenant-settings UI matches that string.
                          type: string
                          description: Config kind. This entry is the policy configuration.
                          enum:
                            - policy
                          example: policy
                        config:
                          type: object
                          required:
                            - id
                            - applyToFutureAssignments
                          properties:
                            id:
                              type: string
                              format: uuid
                              description: |
                                Unique identifier of this JIT activation configuration instance (persisted config id).
                              example: 6d38a587-302a-41d1-a3b1-ffae2c25c960
                            entitlementIds:
                              type: array
                              items:
                                type: string
                                format: uuid
                              description: |
                                Entitlement IDs governed by JIT activation policy. May be a single-element array when only one entitlement is in scope.
                              example:
                                - ae735f40-4de9-4163-801d-4a1444e59d35
                                - 38439bbc-264b-447b-acac-a182a466b0e9
                            maxActivationPeriodMins:
                              type: integer
                              format: int32
                              nullable: true
                              description: Maximum allowed JIT activation duration for a single grant, in minutes; null if unset.
                              example: 120
                            maxActivationPeriodExtensionMins:
                              type: integer
                              format: int32
                              nullable: true
                              description: Maximum allowed extension of an active JIT activation, in minutes; null if unset.
                              example: 30
                            defaultMaxActivationPeriodMins:
                              type: integer
                              format: int32
                              nullable: true
                              description: Default activation duration offered when a user requests JIT access, in minutes; null if unset.
                              example: 60
                            defaultMaxActivationPeriodExtensionMins:
                              type: integer
                              format: int32
                              nullable: true
                              description: Default extension duration offered for an active JIT activation, in minutes; null if unset.
                              example: 15
                            notificationRecipients:
                              type: array
                              items:
                                type: string
                                format: email
                              description: |
                                Email addresses notified for JIT activation events (for example policy owners or a shared mailbox).
                              example:
                                - owner@example.com
                            notificationTemplate:
                              type: string
                              nullable: true
                              description: Name or key of the email template used for JIT activation notifications; null if unset.
                              example: jit-activation-default
                            applyToFutureAssignments:
                              type: boolean
                              description: Whether the policy applies to future entitlement assignments.
                              example: true
                          title: jitactivationconfigresponse
                    - type: object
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
                    - type: object
                      title: JIT Activation Config Notification Item
                      description: |
                        Notification entry. config is the list of notification rows for the tenant. An empty list is a
                        successful read when no notification config has been stored. Create, get-by-id, and patch return
                        a one-element list.
                      required:
                        - type
                        - config
                      properties:
                        type:
                          x-sailpoint-lint-ignore:
                            schema-property-names-must-not-be-type: The wrapper field name is type. Clients use it to tell this entry from a ticket or policy entry.
                            schema-enum-values-must-be-upper-snake-case: The stored value is notification. The tenant-settings UI matches that string.
                          type: string
                          description: Config kind. This entry is the notification configuration.
                          enum:
                            - notification
                          example: notification
                        config:
                          type: array
                          items:
                            type: object
                            title: JIT Notification Config
                            description: One tenant notification configuration row.
                            required:
                              - id
                              - type
                              - subType
                              - sendTo
                            properties:
                              id:
                                type: string
                                format: uuid
                                description: Notification configuration id.
                                example: 8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d
                              type:
                                x-sailpoint-lint-ignore:
                                  schema-property-names-must-not-be-type: The stored field name is type. The tenant-settings UI reads it.
                                type: string
                                description: Record type stored on the notification config. New rows use notification.
                                example: notification
                              subType:
                                type: string
                                description: |
                                  Notification kind. Canonical values are activationReady, activationExtended, activationFailed,
                                  activationEndingSoon, and activationDeactivated. The service also persists other strings.
                                example: activationReady
                              sendTo:
                                type: array
                                description: |
                                  Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner,
                                  sourceOwner, identity, and governanceGroup. Unknown values are stored and ignored when mail is sent.
                                items:
                                  type: string
                                  nullable: true
                                example:
                                  - user
                                  - userManager
                              identities:
                                x-sailpoint-lint-ignore:
                                  schema-arrays-must-not-be-nullable: A missing identity list is stored and returned as null. An empty array means the client sent no ids.
                                type: array
                                nullable: true
                                description: Identity ids used when sendTo contains identity.
                                items:
                                  type: string
                                  nullable: true
                                example:
                                  - 2c9180837dfe6949017e208e25967b22
                              governanceGroups:
                                x-sailpoint-lint-ignore:
                                  schema-arrays-must-not-be-nullable: A missing governance group list is stored and returned as null. An empty array means the client sent no ids.
                                type: array
                                nullable: true
                                description: Governance group ids used when sendTo contains governanceGroup.
                                items:
                                  type: string
                                  nullable: true
                                example:
                                  - 7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468
                              enabled:
                                type: boolean
                                default: true
                                description: |
                                  Send toggle. Explicit false suppresses the notification. True means the notification is sent.
                                  A stored row with no value is returned as true.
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
                example:
                  - type: policy
                    config:
                      id: 6d38a587-302a-41d1-a3b1-ffae2c25c960
                      entitlementIds:
                        - ae735f40-4de9-4163-801d-4a1444e59d35
                      maxActivationPeriodMins: 120
                      applyToFutureAssignments: true
                  - type: ticket
                    config:
                      - id: 6d38a587-302a-41d1-a3b1-ffae2c25c961
                        type: TICKET
                        name: ServiceNow
                        authenticationType: OAUTH
                        integrationType: SERVICE_NOW_TICKET_LOOKUP
                        ticketType: incident
                        connectionType: SAAS
                        serviceNowUrl: https://acme.service-now.com
                        spsParameterId: param-1
                        enabled: true
                  - type: notification
                    config:
                      - id: 8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d
                        type: notification
                        subType: activationReady
                        sendTo:
                          - user
                          - userManager
                        enabled: true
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
