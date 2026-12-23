# Update managed client

> Update an existing managed client.

## OpenAPI

```yaml PATCH /managed-clients/v1/{id}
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
  /managed-clients/v1/{id}:
    patch:
      description: Update an existing managed client.
      operationId: updateManagedClientV1
      security:
        - userAuth:
            - idn:remote-client:manage
      parameters:
        - in: path
          name: id
          schema:
            type: string
          required: true
          x-sailpoint-resource-operation-id: getManagedClientsV1
          description: Managed client ID.
          example: 4440278c-0ce2-41ee-a0a9-f5cfd5e8d3b7
      requestBody:
        required: true
        description: JSONPatch payload used to update the object.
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
      responses:
        '200':
          description: Updated managed client.
          content:
            application/json:
              schema:
                description: Managed Client
                type: object
                title: Managed Client
                required:
                  - clientId
                  - clusterId
                  - description
                  - type
                properties:
                  id:
                    description: ManagedClient ID
                    readOnly: true
                    nullable: true
                    type: string
                    example: 2c9180878eaf4204018eb019c3570003
                  alertKey:
                    description: ManagedClient alert key
                    readOnly: true
                    nullable: true
                    type: string
                    example: CLIENT_STATUS_NOT_CONFIGURED
                  apiGatewayBaseUrl:
                    nullable: true
                    type: string
                  cookbook:
                    nullable: true
                    type: string
                  ccId:
                    description: Previous CC ID to be used in data migration. (This field will be deleted after CC migration!)
                    nullable: true
                    type: integer
                    format: int64
                    example: 2248
                  clientId:
                    description: The client ID used in API management
                    type: string
                    example: 00be54a2-bb6d-402f-9159-beb2d5319347
                  clusterId:
                    description: Cluster ID that the ManagedClient is linked to
                    type: string
                    example: e1ff7bb24c934240bbf55e1aa39e41c5
                  description:
                    description: ManagedClient description
                    type: string
                    default: ''
                    example: A short description of the ManagedClient
                  ipAddress:
                    description: The public IP address of the ManagedClient
                    readOnly: true
                    nullable: true
                    type: string
                    example: 123.456.78.90
                  lastSeen:
                    description: When the ManagedClient was last seen by the server
                    readOnly: true
                    nullable: true
                    type: string
                    format: date-time
                    example: '2020-01-01T00:00:00.000000Z'
                  name:
                    description: ManagedClient name
                    nullable: true
                    type: string
                    default: VA-$clientId
                    example: aName
                  sinceLastSeen:
                    description: Milliseconds since the ManagedClient has polled the server
                    readOnly: true
                    nullable: true
                    type: string
                    example: 15000
                  status:
                    description: Status of the ManagedClient
                    readOnly: true
                    nullable: true
                    type: string
                    enum:
                      - NORMAL
                      - UNDEFINED
                      - NOT_CONFIGURED
                      - CONFIGURING
                      - WARNING
                      - ERROR
                      - FAILED
                      - null
                    example: NORMAL
                  type:
                    description: Type of the ManagedClient (VA, CCG). Null when the client was created without a type.
                    nullable: true
                    type: string
                    example: VA
                  clusterType:
                    description: Cluster Type of the ManagedClient
                    readOnly: true
                    nullable: true
                    type: string
                    enum:
                      - null
                      - idn
                      - iai
                      - spConnectCluster
                      - sqsCluster
                      - das-rc
                      - das-pc
                      - das-dc
                    example: idn
                  vaDownloadUrl:
                    description: ManagedClient VA download URL
                    readOnly: true
                    nullable: true
                    type: string
                    example: aUrl
                  vaVersion:
                    description: Version that the ManagedClient's VA is running
                    readOnly: true
                    nullable: true
                    type: string
                    example: va-megapod-useast1-610-1621372012
                  secret:
                    description: Client's apiKey
                    nullable: true
                    type: string
                    example: ef878e15eaa8c8d3e2fa52f41125e2a0eeadadc6a14f931a33ad3e1b62d56381
                  createdAt:
                    description: The date/time this ManagedClient was created
                    example: '2023-08-04T20:48:01.865Z'
                    nullable: true
                    type: string
                    format: date-time
                  updatedAt:
                    description: The date/time this ManagedClient was last updated
                    example: '2023-08-04T20:48:01.865Z'
                    nullable: true
                    type: string
                    format: date-time
                  provisionStatus:
                    description: The provisioning status of the ManagedClient
                    readOnly: true
                    nullable: true
                    type: string
                    enum:
                      - null
                      - PROVISIONED
                      - DRAFT
                    example: PROVISIONED
                  healthIndicators:
                    description: Health indicators reported by the Managed Client, grouped by category (for example `container`, `memory` or `cpu`). Null when the client has reported no health indicators.
                    readOnly: true
                    nullable: true
                    type: object
                    additionalProperties:
                      description: Health indicator category data with errors and warnings
                      type: object
                      properties:
                        errors:
                          description: List of error events for this category
                          type: array
                          items:
                            description: Individual error or warning event
                            type: object
                            properties:
                              detailedMessage:
                                description: Description of the issue
                                type: string
                                example: CPU utilization is high
                              uuid:
                                description: Unique identifier for the health event
                                type: string
                                example: '5'
                              url:
                                description: Optional URL associated with the issue
                                type: string
                                nullable: true
                                example: https://example.com:80/
                              timestamp:
                                description: Time when the event occurred
                                type: string
                                format: date-time
                                example: '2025-03-25T14:46:58.605Z'
                              lastNotifiedTimeStamp:
                                description: Last time notification was sent for this issue
                                type: string
                                format: date-time
                                example: '2025-08-06T06:53:22.206956Z'
                              cpuUtilizationPercentage:
                                description: CPU usage percentage
                                type: number
                                nullable: true
                                example: 80
                              freeSpacePercentage:
                                description: Free memory percentage
                                type: number
                                nullable: true
                                example: 8
                            title: healthevent
                        warnings:
                          description: List of warning events for this category
                          type: array
                          items:
                            description: Individual error or warning event
                            type: object
                            properties:
                              detailedMessage:
                                description: Description of the issue
                                type: string
                                example: CPU utilization is high
                              uuid:
                                description: Unique identifier for the health event
                                type: string
                                example: '5'
                              url:
                                description: Optional URL associated with the issue
                                type: string
                                nullable: true
                                example: https://example.com:80/
                              timestamp:
                                description: Time when the event occurred
                                type: string
                                format: date-time
                                example: '2025-03-25T14:46:58.605Z'
                              lastNotifiedTimeStamp:
                                description: Last time notification was sent for this issue
                                type: string
                                format: date-time
                                example: '2025-08-06T06:53:22.206956Z'
                              cpuUtilizationPercentage:
                                description: CPU usage percentage
                                type: number
                                nullable: true
                                example: 80
                              freeSpacePercentage:
                                description: Free memory percentage
                                type: number
                                nullable: true
                                example: 8
                            title: healthevent
                      title: healthindicatorcategory
                    example:
                      cpu:
                        errors: []
                        warnings:
                          - uuid: '5'
                            detailedMessage: CPU utilization is high
                            timestamp: '2025-03-25T14:46:58.605Z'
                  consolidatedHealthIndicatorsStatus:
                    description: The consolidated status of all health indicators of the Managed Client. Null when there are no health indicators.
                    readOnly: true
                    nullable: true
                    type: string
                    enum:
                      - NORMAL
                      - UNDEFINED
                      - NOT_CONFIGURED
                      - NO_CLIENTS
                      - CONFIGURING
                      - WARNING
                      - ERROR
                      - FAILED
                      - BUSY
                      - null
                    example: NORMAL
                  cpos:
                    description: Indicates whether the Managed Client runs CPOS (the containerized platform).
                    readOnly: true
                    type: boolean
                    default: false
                    example: false
                  deployedProcesses:
                    description: The processes deployed on the Managed Client. Null when the client has reported none.
                    readOnly: true
                    nullable: true
                    type: array
                    items:
                      description: A process that is deployed on the Managed Client. The client reports these values; extra keys reported by the client are returned as they are.
                      type: object
                      title: Deployed Process
                      additionalProperties: true
                      properties:
                        name:
                          description: Name of the deployed process.
                          type: string
                          example: ccg
                        version:
                          description: Version of the deployed process.
                          type: string
                          example: '1068'
                        status:
                          description: Status of the deployed process, as reported by the client.
                          type: string
                          example: RUNNING
                        updateVersion:
                          description: Version that the process is being updated to, if an update is pending.
                          type: string
                          nullable: true
                          example: '1069'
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
