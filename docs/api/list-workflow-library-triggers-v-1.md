# List workflow library triggers

> This lists the workflow triggers available to you

## OpenAPI

```yaml GET /workflow-library/v1/triggers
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
  /workflow-library/v1/triggers:
    get:
      description: This lists the workflow triggers available to you
      operationId: listWorkflowLibraryTriggersV1
      security:
        - userAuth:
            - sp:workflow:read
            - sp:workflow:manage
      parameters:
        - in: query
          name: limit
          description: |-
            Max number of results to return.
            See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
          required: false
          example: 250
          schema:
            type: integer
            format: int32
            minimum: 0
            maximum: 250
            default: 250
        - in: query
          name: offset
          description: |-
            Offset into the full result set. Usually specified with *limit* to paginate through the results.
            See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
          required: false
          example: 0
          schema:
            type: integer
            format: int32
            minimum: 0
            default: 0
        - in: query
          name: filters
          required: false
          schema:
            type: string
          description: |-
            Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)

            Filtering is supported for the following fields and operators:

            **id**: *eq*

            **name**: *eq*

            **type**: *eq*
          example: id eq "idn:identity-attributes-changed"
      responses:
        '200':
          description: List of workflow triggers
          content:
            application/json:
              schema:
                type: array
                items:
                  title: Workflow Trigger
                  type: object
                  properties:
                    id:
                      type: string
                      description: Trigger ID. This is a static namespaced ID for the trigger.
                      example: idn:identity-attributes-changed
                    type:
                      description: Trigger type
                      type: string
                      enum:
                        - EVENT
                        - SCHEDULED
                        - EXTERNAL
                        - AccessRequestTrigger
                        - INTERNAL
                      example: EVENT
                    deprecated:
                      type: boolean
                      description: Whether the trigger is deprecated.
                      example: false
                      default: false
                    deprecatedBy:
                      type: string
                      format: date-time
                      description: Date the trigger was deprecated, if applicable.
                      example: '2023-01-01T00:00:00Z'
                    isSimulationEnabled:
                      type: boolean
                      description: Whether the trigger can be simulated.
                      example: false
                      default: false
                    outputSchema:
                      type: object
                      description: Example output schema
                      example: {}
                    name:
                      type: string
                      description: Trigger Name
                      example: Identity Attributes Changed
                    description:
                      type: string
                      description: Trigger Description
                      example: One or more identity attributes changed.
                    isDynamicSchema:
                      type: boolean
                      description: Determines whether the dynamic output schema is returned in place of the action's output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields.
                      example: false
                      default: false
                    inputExample:
                      type: object
                      description: Example trigger payload if applicable
                      nullable: true
                      externalDocs:
                        description: List of triggers and their input schemas
                        url: https://developer.sailpoint.com/docs/extensibility/event-triggers/available
                      example:
                        changes:
                          - attribute: department
                            newValue: marketing
                            oldValue: sales
                          - attribute: manager
                            newValue:
                              id: ee769173319b41d19ccec6c235423236c
                              name: mean.guy
                              type: IDENTITY
                            oldValue:
                              id: ee769173319b41d19ccec6c235423237b
                              name: nice.guy
                              type: IDENTITY
                          - attribute: email
                            newValue: john.doe@gmail.com
                            oldValue: john.doe@hotmail.com
                        identity:
                          id: ee769173319b41d19ccec6cea52f237b
                          name: john.doe
                          type: IDENTITY
                    inputSchema:
                      type: object
                      additionalProperties: true
                      description: JSON schema of the trigger payload, if the trigger defines one.
                      example:
                        type: object
                        properties:
                          requestId:
                            type: string
                    outputExample:
                      type: object
                      additionalProperties: true
                      description: Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable.
                      example:
                        output:
                          approvedBy:
                            - id: 327fc9ce7ae04ce2a306642f4a6cb3c7
                              name: SailPoint Support
                              type: IDENTITY
                    outputTranslationRules:
                      type: object
                      description: For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action's output that it is taken from.
                      additionalProperties:
                        type: object
                        properties:
                          actionId:
                            type: string
                            description: ID of the action whose output is used.
                            example: sp:generic-approval
                          path:
                            type: string
                            description: Path of the value in the action's output.
                            example: approvedBy
                      example:
                        approvedBy:
                          actionId: sp:generic-approval
                          path: approvedBy
                    requiredActions:
                      type: array
                      description: For `INTERNAL` triggers, the actions that the workflow must contain.
                      items:
                        type: object
                        properties:
                          id:
                            type: string
                            description: Action ID.
                            example: sp:generic-approval
                          version:
                            type: integer
                            description: Action version.
                            example: 1
                      example:
                        - id: sp:generic-approval
                          version: 1
                    formFields:
                      type: array
                      nullable: true
                      description: One or more inputs that the trigger accepts
                      example: []
                      items:
                        type: object
                        properties:
                          description:
                            type: string
                            description: Description of the form field
                            example: First value to compare
                          helpText:
                            type: string
                            description: Describes the form field in the UI
                            example: The name to give to this certification campaign.
                          label:
                            type: string
                            description: A human readable name for this form field in the UI
                            example: Campaign Name
                          name:
                            type: string
                            description: The name of the input attribute
                            example: name
                          required:
                            type: boolean
                            description: Denotes if this field is a required attribute
                            example: false
                            default: false
                          type:
                            description: The type of the form field. The list of types is defined by the workflow library data and grows over time. Known values include `text`, `textarea`, `boolean`, `email`, `url`, `number`, `json`, `checkbox`, `jsonpath`, `select`, `multiType`, `duration`, `toggle`, `formPicker`, `identityPicker`, `governanceGroupPicker`, `string`, `object`, `array`, `secret`, `keyValuePairs`, `sensitiveKeyValuePairs`, `emailPicker`, `advancedToggle`, `variableCreator`, `variableUpdater`, `htmlEditor`, `conditionBuilder`, `resultSelector`, `date`, `pagInstancePicker` and `pagCommandPicker`.
                            type: string
                            nullable: true
                            example: text
                          placeholder:
                            type: string
                            description: Placeholder text that the UI shows in the empty form field.
                            example: Enter a value
                          default:
                            description: Default value of the form field. Its type depends on the form field type.
                            nullable: true
                            example: false
                          valueOnly:
                            type: boolean
                            default: false
                            description: Whether the field only accepts a literal value (and not a JSONPath expression).
                            example: true
                          checkboxLabel:
                            type: string
                            description: Label that the UI shows next to a `checkbox` form field.
                            example: Send to all recipients
                          options:
                            type: array
                            description: The choices of a `select` or `multiType` form field. Each choice has a `label` and a `value` (or a `name` and `subfields` for `multiType`).
                            items:
                              type: object
                              additionalProperties: true
                            example:
                              - label: Low
                                value: LOW
                              - label: High
                                value: HIGH
                          config:
                            type: object
                            additionalProperties: true
                            description: Extra UI configuration of the form field, such as the subfields of an `advancedToggle` field.
                            example:
                              advancedSubfields:
                                - helpText: A JSONPath expression to limit the conditions under which this trigger starts the workflow.
                                  label: Filter
                                  name: filter
                                  required: false
                                  type: jsonpath
                          dynamicConfig:
                            type: object
                            additionalProperties: true
                            description: Configuration that the UI uses to load the choices of the form field from an API, such as the service, method and path of the request.
                            example:
                              method: GET
                              path: connector-instances
                              service: sp-connect
                        title: workflowlibraryformfields
                    filterMode:
                      type: array
                      description: Modes that the trigger uses, however no filterMode means the trigger is not filtered
                      items:
                        type: string
                        enum:
                          - basic
                          - advanced
                      example:
                        - basic
                        - advanced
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
