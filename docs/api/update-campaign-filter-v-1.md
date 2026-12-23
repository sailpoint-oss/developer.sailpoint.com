# Updates a campaign filter

> Updates an existing campaign filter using the filter's ID.

## OpenAPI

```yaml POST /campaign-filters/v1/{id}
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
  /campaign-filters/v1/{id}:
    post:
      description: Updates an existing campaign filter using the filter's ID.
      operationId: updateCampaignFilterV1
      security:
        - userAuth:
            - idn:campaign-filter:manage
      parameters:
        - in: path
          name: id
          schema:
            type: string
            example: e9f9a1397b842fd5a65842087040d3ac
          required: true
          x-sailpoint-resource-operation-id: listCampaignFiltersV1
          description: The ID of the campaign filter being modified.
      requestBody:
        required: true
        description: A campaign filter details with updated field values.
        content:
          application/json:
            schema:
              type: object
              title: Campaign Filter Details
              description: Campaign Filter Details
              properties:
                id:
                  type: string
                  description: The unique ID of the campaign filter
                  example: 5ec18cef39020d6fd7a60ad3970aba61
                name:
                  type: string
                  description: Campaign filter name. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a name.
                  example: Identity Attribute Campaign Filter
                description:
                  type: string
                  description: Campaign filter description.
                  example: Campaign filter to certify data based on an identity attribute's specified property.
                owner:
                  type: string
                  description: Owner of the filter. This field automatically populates at creation time with the current user.
                  example: SailPoint Support
                  nullable: true
                mode:
                  type: string
                  description: Mode/type of filter, either the INCLUSION or EXCLUSION type. The INCLUSION type includes the data in generated campaigns  as per specified in the criteria, whereas the EXCLUSION type excludes the data in generated campaigns as per specified in criteria. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a mode.
                  enum:
                    - INCLUSION
                    - EXCLUSION
                  example: INCLUSION
                migrationStatus:
                  type: string
                  description: Migration status of a legacy campaign filter. Only returned for legacy filters that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only.
                  enum:
                    - MIGRATION_FAILED
                    - MIGRATED
                    - TO_BE_MIGRATED
                  readOnly: true
                  example: TO_BE_MIGRATED
                criteriaList:
                  type: array
                  description: List of criteria.
                  items:
                    type: object
                    properties:
                      type:
                        type: string
                        enum:
                          - COMPOSITE
                          - ROLE
                          - IDENTITY
                          - IDENTITY_ATTRIBUTE
                          - ENTITLEMENT
                          - ACCESS_PROFILE
                          - SOURCE
                          - ACCOUNT
                          - AGGREGATED_ENTITLEMENT
                          - INVALID_CERTIFIABLE_ENTITY
                          - INVALID_CERTIFIABLE_BUNDLE
                        description: Type of the criteria in the filter. The `COMPOSITE` filter can contain multiple filters in an AND/OR relationship.
                        example: IDENTITY_ATTRIBUTE
                        title: criteriatype
                      operation:
                        type: string
                        enum:
                          - EQUALS
                          - NOT_EQUALS
                          - CONTAINS
                          - STARTS_WITH
                          - ENDS_WITH
                          - AND
                          - OR
                          - null
                        description: Operation on a specific criteria
                        example: EQUALS
                        nullable: true
                        title: operation
                      property:
                        type: string
                        description: Specified key from the type of criteria.
                        example: displayName
                        nullable: true
                      value:
                        type: string
                        description: Value for the specified key from the type of criteria.
                        example: Allie
                        nullable: true
                      negateResult:
                        type: boolean
                        description: If true, the filter will negate the result of the criteria.
                        example: false
                        default: false
                      shortCircuit:
                        type: boolean
                        description: If true, the filter will short circuit the evaluation of the criteria.
                        example: false
                        default: false
                      recordChildMatches:
                        type: boolean
                        description: If true, the filter will record child matches for the criteria.
                        example: false
                        default: false
                      id:
                        type: string
                        description: The unique ID of the criteria.
                        example: 5ec18cef39020d6fd7a60ad3970aba61
                        nullable: true
                      suppressMatchedItems:
                        type: boolean
                        description: |
                          If this value is true, then matched items will not only be excluded from the campaign, they will also not have archived certification items created. 
                          Such items will not appear in the exclusion report.
                        example: false
                        default: false
                      children:
                        type: array
                        description: List of child criteria.
                        items:
                          type: object
                    required:
                      - type
                      - property
                      - value
                  example:
                    - type: IDENTITY_ATTRIBUTE
                      property: displayName
                      value: support
                      operation: CONTAINS
                      negateResult: false
                      shortCircuit: false
                      recordChildMatches: false
                      id: null
                      suppressMatchedItems: false
                      children: null
                isSystemFilter:
                  type: boolean
                  default: false
                  description: If true, the filter is created by the system. If false, the filter is created by a user.
                  example: false
              required:
                - id
                - owner
                - isSystemFilter
      responses:
        '200':
          description: Created successfully.
          content:
            application/json:
              schema:
                type: object
                title: Campaign Filter Details
                description: Campaign Filter Details
                properties:
                  id:
                    type: string
                    description: The unique ID of the campaign filter
                    example: 5ec18cef39020d6fd7a60ad3970aba61
                  name:
                    type: string
                    description: Campaign filter name. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a name.
                    example: Identity Attribute Campaign Filter
                  description:
                    type: string
                    description: Campaign filter description.
                    example: Campaign filter to certify data based on an identity attribute's specified property.
                  owner:
                    type: string
                    description: Owner of the filter. This field automatically populates at creation time with the current user.
                    example: SailPoint Support
                    nullable: true
                  mode:
                    type: string
                    description: Mode/type of filter, either the INCLUSION or EXCLUSION type. The INCLUSION type includes the data in generated campaigns  as per specified in the criteria, whereas the EXCLUSION type excludes the data in generated campaigns as per specified in criteria. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a mode.
                    enum:
                      - INCLUSION
                      - EXCLUSION
                    example: INCLUSION
                  migrationStatus:
                    type: string
                    description: Migration status of a legacy campaign filter. Only returned for legacy filters that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only.
                    enum:
                      - MIGRATION_FAILED
                      - MIGRATED
                      - TO_BE_MIGRATED
                    readOnly: true
                    example: TO_BE_MIGRATED
                  criteriaList:
                    type: array
                    description: List of criteria.
                    items:
                      type: object
                      properties:
                        type:
                          type: string
                          enum:
                            - COMPOSITE
                            - ROLE
                            - IDENTITY
                            - IDENTITY_ATTRIBUTE
                            - ENTITLEMENT
                            - ACCESS_PROFILE
                            - SOURCE
                            - ACCOUNT
                            - AGGREGATED_ENTITLEMENT
                            - INVALID_CERTIFIABLE_ENTITY
                            - INVALID_CERTIFIABLE_BUNDLE
                          description: Type of the criteria in the filter. The `COMPOSITE` filter can contain multiple filters in an AND/OR relationship.
                          example: IDENTITY_ATTRIBUTE
                          title: criteriatype
                        operation:
                          type: string
                          enum:
                            - EQUALS
                            - NOT_EQUALS
                            - CONTAINS
                            - STARTS_WITH
                            - ENDS_WITH
                            - AND
                            - OR
                            - null
                          description: Operation on a specific criteria
                          example: EQUALS
                          nullable: true
                          title: operation
                        property:
                          type: string
                          description: Specified key from the type of criteria.
                          example: displayName
                          nullable: true
                        value:
                          type: string
                          description: Value for the specified key from the type of criteria.
                          example: Allie
                          nullable: true
                        negateResult:
                          type: boolean
                          description: If true, the filter will negate the result of the criteria.
                          example: false
                          default: false
                        shortCircuit:
                          type: boolean
                          description: If true, the filter will short circuit the evaluation of the criteria.
                          example: false
                          default: false
                        recordChildMatches:
                          type: boolean
                          description: If true, the filter will record child matches for the criteria.
                          example: false
                          default: false
                        id:
                          type: string
                          description: The unique ID of the criteria.
                          example: 5ec18cef39020d6fd7a60ad3970aba61
                          nullable: true
                        suppressMatchedItems:
                          type: boolean
                          description: |
                            If this value is true, then matched items will not only be excluded from the campaign, they will also not have archived certification items created. 
                            Such items will not appear in the exclusion report.
                          example: false
                          default: false
                        children:
                          type: array
                          description: List of child criteria.
                          items:
                            type: object
                      required:
                        - type
                        - property
                        - value
                    example:
                      - type: IDENTITY_ATTRIBUTE
                        property: displayName
                        value: support
                        operation: CONTAINS
                        negateResult: false
                        shortCircuit: false
                        recordChildMatches: false
                        id: null
                        suppressMatchedItems: false
                        children: null
                  isSystemFilter:
                    type: boolean
                    default: false
                    description: If true, the filter is created by the system. If false, the filter is created by a user.
                    example: false
                required:
                  - id
                  - owner
                  - isSystemFilter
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
