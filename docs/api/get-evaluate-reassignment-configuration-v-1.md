# Evaluate reassignment configuration

> Evaluates the Reassignment Configuration for an `Identity` to determine if work items for the specified type should be reassigned. If a valid Reassignment Configuration is found for the identity & work type, then a lookup is initiated which recursively fetches the Reassignment Configuration for the next `TargetIdentity` until no more results are found or a max depth of 5. That lookup trail is provided in the response and the final reassigned identity in the lookup list is returned as the `reassignToId` property. If no Reassignment Configuration is found for the specified identity & config type then the requested Identity ID will be used as the `reassignToId` value and the lookupTrail node will be empty.

## OpenAPI

```yaml GET /reassignment-configurations/v1/{identityId}/evaluate/{configType}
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
  /reassignment-configurations/v1/{identityId}/evaluate/{configType}:
    get:
      description: Evaluates the Reassignment Configuration for an `Identity` to determine if work items for the specified type should be reassigned. If a valid Reassignment Configuration is found for the identity & work type, then a lookup is initiated which recursively fetches the Reassignment Configuration for the next `TargetIdentity` until no more results are found or a max depth of 5. That lookup trail is provided in the response and the final reassigned identity in the lookup list is returned as the `reassignToId` property. If no Reassignment Configuration is found for the specified identity & config type then the requested Identity ID will be used as the `reassignToId` value and the lookupTrail node will be empty.
      operationId: getEvaluateReassignmentConfigurationV1
      security:
        - userAuth:
            - idn:reassignment-configuration:manage
      parameters:
        - in: path
          name: identityId
          required: true
          x-sailpoint-resource-operation-id: listIdentitiesV1
          schema:
            type: string
          description: unique identity id
          example: 2c91808781a71ddb0181b9090b5c504e
        - in: path
          name: configType
          required: true
          schema:
            type: string
            description: Enum list of valid work types that can be selected for a Reassignment Configuration
            enum:
              - ACCESS_REQUESTS
              - CERTIFICATIONS
              - MANUAL_TASKS
              - GENERIC_APPROVALS
            example: ACCESS_REQUESTS
            title: configtypeenum
          description: Reassignment work type
          example: accessRequests
        - in: query
          name: exclusionFilters
          required: false
          schema:
            type: array
            items:
              type: string
          description: 'Exclusion filters that disable parts of the reassignment evaluation. Possible values are listed below: - `SELF_REVIEW_DELEGATION`: This will exclude delegations of self-review reassignments'
          example: SELF_REVIEW_DELEGATION
        - in: query
          name: requestedBy
          required: false
          schema:
            type: string
          description: ID of the identity that requested the work item (for example, the requester of an access request). Required together with `requestedFor` unless `exclusionFilters` contains `SELF_REVIEW_DELEGATION`; otherwise the API returns 400.
          example: 2c91808781a71ddb0181b9090b5c504f
        - in: query
          name: requestedFor
          required: false
          schema:
            type: string
          description: ID of the identity that the work item is for (for example, the identity that access is requested for). Required together with `requestedBy` unless `exclusionFilters` contains `SELF_REVIEW_DELEGATION`; otherwise the API returns 400.
          example: 2c91808781a71ddb0181b9090b5c5050
        - name: X-SailPoint-Experimental
          in: header
          description: Use this header to enable this experimental API.
          example: true
          schema:
            type: string
            default: true
          required: true
      responses:
        '200':
          description: Evaluated Reassignment Configuration
          content:
            application/json:
              schema:
                type: object
                description: The response body for Evaluate Reassignment Configuration
                properties:
                  reassignToId:
                    type: string
                    description: The Identity ID which should be the recipient of any work items sent to a specific identity & work type
                    example: 869320b6b6f34a169b6178b1a865e66f
                  lookupTrail:
                    type: array
                    description: List of Reassignments found by looking up the next `TargetIdentity` in a ReassignmentConfiguration
                    items:
                      type: object
                      description: The definition of an Identity according to the Reassignment Configuration service
                      properties:
                        reassignedToId:
                          type: string
                          description: The ID of the Identity who work is reassigned to
                          example: 869320b6b6f34a169b6178b1a865e66f
                        reassignedToName:
                          type: string
                          description: The name of the Identity who work is reassigned to. Empty when the name is not known.
                          example: Jane Doe
                        reassignedFromId:
                          type: string
                          description: The ID of the Identity who work is reassigned from
                          example: 51948a8f306a4e7a9a6f8f5d032fa59e
                        reassignedFromName:
                          type: string
                          description: The name of the Identity who work is reassigned from. Empty when the name is not known.
                          example: John Smith
                        reassignmentType:
                          description: Reassignment type
                          type: string
                          enum:
                            - MANUAL_REASSIGNMENT,
                            - AUTOMATIC_REASSIGNMENT,
                            - AUTO_ESCALATION,
                            - SELF_REVIEW_DELEGATION
                          example: AUTOMATIC_REASSIGNMENT
                          title: reassignmenttypeenum
                      title: lookupstep
                title: evaluateresponse
              examples:
                empty:
                  summary: Evaluate response when no reassignment configuration is found
                  value:
                    reassignToId: 2c9180825a6c1adc015a71c9023f0818
                    lookupTrail: []
                longTrail:
                  summary: Evaluate response when a long reassignment trail is found
                  value:
                    reassignToId: 2c9180825a6c1adc015a71c9023f0818
                    lookupTrail:
                      - reassignedToId: 2c918084575812550157589064f33b89
                        reassignedFromId: 2c9180825a6c1adc015a71c9023f0818
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                      - reassignedToId: 073204941f3f49c0b3a3c49d1c17ef0e
                        reassignedFromId: 2c918084575812550157589064f33b89
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                      - reassignedToId: 31d9c631f5574571a935aaa48a6255df
                        reassignedFromId: 073204941f3f49c0b3a3c49d1c17ef0e
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                      - reassignedToId: 279de502e5dc43f4854e1b96f57c578f
                        reassignedFromId: 31d9c631f5574571a935aaa48a6255df
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                selfReview:
                  summary: Evaluate response when a self-review is found and manager or org admin escalation is applied
                  value:
                    reassignToId: 2c9180825a6c1adc015a71c9023f0818
                    lookupTrail:
                      - reassignedToId: 2c918084575812550157589064f33b89
                        reassignedFromId: 2c9180825a6c1adc015a71c9023f0818
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                      - reassignedToId: 073204941f3f49c0b3a3c49d1c17ef0e
                        reassignedFromId: 2c918084575812550157589064f33b89
                        reassignmentType: AUTOMATIC_REASSIGNMENT
                      - reassignedToId: 31d9c631f5574571a935aaa48a6255df
                        reassignedFromId: 073204941f3f49c0b3a3c49d1c17ef0e
                        reassignmentType: SELF_REVIEW_DELEGATION
                      - reassignedToId: 279de502e5dc43f4854e1b96f57c578f
                        reassignedFromId: 31d9c631f5574571a935aaa48a6255df
                        reassignmentType: AUTOMATIC_REASSIGNMENT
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
