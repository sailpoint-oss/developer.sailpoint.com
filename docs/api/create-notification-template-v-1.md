# Create notification template

> This will update notification templates that are available in your tenant.

## OpenAPI

```yaml POST /notification-templates/v1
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
  /notification-templates/v1:
    post:
      description: |
        This will update notification templates that are available in your tenant. 
        Note that you cannot create new templates in your tenant, but you can use this to create custom notifications from existing templates.  First, copy the response body from the [get notification template endpoint](https://developer.sailpoint.com/docs/api/get-notification-template-v-1) for a template you wish to update and paste it into the request body for this endpoint.  
        Modify the fields you want to change and submit the POST request when ready.
      operationId: createNotificationTemplateV1
      security:
        - userAuth:
            - idn:notification-templates:create
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              title: Template Dto
              properties:
                key:
                  type: string
                  example: cloud_manual_work_item_summary
                  description: The key of the template
                name:
                  type: string
                  example: Task Manager Subscription
                  description: The name of the Task Manager Subscription
                medium:
                  type: string
                  description: The message medium. More mediums may be added in the future.
                  enum:
                    - EMAIL
                    - SLACK
                    - TEAMS
                  example: EMAIL
                locale:
                  type: string
                  description: The locale for the message text, a BCP 47 language tag.
                  example: en
                subject:
                  type: string
                  example: You have $numberOfPendingTasks $taskTasks to complete in ${__global.productName}.
                  description: The subject line in the template
                header:
                  type: string
                  nullable: true
                  example: null
                  deprecated: true
                  description: The header value is now located within the body field. If included with non-null values, will result in a 400.
                body:
                  type: string
                  example: Please go to the task manager
                  description: The body in the template
                footer:
                  type: string
                  nullable: true
                  example: null
                  deprecated: true
                  description: The footer value is now located within the body field. If included with non-null values, will result in a 400.
                from:
                  type: string
                  example: $__global.emailFromAddress
                  description: The "From:" address in the template
                replyTo:
                  type: string
                  example: $__global.emailFromAddress
                  description: The "Reply To" line in the template
                description:
                  type: string
                  example: Daily digest - sent if number of outstanding tasks for task owner > 0
                  description: The description in the template
                id:
                  type: string
                  example: c17bea3a-574d-453c-9e04-4365fbf5af0b
                  description: This is auto-generated.
                created:
                  type: string
                  format: date-time
                  description: The time when this template is created. This is auto-generated.
                  example: '2020-01-01T00:00:00.000000Z'
                modified:
                  type: string
                  format: date-time
                  description: The time when this template was last modified. This is auto-generated.
                  example: '2020-01-01T00:00:00.000000Z'
                slackTemplate:
                  allOf:
                    - type: object
                      title: Template Slack
                      nullable: true
                      properties:
                        key:
                          type: string
                          nullable: true
                          description: The template key
                        text:
                          type: string
                          description: The main text content of the Slack message
                          example: You have a new approval request
                        blocks:
                          type: string
                          nullable: true
                          description: JSON string of Slack Block Kit blocks for rich formatting
                        attachments:
                          type: string
                          description: JSON string of Slack attachments
                          example: '[]'
                        notificationType:
                          type: string
                          nullable: true
                          description: The type of notification
                        approvalId:
                          type: string
                          nullable: true
                          description: The approval request ID
                        requestId:
                          type: string
                          nullable: true
                          description: The request ID
                        requestedById:
                          type: string
                          nullable: true
                          description: The ID of the user who made the request
                        isSubscription:
                          type: boolean
                          nullable: true
                          default: false
                          description: Whether this is a subscription notification
                        autoApprovalData:
                          type: object
                          nullable: true
                          properties:
                            isAutoApproved:
                              type: string
                              nullable: true
                              description: Whether the request was auto-approved
                            itemId:
                              type: string
                              nullable: true
                              description: The item ID
                            itemType:
                              type: string
                              nullable: true
                              description: The item type
                            autoApprovalMessageJSON:
                              type: string
                              nullable: true
                              description: JSON message for auto-approval
                            autoApprovalTitle:
                              type: string
                              nullable: true
                              description: Title for auto-approval
                        customFields:
                          type: object
                          nullable: true
                          properties:
                            requestType:
                              type: string
                              nullable: true
                              description: The type of request
                            containsDeny:
                              type: string
                              nullable: true
                              description: Whether the request contains a deny action
                            campaignId:
                              type: string
                              nullable: true
                              description: The campaign ID
                            campaignStatus:
                              type: string
                              nullable: true
                              description: The campaign status
                    - nullable: true
                teamsTemplate:
                  allOf:
                    - type: object
                      title: Template Teams
                      nullable: true
                      properties:
                        key:
                          type: string
                          nullable: true
                          description: The template key
                        title:
                          type: string
                          nullable: true
                          description: The title of the Teams message
                        text:
                          type: string
                          description: The main text content of the Teams message
                          example: You have a new approval request
                        messageJson:
                          type: string
                          nullable: true
                          description: JSON string (a Velocity template) of the Teams adaptive card
                          example: '{"type": "AdaptiveCard", "body": [{"type": "TextBlock", "text": "**Request submitted**"}]}'
                        isSubscription:
                          type: boolean
                          nullable: true
                          default: false
                          description: Whether this is a subscription notification
                        approvalId:
                          type: string
                          nullable: true
                          description: The approval request ID
                        requestId:
                          type: string
                          nullable: true
                          description: The request ID
                        requestedById:
                          type: string
                          nullable: true
                          description: The ID of the user who made the request
                        notificationType:
                          type: string
                          nullable: true
                          description: The type of notification
                        autoApprovalData:
                          type: object
                          nullable: true
                          properties:
                            isAutoApproved:
                              type: string
                              nullable: true
                              description: Whether the request was auto-approved
                            itemId:
                              type: string
                              nullable: true
                              description: The item ID
                            itemType:
                              type: string
                              nullable: true
                              description: The item type
                            autoApprovalMessageJSON:
                              type: string
                              nullable: true
                              description: JSON message for auto-approval
                            autoApprovalTitle:
                              type: string
                              nullable: true
                              description: Title for auto-approval
                        customFields:
                          type: object
                          nullable: true
                          properties:
                            requestType:
                              type: string
                              nullable: true
                              description: The type of request
                            containsDeny:
                              type: string
                              nullable: true
                              description: Whether the request contains a deny action
                            campaignId:
                              type: string
                              nullable: true
                              description: The campaign ID
                            campaignStatus:
                              type: string
                              nullable: true
                              description: The campaign status
                    - nullable: true
                inboxTemplate:
                  type: object
                  nullable: true
                  additionalProperties: true
                  description: The in-app inbox version of the template, for the INBOX medium. It is null for templates that have no inbox version.
                  example: null
              required:
                - key
                - medium
                - locale
      responses:
        '201':
          description: The custom template that was created
          content:
            application/json:
              schema:
                type: object
                title: Template Dto
                properties:
                  key:
                    type: string
                    example: cloud_manual_work_item_summary
                    description: The key of the template
                  name:
                    type: string
                    example: Task Manager Subscription
                    description: The name of the Task Manager Subscription
                  medium:
                    type: string
                    description: The message medium. More mediums may be added in the future.
                    enum:
                      - EMAIL
                      - SLACK
                      - TEAMS
                    example: EMAIL
                  locale:
                    type: string
                    description: The locale for the message text, a BCP 47 language tag.
                    example: en
                  subject:
                    type: string
                    example: You have $numberOfPendingTasks $taskTasks to complete in ${__global.productName}.
                    description: The subject line in the template
                  header:
                    type: string
                    nullable: true
                    example: null
                    deprecated: true
                    description: The header value is now located within the body field. If included with non-null values, will result in a 400.
                  body:
                    type: string
                    example: Please go to the task manager
                    description: The body in the template
                  footer:
                    type: string
                    nullable: true
                    example: null
                    deprecated: true
                    description: The footer value is now located within the body field. If included with non-null values, will result in a 400.
                  from:
                    type: string
                    example: $__global.emailFromAddress
                    description: The "From:" address in the template
                  replyTo:
                    type: string
                    example: $__global.emailFromAddress
                    description: The "Reply To" line in the template
                  description:
                    type: string
                    example: Daily digest - sent if number of outstanding tasks for task owner > 0
                    description: The description in the template
                  id:
                    type: string
                    example: c17bea3a-574d-453c-9e04-4365fbf5af0b
                    description: This is auto-generated.
                  created:
                    type: string
                    format: date-time
                    description: The time when this template is created. This is auto-generated.
                    example: '2020-01-01T00:00:00.000000Z'
                  modified:
                    type: string
                    format: date-time
                    description: The time when this template was last modified. This is auto-generated.
                    example: '2020-01-01T00:00:00.000000Z'
                  slackTemplate:
                    allOf:
                      - type: object
                        title: Template Slack
                        nullable: true
                        properties:
                          key:
                            type: string
                            nullable: true
                            description: The template key
                          text:
                            type: string
                            description: The main text content of the Slack message
                            example: You have a new approval request
                          blocks:
                            type: string
                            nullable: true
                            description: JSON string of Slack Block Kit blocks for rich formatting
                          attachments:
                            type: string
                            description: JSON string of Slack attachments
                            example: '[]'
                          notificationType:
                            type: string
                            nullable: true
                            description: The type of notification
                          approvalId:
                            type: string
                            nullable: true
                            description: The approval request ID
                          requestId:
                            type: string
                            nullable: true
                            description: The request ID
                          requestedById:
                            type: string
                            nullable: true
                            description: The ID of the user who made the request
                          isSubscription:
                            type: boolean
                            nullable: true
                            default: false
                            description: Whether this is a subscription notification
                          autoApprovalData:
                            type: object
                            nullable: true
                            properties:
                              isAutoApproved:
                                type: string
                                nullable: true
                                description: Whether the request was auto-approved
                              itemId:
                                type: string
                                nullable: true
                                description: The item ID
                              itemType:
                                type: string
                                nullable: true
                                description: The item type
                              autoApprovalMessageJSON:
                                type: string
                                nullable: true
                                description: JSON message for auto-approval
                              autoApprovalTitle:
                                type: string
                                nullable: true
                                description: Title for auto-approval
                          customFields:
                            type: object
                            nullable: true
                            properties:
                              requestType:
                                type: string
                                nullable: true
                                description: The type of request
                              containsDeny:
                                type: string
                                nullable: true
                                description: Whether the request contains a deny action
                              campaignId:
                                type: string
                                nullable: true
                                description: The campaign ID
                              campaignStatus:
                                type: string
                                nullable: true
                                description: The campaign status
                      - nullable: true
                  teamsTemplate:
                    allOf:
                      - type: object
                        title: Template Teams
                        nullable: true
                        properties:
                          key:
                            type: string
                            nullable: true
                            description: The template key
                          title:
                            type: string
                            nullable: true
                            description: The title of the Teams message
                          text:
                            type: string
                            description: The main text content of the Teams message
                            example: You have a new approval request
                          messageJson:
                            type: string
                            nullable: true
                            description: JSON string (a Velocity template) of the Teams adaptive card
                            example: '{"type": "AdaptiveCard", "body": [{"type": "TextBlock", "text": "**Request submitted**"}]}'
                          isSubscription:
                            type: boolean
                            nullable: true
                            default: false
                            description: Whether this is a subscription notification
                          approvalId:
                            type: string
                            nullable: true
                            description: The approval request ID
                          requestId:
                            type: string
                            nullable: true
                            description: The request ID
                          requestedById:
                            type: string
                            nullable: true
                            description: The ID of the user who made the request
                          notificationType:
                            type: string
                            nullable: true
                            description: The type of notification
                          autoApprovalData:
                            type: object
                            nullable: true
                            properties:
                              isAutoApproved:
                                type: string
                                nullable: true
                                description: Whether the request was auto-approved
                              itemId:
                                type: string
                                nullable: true
                                description: The item ID
                              itemType:
                                type: string
                                nullable: true
                                description: The item type
                              autoApprovalMessageJSON:
                                type: string
                                nullable: true
                                description: JSON message for auto-approval
                              autoApprovalTitle:
                                type: string
                                nullable: true
                                description: Title for auto-approval
                          customFields:
                            type: object
                            nullable: true
                            properties:
                              requestType:
                                type: string
                                nullable: true
                                description: The type of request
                              containsDeny:
                                type: string
                                nullable: true
                                description: Whether the request contains a deny action
                              campaignId:
                                type: string
                                nullable: true
                                description: The campaign ID
                              campaignStatus:
                                type: string
                                nullable: true
                                description: The campaign status
                      - nullable: true
                  inboxTemplate:
                    type: object
                    nullable: true
                    additionalProperties: true
                    description: The in-app inbox version of the template, for the INBOX medium. It is null for templates that have no inbox version.
                    example: null
                required:
                  - key
                  - medium
                  - locale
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
