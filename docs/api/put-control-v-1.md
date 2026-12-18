# Put compensating control

> Updates the specified compensating control.

## OpenAPI

```yaml PUT /controls/v1/{id}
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
  /controls/v1/{id}:
    put:
      description: Updates the specified compensating control.
      operationId: putControlV1
      security:
        - userAuth:
            - idn:sod-control:manage
      parameters:
        - in: path
          name: id
          required: true
          x-sailpoint-resource-operation-id: listControlsV1
          description: The unique identifier of the Compensating Control to be updated.
          schema:
            type: string
          example: 3e078865-55ed-43cf-b83c-85c58d2016e6
      requestBody:
        required: true
        description: Data needed to put a Compensating Control
        content:
          application/json:
            schema:
              type: object
              properties:
                name:
                  type: string
                  maxLength: 128
                  description: The display name of the compensating control.
                  example: a name
                description:
                  type: string
                  maxLength: 1024
                  description: A human-readable description of the compensating control.
                  example: a description
                owner:
                  type: object
                  description: Reference to an identity or governance group supplied on a request body.
                  required:
                    - id
                    - type
                  properties:
                    id:
                      type: string
                      maxLength: 2048
                      description: |
                        Opaque identifier in the exact form required by the owning service (case, dashes, etc. must be preserved).
                      example: 3e07886555ed43cfb83c85c58d2016e6
                    type:
                      type: string
                      description: The type of object being referenced.
                      enum:
                        - IDENTITY
                        - GOVERNANCE_GROUP
                      example: IDENTITY
                  title: referenceinput
                secondaryOwners:
                  type: array
                  maxItems: 10
                  description: References to additional identities or governance groups that share ownership of the compensating control (maximum 10).
                  example:
                    - id: 943a7c57da334d07ba2454bf7fcf144f
                      type: GOVERNANCE_GROUP
                  items:
                    type: object
                    description: Reference to an identity or governance group supplied on a request body.
                    required:
                      - id
                      - type
                    properties:
                      id:
                        type: string
                        maxLength: 2048
                        description: |
                          Opaque identifier in the exact form required by the owning service (case, dashes, etc. must be preserved).
                        example: 3e07886555ed43cfb83c85c58d2016e6
                      type:
                        type: string
                        description: The type of object being referenced.
                        enum:
                          - IDENTITY
                          - GOVERNANCE_GROUP
                        example: IDENTITY
                    title: referenceinput
                type:
                  type: string
                  description: The type of compensating control that determines how a violation is addressed.
                  enum:
                    - Mitigation
                    - Remediation
                  example: Mitigation
                action:
                  type: string
                  description: The action performed when the compensating control is applied.
                  enum:
                    - Workflow
                    - Certification
                  example: Workflow
                expiration:
                  type: string
                  description: The duration after which the applied control expires, expressed as a duration string.
                  example: 20d
                justificationRequired:
                  type: boolean
                  default: false
                  description: Indicates whether a justification is required when applying this control.
                  example: true
                workflowID:
                  type: string
                  example: 3e07886555ed43cfb83c85c58d2016e6
                  description: Workflow definition ID used when the control action is a workflow.
              title: compensatingcontrolupdate
            example:
              name: a name
              description: a description
              owner:
                id: 3e07886555ed43cfb83c85c58d2016e6
                type: IDENTITY
              secondaryOwners:
                - id: 943a7c57da334d07ba2454bf7fcf144f
                  type: GOVERNANCE_GROUP
              type: Mitigation
              action: Workflow
              expiration: 20d
              justificationRequired: true
              workflowID: 3e07886555ed43cfb83c85c58d2016e6
      responses:
        '200':
          description: Compensating Control successfully patched
          content:
            application/json:
              schema:
                type: object
                required:
                  - owner
                  - justificationRequired
                properties:
                  id:
                    type: string
                    description: The system-generated unique identifier of the compensating control.
                    example: 3e078865-55ed-43cf-b83c-85c58d2016e6
                    readOnly: true
                  name:
                    type: string
                    description: The display name of the compensating control.
                    example: Example Name
                    readOnly: true
                  description:
                    type: string
                    description: A human-readable description of the compensating control.
                    example: a description
                    readOnly: true
                  owner:
                    type: object
                    description: Reference to an identity or governance group returned in a response.
                    required:
                      - id
                      - type
                    properties:
                      id:
                        type: string
                        description: |
                          Opaque identifier in the exact form required by the owning service (case, dashes, etc. must be preserved).
                        example: 943a7c57da334d07ba2454bf7fcf144f
                      type:
                        type: string
                        description: The type of object being referenced.
                        example: IDENTITY
                      name:
                        type: string
                        nullable: true
                        description: |
                          Human-readable name for the referenced identity or governance group when known. Omitted when unknown; null is allowed in the schema when clients send or receive explicit nulls.
                        example: John Doe
                    title: reference-2
                  secondaryOwners:
                    type: array
                    description: References to additional identities or governance groups that share ownership of the compensating control.
                    example:
                      - id: 943a7c57da334d07ba2454bf7fcf144f
                        type: IDENTITY
                        name: John Doe
                    items:
                      type: object
                      description: Reference to an identity or governance group returned in a response.
                      required:
                        - id
                        - type
                      properties:
                        id:
                          type: string
                          description: |
                            Opaque identifier in the exact form required by the owning service (case, dashes, etc. must be preserved).
                          example: 943a7c57da334d07ba2454bf7fcf144f
                        type:
                          type: string
                          description: The type of object being referenced.
                          example: IDENTITY
                        name:
                          type: string
                          nullable: true
                          description: |
                            Human-readable name for the referenced identity or governance group when known. Omitted when unknown; null is allowed in the schema when clients send or receive explicit nulls.
                          example: John Doe
                      title: reference-2
                    readOnly: true
                  type:
                    type: string
                    description: The type of compensating control that determines how a violation is addressed.
                    example: MITIGATION
                    readOnly: true
                  action:
                    type: string
                    description: The action performed when the compensating control is applied.
                    example: action
                    readOnly: true
                  expiration:
                    type: string
                    description: The duration after which the applied control expires, expressed as a duration string.
                    example: 720h
                    readOnly: true
                  justificationRequired:
                    type: boolean
                    description: Indicates whether a justification is required when applying this control.
                    example: true
                    readOnly: true
                  workflowID:
                    type: string
                    description: |
                      Opaque workflow definition identifier in the exact form required by the owning service.
                    example: 3e07886555ed43cfb83c85c58d2016e6
                    readOnly: true
                title: compensatingcontrolresponse
              example:
                id: 3e078865-55ed-43cf-b83c-85c58d2016e6
                name: Example Name
                description: a description
                owner:
                  id: 943a7c57da334d07ba2454bf7fcf144f
                  type: IDENTITY
                  name: John Doe
                secondaryOwners: []
                type: MITIGATION
                action: action
                expiration: 720h
                justificationRequired: true
                workflowID: 3e07886555ed43cfb83c85c58d2016e6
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
