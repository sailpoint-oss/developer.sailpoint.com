# Access request decision

> This event trigger fires after an access request is approved or denied.

## OpenAPI

```yaml EVENT webhook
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
  webhook:
    event:
      description: |-
        This event trigger fires after an access request is approved or denied.
        This is a `FIRE_AND_FORGET` event trigger.  You can have a maximum of 50 subscriptions for this trigger. For more information about this event trigger, refer to [Access Request Decision](https://developer.sailpoint.com/docs/extensibility/event-triggers/triggers/access-request-decision).
      operationId: accessRequestDecisionEvent
      security:
        - userAuth:
            - sp:trigger-service-subscriptions:manage
      requestBody:
        required: true
        content:
          application/json:
            schema:
              title: Access Request Post Approval
              type: object
              required:
                - accessRequestId
                - requestedFor
                - requestedItemsStatus
                - requestedBy
              properties:
                accessRequestId:
                  type: string
                  description: The unique ID of the access request.
                  example: 2c91808b6ef1d43e016efba0ce470904
                requestedFor:
                  required:
                    - id
                    - type
                    - name
                  type: array
                  description: Identities access was requested for.
                  items:
                    type: object
                    description: Identity the access item is requested for.
                    properties:
                      type:
                        type: string
                        description: DTO type of identity the access item is requested for.
                        enum:
                          - IDENTITY
                        example: IDENTITY
                      id:
                        type: string
                        description: ID of identity the access item is requested for.
                        example: 2c4180a46faadee4016fb4e018c20626
                      name:
                        type: string
                        description: Human-readable display name of identity the access item is requested for.
                        example: Robert Robinson
                    title: accessitemrequestedfordto
                  minItems: 1
                  maxItems: 10
                requestedItemsStatus:
                  description: Details on the outcome of each access item.
                  type: array
                  items:
                    type: object
                    required:
                      - id
                      - name
                      - type
                      - operation
                      - approvalInfo
                    properties:
                      id:
                        type: string
                        description: The unique ID of the access item being requested.
                        example: 2c91808b6ef1d43e016efba0ce470904
                      name:
                        type: string
                        description: The human friendly name of the access item.
                        example: Engineering Access
                      description:
                        nullable: true
                        type: string
                        description: Detailed description of the access item.
                        example: Access to engineering database
                      type:
                        enum:
                          - ACCESS_PROFILE
                          - ROLE
                          - ENTITLEMENT
                        description: The type of access item.
                        example: ACCESS_PROFILE
                      operation:
                        enum:
                          - Add
                          - Remove
                        description: The action to perform on the access item.
                        example: Add
                      comment:
                        nullable: true
                        type: string
                        description: A comment from the identity requesting the access.
                        example: William needs this access to do his job.
                      clientMetadata:
                        description: Additional customer defined metadata about the access item.
                        nullable: true
                        type: object
                        additionalProperties: true
                        example:
                          applicationName: My application
                      form:
                        allOf:
                          - type: object
                            title: Access Request Item Form
                            nullable: true
                            description: Completed form instance associated with an access request item. Omitted when the item has no associated form or no form answers were captured. All listed properties may be present when form answers exist. Optional structural keys (`formElements`, `formConditions`, `formInstanceInputs`) may also be present; their shape follows the form instance payload.
                            additionalProperties: true
                            properties:
                              formDefinitionId:
                                type: string
                                nullable: true
                                description: ID of the form definition that was completed for this item.
                                example: b2c1808f-77f5-4a3a-9f3a-1d2e3f4a5b6c
                              formInstanceId:
                                type: string
                                nullable: true
                                description: ID of the completed form instance.
                                example: 9f3a1d2e-3f4a-5b6c-7d8e-9f0a1b2c3d4e
                              formData:
                                type: object
                                nullable: true
                                additionalProperties: true
                                description: Key-value pairs (form field technical name to value) from the completed form instance.
                                example:
                                  department: Engineering
                                  notifyRequester: true
                                  platforms:
                                    - AWS
                                    - GCP
                              formElements:
                                type: array
                                nullable: true
                                description: Optional form element definitions when present. Shape follows the form instance payload.
                                items:
                                  type: object
                                  additionalProperties: true
                                example:
                                  - id: 00000000-0000-0000-0000-000000000000
                                    elementType: TEXT
                              formConditions:
                                type: array
                                nullable: true
                                description: Optional conditional display rules when present. Shape follows the form instance payload; do not depend on a fixed condition schema in this API.
                                items:
                                  type: object
                                  additionalProperties: true
                                example:
                                  - ruleOperator: AND
                                    rules: []
                                    effects: []
                              formInstanceInputs:
                                type: object
                                nullable: true
                                additionalProperties: true
                                description: Optional inputs passed into the form instance when present. Copied from the form instance payload as-is.
                                example:
                                  department: Engineering
                            example:
                              formDefinitionId: b2c1808f-77f5-4a3a-9f3a-1d2e3f4a5b6c
                              formInstanceId: 9f3a1d2e-3f4a-5b6c-7d8e-9f0a1b2c3d4e
                              formData:
                                department: Engineering
                                notifyRequester: true
                                platforms:
                                  - AWS
                                  - GCP
                          - nullable: true
                            description: Completed form data for this requested item when the access item has an associated form.
                      approvalInfo:
                        description: A list of one or more approvers for the access request.
                        type: array
                        items:
                          type: object
                          required:
                            - approvalDecision
                            - approverName
                            - approver
                          properties:
                            approvalComment:
                              nullable: true
                              type: string
                              description: A comment left by the approver.
                              example: This access looks good.  Approved.
                            approvalDecision:
                              enum:
                                - APPROVED
                                - DENIED
                              description: The final decision of the approver.
                              example: APPROVED
                            approverName:
                              type: string
                              description: The name of the approver
                              example: Stephen.Austin
                            approver:
                              required:
                                - id
                                - type
                                - name
                              allOf:
                                - type: object
                                  description: Identity who approved the access item request.
                                  properties:
                                    type:
                                      type: string
                                      description: DTO type of identity who approved the access item request.
                                      enum:
                                        - IDENTITY
                                      example: IDENTITY
                                    id:
                                      type: string
                                      description: ID of identity who approved the access item request.
                                      example: 2c3780a46faadee4016fb4e018c20652
                                    name:
                                      type: string
                                      description: Human-readable display name of identity who approved the access item request.
                                      example: Allen Albertson
                                  title: accessitemapproverdto
                              description: The identity of the approver.
                              properties:
                                type:
                                  enum:
                                    - IDENTITY
                                  example: IDENTITY
                                  description: The type of object that is referenced
                requestedBy:
                  required:
                    - id
                    - type
                    - name
                  allOf:
                    - type: object
                      description: Access item requester's identity.
                      properties:
                        type:
                          type: string
                          description: Access item requester's DTO type.
                          enum:
                            - IDENTITY
                          example: IDENTITY
                        id:
                          type: string
                          description: Access item requester's identity ID.
                          example: 2c7180a46faadee4016fb4e018c20648
                        name:
                          type: string
                          description: Access item owner's human-readable display name.
                          example: William Wilson
                      title: accessitemrequesterdto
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
