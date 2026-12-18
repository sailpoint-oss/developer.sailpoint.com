# Peek source connector's resource objects

> Retrieves a sample of data returned from account and group aggregation requests.

## OpenAPI

```yaml POST /sources/v1/{sourceId}/connector/peek-resource-objects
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
  /sources/v1/{sourceId}/connector/peek-resource-objects:
    post:
      description: Retrieves a sample of data returned from account and group aggregation requests.
      operationId: searchResourceObjectsV1
      security:
        - userAuth:
            - idn:source-connector:manage
        - applicationAuth:
            - idn:source-connector:manage
      parameters:
        - in: path
          name: sourceId
          schema:
            type: string
          required: true
          x-sailpoint-resource-operation-id: listSourcesV1
          description: The ID of the Source
          example: cef3ee201db947c5912551015ba0c679
      requestBody:
        required: true
        content:
          application/json:
            schema:
              example:
                objectType: resource
                maxCount: 50
              type: object
              title: Resource Objects Request
              description: Request model for peek resource objects from source connectors.
              properties:
                objectType:
                  type: string
                  description: The type of resource objects to iterate over.
                  default: account
                  example: group
                maxCount:
                  type: integer
                  description: The maximum number of resource objects to iterate over and return.
                  default: 25
                  example: 100
      responses:
        '200':
          description: List of resource objects that was fetched from the source connector.
          content:
            application/json:
              schema:
                type: object
                title: Resource Objects Response
                description: Response model for peek resource objects from source connectors.
                properties:
                  id:
                    type: string
                    description: ID of the source
                    example: 2c91808568c529c60168cca6f90c1313
                    readOnly: true
                  name:
                    type: string
                    description: Name of the source
                    example: ODS-AD-Test [source-999999]
                    readOnly: true
                  objectCount:
                    type: integer
                    description: The number of objects that were fetched by the connector.
                    example: 25
                    readOnly: true
                  elapsedMillis:
                    type: integer
                    description: The number of milliseconds spent on the entire request.
                    example: 1055
                    readOnly: true
                  resourceObjects:
                    type: array
                    items:
                      type: object
                      title: Resource Object
                      description: Representation of the object which is returned from source connectors.
                      properties:
                        instance:
                          description: Identifier of the specific instance where this object resides.
                          type: string
                          readOnly: true
                        identity:
                          description: Native identity of the object in the Source.
                          type: string
                          example: CN=Aaron Carr,OU=test1,DC=test2,DC=test
                          readOnly: true
                        uuid:
                          description: Universal unique identifier of the object in the Source.
                          type: string
                          example: '{abf7bd9b-68b4-4d21-9b70-870c58ebf844}'
                          readOnly: true
                        previousIdentity:
                          description: Native identity that the object has previously.
                          type: string
                          readOnly: true
                        name:
                          description: Display name for this object.
                          type: string
                          example: Aaron Carr
                          readOnly: true
                        objectType:
                          description: Type of object.
                          type: string
                          example: account
                          readOnly: true
                        incomplete:
                          description: A flag indicating that this is an incomplete object. Used in special cases where the connector has to return account information in several phases and the objects might not have a complete set of all account attributes. The attributes in this object will replace the corresponding attributes in the Link, but no other Link attributes will be changed.
                          type: boolean
                          example: false
                          readOnly: true
                        incremental:
                          description: A flag indicating that this is an incremental change object. This is similar to incomplete but it also means that the values of any multi-valued attributes in this object should be merged with the existing values in the Link rather than replacing the existing Link value.
                          type: boolean
                          example: false
                          readOnly: true
                        delete:
                          description: A flag indicating that this object has been deleted. This is set only when doing delta aggregation and the connector supports detection of native deletes.
                          type: boolean
                          example: false
                          readOnly: true
                        remove:
                          description: A flag set indicating that the values in the attributes represent things to remove rather than things to add. Setting this implies incremental. The values which are always for multi-valued attributes are removed from the current values.
                          type: boolean
                          example: false
                          readOnly: true
                        missing:
                          description: A list of attribute names that are not included in this object. This is only used with SMConnector and will only contain "groups".
                          type: array
                          items:
                            type: string
                          example:
                            - missFieldOne
                            - missFieldTwo
                          readOnly: true
                        attributes:
                          description: Attributes of this ResourceObject.
                          type: object
                          example:
                            telephoneNumber: 12-(345)678-9012
                            mail: example@test.com
                            displayName: Aaron Carr
                          readOnly: true
                        finalUpdate:
                          description: In Aggregation, for sparse object the count for total accounts scanned identities updated is not incremented.
                          type: boolean
                          example: false
                          readOnly: true
                    description: Fetched objects from the source connector.
                    readOnly: true
        '400':
          description: Client Error - Returned if the request is invalid, for example when the source type does not support this operation. The body is either the standard error response or a connector error response.
          content:
            application/json:
              schema:
                anyOf:
                  - type: object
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
                  - type: object
                    title: Connector Error Response
                    description: Error body that the connector service returns for some errors, for example when the source does not exist or does not support the operation.
                    properties:
                      errorName:
                        type: string
                        description: Name of the error.
                        example: NotFoundException
                      errorMessage:
                        type: string
                        description: Description of the error.
                        example: Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.
                      trackingId:
                        type: string
                        description: Unique tracking ID of the error.
                        example: d74eaa19716442758a47acde73a244a8
              example:
                errorName: IllegalArgumentException
                errorMessage: Test connection not allowed for flat file sources
                trackingId: d74eaa19716442758a47acde73a244a8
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
          description: Not Found - Returned if the source does not exist. The body is either the standard error response or a connector error response.
          content:
            application/json:
              schema:
                anyOf:
                  - type: object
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
                  - type: object
                    title: Connector Error Response
                    description: Error body that the connector service returns for some errors, for example when the source does not exist or does not support the operation.
                    properties:
                      errorName:
                        type: string
                        description: Name of the error.
                        example: NotFoundException
                      errorMessage:
                        type: string
                        description: Description of the error.
                        example: Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.
                      trackingId:
                        type: string
                        description: Unique tracking ID of the error.
                        example: d74eaa19716442758a47acde73a244a8
              example:
                errorName: NotFoundException
                errorMessage: Application with ID or name 2c9180835d191a86015d28455b4a2329 was not found.
                trackingId: d74eaa19716442758a47acde73a244a8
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
