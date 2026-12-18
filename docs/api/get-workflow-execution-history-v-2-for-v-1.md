# Get updated workflow execution history

> Gets a workflow execution history, trigger input, and workflow definition of a single workflow execution.  Workflow executions are available for up to 90 days before being archived.  If you attempt to access a workflow execution that has been archived, you will receive a 404 Not Found.

## OpenAPI

```yaml GET /workflow-executions/v1/{id}/history-v2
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
  /workflow-executions/v1/{id}/history-v2:
    get:
      description: Gets a workflow execution history, trigger input, and workflow definition of a single workflow execution.  Workflow executions are available for up to 90 days before being archived.  If you attempt to access a workflow execution that has been archived, you will receive a 404 Not Found.
      operationId: getWorkflowExecutionHistoryV2ForV1
      security:
        - userAuth:
            - sp:workflow-execution:read
      parameters:
        - name: id
          in: path
          description: Id of the workflow execution
          required: true
          x-sailpoint-resource-operation-id: getWorkflowExecutionsV1
          style: simple
          explode: false
          schema:
            type: string
            example: c17bea3a-574d-453c-9e04-4365fbf5af0b
      responses:
        '200':
          description: List of workflow workflow definition, execution events, and workflow trigger for the given workflow execution
          content:
            application/json:
              schema:
                allOf:
                  - type: object
                    properties:
                      definition:
                        type: object
                        nullable: true
                        description: The map of steps that the workflow will execute. It can be null in responses for a workflow that has no definition yet.
                        properties:
                          start:
                            type: string
                            description: The name of the starting step.
                            example: Send Email Test
                          steps:
                            type: object
                            description: One or more step objects that comprise this workflow.  Please see the Workflow documentation to see the JSON schema for each step type.
                            additionalProperties: true
                            example:
                              Send Email:
                                actionId: sp:send-email
                                attributes:
                                  body: This is a test
                                  from: sailpoint@sailpoint.com
                                  recipientId.$: $.identity.id
                                  subject: test
                                nextStep: success
                                selectResult: null
                                type: ACTION
                              success:
                                type: success
                        title: workflowdefinition
                      history:
                        type: array
                        description: List of workflow execution events for the given workflow execution
                        items:
                          type: object
                          properties:
                            type:
                              type: string
                              description: The type of event
                              enum:
                                - WorkflowExecutionScheduled
                                - WorkflowExecutionStarted
                                - WorkflowExecutionCompleted
                                - WorkflowExecutionFailed
                                - WorkflowTaskScheduled
                                - WorkflowTaskStarted
                                - WorkflowTaskCompleted
                                - WorkflowTaskFailed
                                - ActivityTaskScheduled
                                - ActivityTaskStarted
                                - ActivityTaskCompleted
                                - ActivityTaskFailed
                                - StartChildWorkflowExecutionInitiated
                                - ChildWorkflowExecutionStarted
                                - ChildWorkflowExecutionCompleted
                                - ChildWorkflowExecutionFailed
                              example: WorkflowTaskScheduled
                            timestamp:
                              type: string
                              format: date-time
                              description: The date-time when the event occurred
                              example: '2022-02-07T20:13:31.640618296Z'
                            attributes:
                              type: object
                              description: Additional attributes associated with the event
                              example: {}
                          title: workflowexecutionevent
                      trigger:
                        type: object
                        nullable: true
                        description: The trigger that starts the workflow. It is null in list responses for a workflow that has no trigger.
                        required:
                          - type
                          - attributes
                        properties:
                          type:
                            type: string
                            enum:
                              - EVENT
                              - EXTERNAL
                              - SCHEDULED
                              - AccessRequestTrigger
                              - ''
                            example: EVENT
                            description: The trigger type. `AccessRequestTrigger` is used by workflows that are attached to access requests.
                          displayName:
                            type: string
                            nullable: true
                            description: The trigger display name
                          mode:
                            type: string
                            description: Mode used by the trigger.
                            enum:
                              - basic
                              - advanced
                            example: advanced
                          attributes:
                            nullable: true
                            anyOf:
                              - title: Event Trigger Attributes
                                type: object
                                description: Attributes related to an IdentityNow ETS event
                                additionalProperties:
                                  type: string
                                  description: For the `idn:identity-created` and `sp:form-submitted` triggers, the UI stores the chosen operator of the `attributeToFilter` field in a key named `operator` followed by the field name, such as `operatorDepartment`.
                                required:
                                  - id
                                properties:
                                  id:
                                    type: string
                                    description: The unique ID of the trigger
                                    example: idn:identity-attributes-changed
                                    nullable: true
                                  filter.$:
                                    type: string
                                    description: JSON path expression that will limit which events the trigger will fire on. When the trigger's `mode` is `basic`, this must match the expression compiled from `filterDefinition`.
                                    example: $.changes[?(@.attribute == "manager")]
                                    nullable: true
                                  filterDefinition:
                                    type: object
                                    description: Basic-mode filter that `filter.$` is compiled from. Required when the trigger's `mode` is `basic`, and must be omitted otherwise.
                                    nullable: true
                                    required:
                                      - path
                                      - conditions
                                    properties:
                                      path:
                                        type: string
                                        description: Collection in the event payload that the conditions are applied to, such as `changes` or `accountRequests`. Use `$` to apply the conditions to the root of the payload.
                                        example: changes
                                      logic:
                                        type: string
                                        description: How the conditions are combined. Defaults to `and` when omitted.
                                        enum:
                                          - and
                                          - or
                                        example: and
                                      conditions:
                                        type: array
                                        description: Conditions evaluated against each item in `path`.
                                        minItems: 1
                                        maxItems: 5
                                        items:
                                          type: object
                                          description: A single field comparison.
                                          required:
                                            - path
                                            - operator
                                          properties:
                                            path:
                                              type: string
                                              description: Dot-separated path to the field to compare, relative to each item in the filter's `path`.
                                              example: attribute
                                            operator:
                                              type: string
                                              description: Comparison operator. `string` fields support `==`, `!=`, `=~`, `size`, `contains`, `is empty`, `is not empty`, `is null` and `is not null`. `number` fields support `==`, `!=`, `<`, `<=`, `>`, `>=`, `is null` and `is not null`. `boolean` fields support `==`, `!=`, `is null` and `is not null`.
                                              example: '=='
                                            type:
                                              type: string
                                              description: Data type of the field at `path`, which determines how `value` is compared.
                                              enum:
                                                - string
                                                - number
                                                - boolean
                                              example: string
                                            value:
                                              description: Value to compare the field against. Omit for `is empty`, `is not empty`, `is null` and `is not null`. Use a 64-bit integer for `number` fields and for `size`. Use `true` or `false` for `boolean` fields, and a regular expression literal such as `/^john/i` for `=~`. JSONPath and inline expressions are not allowed.
                                              nullable: true
                                              oneOf:
                                                - type: string
                                                - type: integer
                                                  format: int64
                                                - type: boolean
                                              example: manager
                                  integrationId:
                                    type: string
                                    description: Vendor integration ID of the OAuth client of an external trigger. It is null for other triggers and for external triggers that use a personal client. Always returned in responses.
                                    example: null
                                    nullable: true
                                  description:
                                    type: string
                                    description: Description of the event trigger
                                    example: Triggered when an identity's manager attribute changes
                                    nullable: true
                                  attributeToFilter:
                                    type: string
                                    description: For the `sp:form-submitted` trigger, the name of the form element to filter on. Use it with `operatorValue` and `attributeValue`. For other event triggers this is a legacy field from the earlier trigger filter picker; use `filterDefinition` with `mode` set to `basic` instead. Create and update requests that set this field for the `idn:identity-attributes-changed` or `idn:identity-created` trigger are rejected.
                                    example: department
                                    nullable: true
                                  operatorValue:
                                    type: string
                                    description: For the `sp:form-submitted` trigger, the operator that compares the `attributeToFilter` form element with `attributeValue`, such as `StringEquals`, `StringContains`, `StringStartsWith`, `NumericGreaterThan`, `BooleanEquals` or `ArrayAnyOf`. Create and update requests that set this field for the `idn:identity-created` trigger are rejected.
                                    example: StringEquals
                                    nullable: true
                                  attributeValue:
                                    type: string
                                    description: For the `sp:form-submitted` trigger, the value the `attributeToFilter` form element is compared with. For `ArrayAnyOf`, use a list such as `['HR', 'IT']`. Create and update requests that set this field for the `idn:identity-created` trigger are rejected.
                                    example: IT
                                    nullable: true
                                  formDefinitionId:
                                    type: string
                                    description: For the `sp:form-submitted` trigger, the ID of the form whose submission starts the workflow. Required when `filter.$` is not set. When `filter.$` is not set, the trigger filter is built from this ID, narrowed by `attributeToFilter`, `operatorValue` and `attributeValue` when all three are set.
                                    example: 49841cb8-00a5-4fbd-9888-8bbb28d48331
                                    nullable: true
                              - title: External Trigger Attributes
                                type: object
                                description: Attributes related to an external trigger
                                additionalProperties: false
                                properties:
                                  id:
                                    type: string
                                    description: The ID of the external trigger. It is always `idn:external-http` in responses.
                                    example: idn:external-http
                                    nullable: true
                                  integrationId:
                                    type: string
                                    description: Vendor integration ID of the OAuth client of an external trigger. It is null for other triggers and for external triggers that use a personal client. Always returned in responses.
                                    example: null
                                    nullable: true
                                  name:
                                    type: string
                                    description: A unique name for the external trigger
                                    example: search-and-notify
                                    nullable: true
                                  description:
                                    type: string
                                    description: Additional context about the external trigger
                                    example: Run a search and notify the results
                                    nullable: true
                                  clientId:
                                    type: string
                                    description: OAuth Client ID to authenticate with this trigger
                                    example: 87e239b2-b85b-4bde-b9a7-55bf304ddcdc
                                    nullable: true
                                  url:
                                    type: string
                                    description: URL to invoke this workflow
                                    example: https://example-tenant.api.identitynow.com/workflows/v1/execute/external/c79e0079-562c-4df5-aa73-60a9e25c916d
                                    nullable: true
                              - title: Scheduled Trigger Attributes
                                type: object
                                description: Attributes related to a scheduled trigger
                                additionalProperties: false
                                required:
                                  - frequency
                                properties:
                                  id:
                                    type: string
                                    description: The ID of the scheduled trigger. It is always `idn:cron-schedule` in responses.
                                    example: idn:cron-schedule
                                    nullable: true
                                  integrationId:
                                    type: string
                                    description: Vendor integration ID of the OAuth client of an external trigger. It is null for other triggers and for external triggers that use a personal client. Always returned in responses.
                                    example: null
                                    nullable: true
                                  frequency:
                                    type: string
                                    description: Frequency of execution. It is required when you create or update a workflow with a scheduled trigger. For `cronSchedule`, set `cronString`; for the other values, set the matching `dailyTimes`, `weekly*`, `monthly*` or `yearly*` fields, and the API builds the cron expression.
                                    example: daily
                                    enum:
                                      - daily
                                      - weekly
                                      - monthly
                                      - yearly
                                      - cronSchedule
                                      - null
                                    nullable: true
                                  timeZone:
                                    type: string
                                    description: Time zone identifier
                                    example: America/Chicago
                                    nullable: true
                                  cronString:
                                    type: string
                                    description: A valid CRON expression
                                    externalDocs:
                                      description: CRON expression editor
                                      url: https://crontab.guru/
                                    example: 0 9 * * 1
                                    nullable: true
                                  dailyTimes:
                                    type: array
                                    items:
                                      type: string
                                    description: Scheduled execution times of a daily schedule.
                                    example:
                                      - '09:00'
                                    nullable: true
                                  weeklyDays:
                                    type: array
                                    items:
                                      type: string
                                    example:
                                      - Monday
                                      - Thursday
                                    description: Scheduled days of the week for execution
                                    nullable: true
                                  weeklyTimes:
                                    type: array
                                    items:
                                      type: string
                                    example:
                                      - '09:00'
                                    description: Scheduled execution times of a weekly schedule
                                    nullable: true
                                  monthlyScheduleType:
                                    type: string
                                    description: Type of a monthly schedule, such as specific dates or relative dates.
                                    example: dates
                                    nullable: true
                                  monthlyDates:
                                    type: array
                                    items:
                                      type: string
                                    description: Days of the month of a monthly schedule.
                                    example:
                                      - '1'
                                      - '15'
                                    nullable: true
                                  monthlyTimes:
                                    type: array
                                    items:
                                      type: string
                                    description: Scheduled execution times of a monthly schedule.
                                    example:
                                      - '09:00'
                                    nullable: true
                                  monthlyRelativeDates:
                                    type: array
                                    items: {}
                                    description: Relative dates of a monthly schedule, such as the first Monday of the month.
                                    example: []
                                    nullable: true
                                  yearlyScheduleType:
                                    type: string
                                    description: Type of a yearly schedule, such as specific dates or relative dates.
                                    example: dates
                                    nullable: true
                                  yearlyMonths:
                                    type: array
                                    items:
                                      type: string
                                    description: Months of a yearly schedule.
                                    example:
                                      - January
                                    nullable: true
                                  yearlyDates:
                                    type: array
                                    items:
                                      type: string
                                    description: Days of the month of a yearly schedule.
                                    example:
                                      - '1'
                                    nullable: true
                                  yearlyTimes:
                                    type: array
                                    items:
                                      type: string
                                    example:
                                      - '1969-12-31T09:00:00.000Z'
                                    description: Scheduled execution times
                                    nullable: true
                                  yearlyRelativeMonths:
                                    type: array
                                    items:
                                      type: string
                                    description: Months of a yearly schedule with relative dates.
                                    example:
                                      - January
                                    nullable: true
                                  yearlyRelativeDates:
                                    type: array
                                    items: {}
                                    description: Relative dates of a yearly schedule, such as the first Monday of the month.
                                    example: []
                                    nullable: true
                            description: Workflow Trigger Attributes.
                        title: workflowtrigger
                title: workflowexecutionhistory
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
