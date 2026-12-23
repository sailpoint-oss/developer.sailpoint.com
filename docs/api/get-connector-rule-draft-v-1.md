# Get pending connector rule change

> Get the pending change to a connector rule, whether it is under review, waiting for approval, rejected by the review, or rejected, cancelled or expired in approval. When the approval ended without approving the change, the response includes how it ended and the approval's comments. This works for a new rule as well as for an update to an existing rule. Returns `404` when the rule has no pending change.

## OpenAPI

```yaml GET /connector-rules/v1/{id}/draft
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
  /connector-rules/v1/{id}/draft:
    get:
      description: Get the pending change to a connector rule, whether it is under review, waiting for approval, rejected by the review, or rejected, cancelled or expired in approval. When the approval ended without approving the change, the response includes how it ended and the approval's comments. This works for a new rule as well as for an update to an existing rule. Returns `404` when the rule has no pending change.
      operationId: getConnectorRuleDraftV1
      security:
        - userAuth:
            - idn:rule-management-connector:read
            - idn:rule-management-connector:manage
      parameters:
        - name: id
          in: path
          description: ID of the connector rule, as returned when the change was submitted.
          required: true
          x-sailpoint-resource-operation-id: getConnectorRuleListV1
          style: simple
          explode: false
          schema:
            type: string
          example: 8c190e6787aa4ed9a90bd9d5344523fb
      responses:
        '200':
          description: Pending change to the connector rule.
          content:
            application/json:
              schema:
                description: ConnectorRuleDraftResponse
                type: object
                title: Connector Rule Draft Response
                required:
                  - rule
                  - draft
                properties:
                  rule:
                    description: ConnectorRuleResponse
                    allOf:
                      - description: ConnectorRuleCreateRequest
                        type: object
                        title: Connector Rule Create Request
                        required:
                          - name
                          - type
                          - sourceCode
                        properties:
                          name:
                            type: string
                            description: the name of the rule
                            example: WebServiceBeforeOperationRule
                            minLength: 1
                            maxLength: 128
                          description:
                            type: string
                            nullable: true
                            description: a description of the rule's purpose
                            example: This rule does that
                          type:
                            type: string
                            enum:
                              - BuildMap
                              - ConnectorAfterCreate
                              - ConnectorAfterDelete
                              - ConnectorAfterModify
                              - ConnectorBeforeCreate
                              - ConnectorBeforeDelete
                              - ConnectorBeforeModify
                              - JDBCBuildMap
                              - JDBCOperationProvisioning
                              - JDBCProvision
                              - PeopleSoftHRMSBuildMap
                              - PeopleSoftHRMSOperationProvisioning
                              - PeopleSoftHRMSProvision
                              - RACFPermissionCustomization
                              - ResourceObjectCustomization
                              - SAPBuildMap
                              - SapHrManagerRule
                              - SapHrOperationProvisioning
                              - SapHrProvision
                              - SuccessFactorsOperationProvisioning
                              - WebServiceAfterOperationRule
                              - WebServiceBeforeOperationRule
                              - ResourceObjectCustomization
                            description: the type of rule
                            example: BuildMap
                          signature:
                            description: The rule's function signature. Describes the rule's input arguments and output (if any)
                            type: object
                            required:
                              - input
                            properties:
                              input:
                                type: array
                                items:
                                  type: object
                                  title: Argument
                                  nullable: true
                                  properties:
                                    name:
                                      type: string
                                      description: the name of the argument
                                      example: firstName
                                    description:
                                      type: string
                                      nullable: true
                                      description: the description of the argument
                                      example: the first name of the identity
                                    type:
                                      type: string
                                      nullable: true
                                      description: the programmatic type of the argument
                                      example: String
                                  required:
                                    - name
                              output:
                                type: object
                                title: Argument
                                nullable: true
                                properties:
                                  name:
                                    type: string
                                    description: the name of the argument
                                    example: firstName
                                  description:
                                    type: string
                                    nullable: true
                                    description: the description of the argument
                                    example: the first name of the identity
                                  type:
                                    type: string
                                    nullable: true
                                    description: the programmatic type of the argument
                                    example: String
                                required:
                                  - name
                          sourceCode:
                            description: SourceCode
                            type: object
                            title: Source Code
                            required:
                              - version
                              - script
                            properties:
                              version:
                                type: string
                                description: the version of the code
                                example: '1.0'
                              script:
                                type: string
                                description: The code
                                example: return "Mr. " + firstName;
                          attributes:
                            type: object
                            nullable: true
                            description: a map of string to objects
                            example: {}
                      - type: object
                        nullable: true
                        required:
                          - id
                          - created
                        properties:
                          id:
                            type: string
                            description: the ID of the rule
                            example: 8113d48c0b914f17b4c6072d4dcb9dfe
                          created:
                            type: string
                            description: an ISO 8601 UTC timestamp when this rule was created
                            example: 021-07-22T15:59:23Z
                          modified:
                            type: string
                            nullable: true
                            description: an ISO 8601 UTC timestamp when this rule was last modified
                            example: 021-07-22T15:59:23Z
                    title: connectorruleresponse
                  draft:
                    description: ConnectorRuleDraftMetadata
                    type: object
                    title: Connector Rule Draft Metadata
                    required:
                      - requestType
                      - status
                      - created
                    properties:
                      requestType:
                        type: string
                        description: Whether the change creates a new rule or updates an existing one.
                        enum:
                          - CREATE
                          - UPDATE
                        example: UPDATE
                      status:
                        type: string
                        description: 'Status of the change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. `REVIEW_REJECTED` means the automatic review rejected the rule, so it was not sent to approvers. `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` and `APPROVAL_EXPIRED` mean the approval was rejected by an approver, cancelled, or expired before anyone approved it. In those four statuses the change is not applied and does not block the rule: the next create or update of the rule replaces it, and deleting the rule removes it.'
                        enum:
                          - PENDING_REVIEW
                          - PENDING_APPROVAL
                          - REVIEW_REJECTED
                          - APPROVAL_REJECTED
                          - APPROVAL_CANCELLED
                          - APPROVAL_EXPIRED
                        example: PENDING_APPROVAL
                      authorId:
                        type: string
                        nullable: true
                        description: The ID of the identity that submitted the change.
                        example: 2c9180848186a61001818726beaa057c
                      created:
                        type: string
                        format: date-time
                        description: An ISO 8601 UTC timestamp when the change was submitted.
                        example: '2026-12-08T15:59:23Z'
                      modified:
                        type: string
                        format: date-time
                        nullable: true
                        description: An ISO 8601 UTC timestamp when the change was last modified.
                        example: '2026-12-08T15:59:23Z'
                      approval:
                        allOf:
                          - description: ConnectorRuleDraftApproval
                            type: object
                            title: Connector Rule Draft Approval
                            properties:
                              completed:
                                type: string
                                format: date-time
                                nullable: true
                                description: An ISO 8601 UTC timestamp when the approval ended.
                                example: '2026-12-09T10:12:45Z'
                              decidedBy:
                                type: string
                                nullable: true
                                description: Name of the approver who rejected the change. Only set when the status is `APPROVAL_REJECTED`.
                                example: Jane Doe
                              comments:
                                type: array
                                description: Comments made on the approval, oldest first.
                                items:
                                  description: ConnectorRuleDraftComment
                                  type: object
                                  title: Connector Rule Draft Comment
                                  properties:
                                    author:
                                      type: string
                                      nullable: true
                                      description: Name of the person who made the comment.
                                      example: Jane Doe
                                    comment:
                                      type: string
                                      nullable: true
                                      description: The comment text.
                                      example: This rule calls an API that is not allowed in production.
                                    created:
                                      type: string
                                      format: date-time
                                      nullable: true
                                      description: An ISO 8601 UTC timestamp when the comment was made.
                                      example: '2026-12-09T10:12:40Z'
                          - nullable: true
                        description: How the approval ended. Only set when the status is `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` or `APPROVAL_EXPIRED`.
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
