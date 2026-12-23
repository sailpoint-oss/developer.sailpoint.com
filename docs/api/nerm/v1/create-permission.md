# Create a permission

> This endpoint can create permissions for Lifecycle, Consolidation, and Collaboration

## OpenAPI

```yaml POST /permissions
openapi: 3.0.1
info:
  version: 1.0.0
  title: NERM API
  description: The NERM API accesss and modifies resources in your environment.
  license:
    name: MIT
servers:
  - url: https://{tenantName}.nonemployee.com/api
    variables:
      tenantName:
        default: acmeco
        description: Tenant name assigned to customer
paths:
  /permissions:
    post:
      description: This endpoint can create permissions for Lifecycle, Consolidation, and Collaboration
      operationId: createPermission
      security:
        - userAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                permission:
                  type: object
                  properties:
                    role_id:
                      type: string
                      format: uuid
                      description: The id of the role
                      example: ef5d413f-ba18-49e6-9a72-bb115aa133ff
                    subject_id:
                      type: string
                      format: uuid
                      example: db3d85ef-c324-458b-b206-58debaa96419
                      description: The ID of the object that the permission is giving access to
                    value:
                      type: integer
                      format: int32
                      enum:
                        - 1
                        - 2
                        - 3
                        - 4
                        - 5
                        - 6
                        - 7
                      example: 1
                      description: The permissions level of access
                    subject:
                      type: integer
                      format: int32
                      enum:
                        - 0
                        - 1
                        - 2
                        - 3
                        - 4
                        - 5
                        - 6
                        - 7
                        - 8
                        - 9
                        - 10
                        - 11
                        - 12
                        - 13
                        - 14
                        - 15
                        - 16
                        - 17
                        - 18
                        - 19
                        - 20
                        - 21
                        - 22
                        - 23
                      example: 0
                      description: The type of permission
                  title: Permission
      responses:
        '200':
          description: Expected response to a valid request
          content:
            application/json:
              schema:
                type: object
                properties:
                  permission:
                    type: object
                    properties:
                      id:
                        type: string
                        format: uuid
                        readOnly: true
                        description: The id of the permission
                        example: 2e06b876-f456-473d-bd65-b6435e0b6b2d
                      role_id:
                        type: string
                        format: uuid
                        description: The id of the role
                        example: ef5d413f-ba18-49e6-9a72-bb115aa133ff
                      value:
                        type: integer
                        format: int32
                        example: 1
                        description: The permissions level of access
                      subject:
                        type: integer
                        format: int32
                        example: 1
                        description: The type of permission
                      subject_id:
                        type: string
                        format: uuid
                        example: db3d85ef-c324-458b-b206-58debaa96419
                        description: The ID of the object that the permission is giving access to
                    title: Permission-2
        '400':
          description: Bad Request - unable to complete.
          content:
            application/json:
              schema:
                oneOf:
                  - type: object
                    properties:
                      error:
                        example: Invalid JSON syntax. Please check your syntax and try again.
                    title: InvalidJson
                  - type: object
                    properties:
                      error:
                        example: The <object> failed to create/update
                      errors:
                        example:
                          attribute: can't be blank
                    title: ValidationErrors
        '500':
          description: Internal Server Error - returned on unhandled exceptions.
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    description: A message describing the error
                    example: Sorry something went wrong
components:
  securitySchemes:
    userAuth:
      type: oauth2
      x-displayName: Personal Access Token
      description: |
        OAuth2 Bearer token (JWT) generated using either a [personal access token (PAT)](https://developer.sailpoint.com/docs/api/authentication/#generate-a-personal-access-token) or through the [authorization code flow](https://developer.sailpoint.com/docs/api/authentication/#request-access-token-with-authorization-code-grant-flow).

        Personal access tokens are associated with a user in Identity Security Cloud and relies on the user's [user level](https://documentation.sailpoint.com/saas/help/common/users/index.html) (ex. Admin, Helpdesk, etc.) to determine a base level of access.

        See [Identity Security Cloud REST API Authentication](https://developer.sailpoint.com/docs/api/authentication/) for more information.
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
```
