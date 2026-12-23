# Get managed client health indicators

> Get a managed client's health indicators, using its ID.

## OpenAPI

```yaml GET /managed-clients/v1/{id}/health-indicators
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
  /managed-clients/v1/{id}/health-indicators:
    get:
      description: Get a managed client's health indicators, using its ID.
      operationId: getManagedClientHealthIndicatorsV1
      security:
        - userAuth:
            - idn:remote-client:manage
        - applicationAuth:
            - idn:remote-client:manage
      parameters:
        - name: id
          in: path
          description: Managed client ID to get health indicators for.
          required: true
          x-sailpoint-resource-operation-id: getManagedClientsV1
          schema:
            type: string
            example: 4440278c-0ce2-41ee-a0a9-f5cfd5e8d3b7
      responses:
        '200':
          description: Response with the managed client health indicators, with the given ID.
          content:
            application/json:
              schema:
                description: Health Indicators for a Managed Client
                type: object
                title: Managed Client Health Indicators
                required:
                  - body
                  - status
                  - type
                  - timestamp
                properties:
                  body:
                    description: Health indicator details from the Managed Client
                    type: object
                    required:
                      - id
                      - clusterId
                      - apiUser
                      - hostname
                      - status
                      - product
                      - platform_version
                      - os_version
                      - os_type
                      - hypervisor
                      - consolidatedHealthIndicatorsStatus
                      - health_indicators
                    properties:
                      alertKey:
                        description: Health indicator alert key
                        readOnly: true
                        nullable: true
                        type: string
                        example: ''
                      id:
                        description: Unique identifier for the health report
                        nullable: true
                        type: string
                        example: 9fe8f1cc-2fd2-4675-a8cf-af4b43488ca2
                      clusterId:
                        description: Cluster ID the health report belongs to
                        nullable: true
                        type: string
                        example: c2a2139cbc754e42b4279a69ec5f58ec
                      apiUser:
                        description: API user ID sending the health data
                        nullable: true
                        type: string
                        example: 9fe8f1cc-2fd2-4675-a8cf-af4b43488ca2
                      ccg_etag:
                        description: ETag value for CCG version control
                        nullable: true
                        type: string
                        example: c95e5c4417952dbcc9b4974999ece14e
                      ccg_pin:
                        description: PIN value for CCG validation
                        nullable: true
                        type: string
                        example: NONE
                      cookbook_etag:
                        description: ETag for cookbook version
                        nullable: true
                        type: string
                        example: 3018-master-2ce6ac16-20250717124641-3077-master-a101b5fe-20250722162527
                      hostname:
                        description: Hostname of the Managed Client
                        nullable: true
                        type: string
                        example: Testing1
                      internal_ip:
                        description: Internal IP address of the Managed Client
                        nullable: true
                        type: string
                        example: 172.18.54.5
                      lastSeen:
                        description: Epoch timestamp (in millis) when last seen
                        nullable: true
                        type: string
                        example: '1754465728720'
                      sinceSeen:
                        description: Seconds since last seen
                        nullable: true
                        type: string
                        example: '23195'
                      sinceSeenMillis:
                        description: Milliseconds since last seen
                        nullable: true
                        type: string
                        example: '23195'
                      localDev:
                        description: Indicates if this is a local development instance
                        type: boolean
                        default: false
                        example: false
                      stacktrace:
                        description: Stacktrace associated with any error, if available
                        nullable: true
                        type: string
                      state:
                        description: Optional state value from the client
                        nullable: true
                        type: string
                      status:
                        description: Status of the client at the time of report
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
                        example: NORMAL
                      uuid:
                        description: Optional UUID from the client
                        nullable: true
                        type: string
                      product:
                        description: Product type (e.g., idn)
                        nullable: true
                        type: string
                        example: idn
                      va_version:
                        description: VA version installed on the client
                        nullable: true
                        type: string
                      platform_version:
                        description: Version of the platform on which VA is running
                        nullable: true
                        type: string
                        example: '2'
                      os_version:
                        description: Operating system version
                        nullable: true
                        type: string
                        example: 4230.2.1
                      os_type:
                        description: Operating system type
                        nullable: true
                        type: string
                        example: flatcar
                      hypervisor:
                        description: Virtualization platform used
                        nullable: true
                        type: string
                        example: vmware
                      consolidatedHealthIndicatorsStatus:
                        description: Consolidated health indicator status. Null when the client has reported no health indicators.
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
                        example: ERROR
                      lastNotifiedCcgVersion:
                        description: The last CCG version for which notification was sent
                        nullable: true
                        type: string
                        example: '1068'
                      deployedProcesses:
                        description: Information about deployed processes. Null when the client has reported none.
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
                      health_indicators:
                        description: Health indicators grouped by category. The categories are keys reported by the client (for example `container`, `memory` or `cpu`). Null when the client has reported no health indicators.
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
                        properties:
                          container:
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
                          memory:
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
                          cpu:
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
                  status:
                    description: Top-level status of the Managed Client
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
                    example: NORMAL
                  type:
                    description: Type of the Managed Client
                    type: string
                    enum:
                      - VA
                      - CCG
                    example: VA
                  timestamp:
                    description: Timestamp when this report was generated
                    type: string
                    format: date-time
                    example: '2025-08-06T07:35:28.722300Z'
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
