# List owned nhi identities

> Continuation endpoint for a human parent's

## OpenAPI

```yaml GET /intelligence/v1/identities/{id}/non-human-identity-ownership/{category}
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
  /intelligence/v1/identities/{id}/non-human-identity-ownership/{category}:
    get:
      description: |
        Continuation endpoint for a human parent's
        `nonHumanIdentityOwnership.{category}.primaryOwned.next` or
        `nonHumanIdentityOwnership.{category}.secondaryOwned.next` link. Returns a bare JSON array of
        owned non-human identity summary rows for the given `category`, optional `ownershipRole`,
        `limit`, and `offset`. Wire items match the aggregate ownership item shape
        (`{ id, displayName, source? }`).

        When `ownershipRole` is omitted, the request defaults to `primary`. Pass `count=true` to
        receive `X-Total-Count` (including `0` on empty pages). The `filters` query parameter is not
        supported on this route (HTTP 400).

        Requires tenant licenses `idn:response-and-remediation` and `idn:machine-identity-security`.
        Tenants without `idn:machine-identity-security` receive HTTP 403.

        Not applicable to non-human identities (no ownership slice on the NHI envelope).
      operationId: getIntelIdentityNonHumanIdentityOwnershipV1
      security:
        - userAuth:
            - sp:identity-sec-intel:read
        - applicationAuth:
            - sp:identity-sec-intel:read
      parameters:
        - name: id
          in: path
          required: true
          description: Non-empty identity id path segment for Intelligence sub-resources.
          x-sailpoint-resource-operation-id: listIdentitiesV1
          example: ef38f94347e94562b5bb8424a56397d8
          schema:
            type: string
            minLength: 1
            maxLength: 128
        - name: category
          in: path
          required: true
          description: |
            Non-human identity ownership category. Use `agents` for AI Agent subtypes and
            `applications` for Application subtypes.
          schema:
            type: string
            enum:
              - agents
              - applications
          example: agents
        - name: ownershipRole
          in: query
          required: false
          description: |
            Optional ownership role discriminator. When set to `primary` or `secondary`, returns one
            paged role bucket. When omitted, defaults to `primary`.
          schema:
            type: string
            enum:
              - primary
              - secondary
            default: primary
          example: primary
        - name: limit
          in: query
          required: false
          description: Page size. Defaults to 250; values above 250 are rejected with 400.
          schema:
            type: integer
            format: int32
            minimum: 1
            maximum: 250
            default: 250
          example: 250
        - name: offset
          in: query
          required: false
          description: Zero-based page offset. Defaults to 0.
          schema:
            type: integer
            format: int32
            minimum: 0
            default: 0
          example: 0
        - in: query
          name: count
          description: |-
            If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.

            Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.

            See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
          required: false
          example: true
          schema:
            type: boolean
            default: false
      responses:
        '200':
          description: One page of owned non-human identities for the requested category and role.
          headers:
            X-Total-Count:
              description: Total number of owned non-human identities for the requested ownership role; present only when `count=true` was sent (including `0` on empty pages).
              schema:
                type: integer
                minimum: 0
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  required:
                    - id
                    - displayName
                  description: Owned non-human identity summary row (aggregate slices and child route).
                  properties:
                    id:
                      type: string
                      description: SailPoint Identity Security identifier for the owned non-human identity.
                      example: 2c91808874ff91550175097daaec161e
                    displayName:
                      type: string
                      description: Preferred display name for the owned non-human identity.
                      example: Example AI Agent
                    source:
                      type: object
                      description: Source of the owned non-human identity.
                      allOf:
                        - type: object
                          required:
                            - id
                            - name
                            - type
                          properties:
                            id:
                              type: string
                              description: Source identifier.
                              example: 60de165099e649cb828553a5e8510fc4
                            name:
                              type: string
                              description: Source display name.
                              example: Example Directory
                            type:
                              type: string
                              description: Source type label from upstream.
                              example: DelimitedFile
                          title: intelmachinesourcewire
                  title: intel-non-human-identity-ownership-item
              example:
                - id: 2c91808874ff91550175097daaec161e
                  displayName: Example AI Agent
                  source:
                    id: 310a15aa1cf34939a8730cc16b6473da
                    name: Example Source
                    type: DelimitedFile
        '400':
          description: |
            Invalid path or query parameters, including invalid `category`, invalid `ownershipRole`,
            unsupported `filters`, or invalid `limit`/`offset`/`count`.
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
          description: |
            Unauthorized access, or tenant lacks the `idn:machine-identity-security` license required
            for this route.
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
          description: Internal or upstream server failure.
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
