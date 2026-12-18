# Update privilege criteria

> Use this API to update a specific custom privilege criteria by overwriting the information with new information.

## OpenAPI

```yaml PUT /criteria/v1/privilege/{criteriaId}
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
  /criteria/v1/privilege/{criteriaId}:
    put:
      description: Use this API to update a specific custom privilege criteria by overwriting the information with new information.
      operationId: putCustomPrivilegeCriteriaValueV1
      security:
        - userAuth:
            - sp:gov-criteria:write
      parameters:
        - name: criteriaId
          in: path
          required: true
          schema:
            type: string
          description: The Id of the privilege criteria record to return.
          example: 6d123044-5834-4e8d-a49f-9c70089b0de1
          x-sailpoint-resource-operation-id: listPrivilegeCriteriaV1
      requestBody:
        description: The new version of the custom privilege criteria. This overwrites the existing privilege criteria.
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                id:
                  type: string
                  description: The Id of the criteria.
                  example: 2c9180867817ac4d017817c491119a20
                sourceId:
                  type: string
                  description: The Id of the source that the criteria is applied to.
                  minLength: 32
                  maxLength: 32
                  example: c42c45d8d7c04d2da64d215cd8c32f21
                type:
                  type: string
                  enum:
                    - CUSTOM
                    - CONNECTOR
                    - SINGLE_LEVEL
                  description: The type of criteria.
                  example: CUSTOM
                operator:
                  type: string
                  description: The logical operator to apply between groups.
                  enum:
                    - AND
                    - OR
                  example: AND
                groups:
                  type: array
                  items:
                    type: object
                    properties:
                      operator:
                        type: string
                        enum:
                          - AND
                          - OR
                        example: AND
                        description: The logical operator to apply between criteria items in the group.
                      criteriaItems:
                        type: array
                        items:
                          type: object
                          properties:
                            targetType:
                              type: string
                              enum:
                                - group
                              example: group
                              description: The target type for the criteria item.
                            operator:
                              type: string
                              enum:
                                - IN
                                - EQUALS
                                - NOT_EQUALS
                                - CONTAINS
                                - DOES_NOT_CONTAIN
                                - STARTS_WITH
                                - ENDS_WITH
                              example: IN
                              description: The operator to apply to the property and values.
                            property:
                              type: string
                              oneOf:
                                - enum:
                                    - displayName
                                    - description
                                    - value
                                - pattern: ^attributes\..*
                            values:
                              type: array
                              minItems: 1
                              maxItems: 50
                              items:
                                type: string
                                maxLength: 450
                              example:
                                - admin
                                - superuser
                              description: The values to evaluate the property against.
                            ignoreCase:
                              type: boolean
                              default: false
                              example: true
                              description: Whether to ignore case when evaluating the property against the values.
                privilegeLevel:
                  type: string
                  enum:
                    - HIGH
                    - MEDIUM
                    - LOW
                  example: HIGH
                  description: The privilege level assigned by this criteria.
              title: privilegecriteriadto
      responses:
        '200':
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: string
                    description: The Id of the criteria.
                    example: 2c9180867817ac4d017817c491119a20
                  sourceId:
                    type: string
                    description: The Id of the source that the criteria is applied to.
                    minLength: 32
                    maxLength: 32
                    example: c42c45d8d7c04d2da64d215cd8c32f21
                  type:
                    type: string
                    enum:
                      - CUSTOM
                      - CONNECTOR
                      - SINGLE_LEVEL
                    description: The type of criteria.
                    example: CUSTOM
                  operator:
                    type: string
                    description: The logical operator to apply between groups.
                    enum:
                      - AND
                      - OR
                    example: AND
                  groups:
                    type: array
                    items:
                      type: object
                      properties:
                        operator:
                          type: string
                          enum:
                            - AND
                            - OR
                          example: AND
                          description: The logical operator to apply between criteria items in the group.
                        criteriaItems:
                          type: array
                          items:
                            type: object
                            properties:
                              targetType:
                                type: string
                                enum:
                                  - group
                                example: group
                                description: The target type for the criteria item.
                              operator:
                                type: string
                                enum:
                                  - IN
                                  - EQUALS
                                  - NOT_EQUALS
                                  - CONTAINS
                                  - DOES_NOT_CONTAIN
                                  - STARTS_WITH
                                  - ENDS_WITH
                                example: IN
                                description: The operator to apply to the property and values.
                              property:
                                type: string
                                oneOf:
                                  - enum:
                                      - displayName
                                      - description
                                      - value
                                  - pattern: ^attributes\..*
                              values:
                                type: array
                                minItems: 1
                                maxItems: 50
                                items:
                                  type: string
                                  maxLength: 450
                                example:
                                  - admin
                                  - superuser
                                description: The values to evaluate the property against.
                              ignoreCase:
                                type: boolean
                                default: false
                                example: true
                                description: Whether to ignore case when evaluating the property against the values.
                  privilegeLevel:
                    type: string
                    enum:
                      - HIGH
                      - MEDIUM
                      - LOW
                    example: HIGH
                    description: The privilege level assigned by this criteria.
                title: privilegecriteriadto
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
