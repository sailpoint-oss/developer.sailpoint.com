# Set clear1 mfa configuration

> This API sets the configuration of a CLEAR1 MFA method.

## OpenAPI

```yaml PUT /mfa/v1/clear1/config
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
  /mfa/v1/clear1/config:
    put:
      description: This API sets the configuration of a CLEAR1 MFA method.
      operationId: setMFAClear1ConfigV1
      security:
        - userAuth:
            - idn:mfa-configuration:manage
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              title: Mfa Clear1 Config
              description: Configuration of the CLEAR1 MFA method. At least one of `knownUserKeyFlowConfig` or `establishIdentityFlowConfig` must be configured.
              properties:
                mfaMethod:
                  type: string
                  nullable: true
                  description: Mfa method name. Null when the CLEAR1 method was never configured.
                  example: clear1
                enabled:
                  type: boolean
                  description: If MFA method is enabled.
                  default: false
                  example: true
                apiKey:
                  type: string
                  nullable: true
                  format: password
                  description: '**Secret.** The API key for authenticating requests to the CLEAR1 provider. This field is always required in a PUT request, regardless of whether the MFA method is enabled. Responses mask this value. A GET response contains null when the CLEAR1 method was never configured.'
                  example: s******O
                knownUserKeyFlowConfig:
                  nullable: true
                  description: Configuration of the CLEAR1 known user key flow.
                  type: object
                  properties:
                    enabled:
                      type: boolean
                      description: If the known user key flow is enabled for the CLEAR1 MFA method.
                      default: false
                      example: true
                    projectId:
                      type: string
                      nullable: true
                      description: The ID of the CLEAR1 project used for the known user key flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                    identityAttribute:
                      type: string
                      nullable: true
                      description: The name of the attribute used to map an Identity Security Cloud identity to the CLEAR1 user key. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                  title: mfaclear1knownuserkeyflowconfig
                establishIdentityFlowConfig:
                  nullable: true
                  description: Configuration of the CLEAR1 established identity flow.
                  type: object
                  properties:
                    enabled:
                      type: boolean
                      description: If the established identity flow is enabled for the CLEAR1 MFA method.
                      default: false
                      example: true
                    projectId:
                      type: string
                      nullable: true
                      description: The ID of the CLEAR1 project used for the established identity flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                    userProfileMatchingAttributes:
                      nullable: true
                      description: Mapping of CLEAR1 user profile attributes to the Identity Security Cloud identity attributes used to match an identity during the established identity flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                      type: object
                      x-sailpoint-lint-ignore:
                        schema-property-names-must-be-camel-case: These field names belong to the external CLEAR1 system, whose APIs expect them in this exact format, so they cannot be changed to camelCase.
                      properties:
                        first_name:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 first name attribute.
                        last_name:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 last name attribute.
                        dob:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 date of birth attribute.
                        email:
                          x-sailpoint-lint-ignore:
                            schema-email-properties-must-use-email-format: This field stores the name of the identity attribute mapped to the CLEAR1 email attribute, not an actual email address, so format - email does not apply.
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 email address attribute.
                        phone:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 phone number attribute.
                        line1:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the first line of the CLEAR1 street address attribute.
                        line2:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the second line of the CLEAR1 street address attribute.
                        city:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 city attribute.
                        state:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 state attribute.
                        postal_code:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 postal code attribute.
                        country:
                          type: string
                          nullable: true
                          description: Name of the identity attribute mapped to the CLEAR1 country attribute.
                      title: mfaclear1userprofilematchingattributes
                  title: mfaclear1establishedidentityflowconfig
              required:
                - mfaMethod
                - apiKey
            example:
              mfaMethod: clear1
              enabled: true
              apiKey: sk123Y3QlA5UqocYpdU3rEkzrK2D497O
              knownUserKeyFlowConfig:
                enabled: true
                projectId: known-user-key-project-id
                identityAttribute: clearUserId
              establishIdentityFlowConfig:
                enabled: true
                projectId: established-identity-project-id
                userProfileMatchingAttributes:
                  first_name: firstname
                  last_name: lastname
                  dob: dob
                  email: email
                  phone: phone
                  line1: line1
                  line2: line2
                  city: city
                  state: state
                  postal_code: postalcode
                  country: country
      responses:
        '200':
          description: MFA configuration of a CLEAR1 MFA method.
          content:
            application/json:
              schema:
                type: object
                title: Mfa Clear1 Config
                description: Configuration of the CLEAR1 MFA method. At least one of `knownUserKeyFlowConfig` or `establishIdentityFlowConfig` must be configured.
                properties:
                  mfaMethod:
                    type: string
                    nullable: true
                    description: Mfa method name. Null when the CLEAR1 method was never configured.
                    example: clear1
                  enabled:
                    type: boolean
                    description: If MFA method is enabled.
                    default: false
                    example: true
                  apiKey:
                    type: string
                    nullable: true
                    format: password
                    description: '**Secret.** The API key for authenticating requests to the CLEAR1 provider. This field is always required in a PUT request, regardless of whether the MFA method is enabled. Responses mask this value. A GET response contains null when the CLEAR1 method was never configured.'
                    example: s******O
                  knownUserKeyFlowConfig:
                    nullable: true
                    description: Configuration of the CLEAR1 known user key flow.
                    type: object
                    properties:
                      enabled:
                        type: boolean
                        description: If the known user key flow is enabled for the CLEAR1 MFA method.
                        default: false
                        example: true
                      projectId:
                        type: string
                        nullable: true
                        description: The ID of the CLEAR1 project used for the known user key flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                      identityAttribute:
                        type: string
                        nullable: true
                        description: The name of the attribute used to map an Identity Security Cloud identity to the CLEAR1 user key. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                    title: mfaclear1knownuserkeyflowconfig
                  establishIdentityFlowConfig:
                    nullable: true
                    description: Configuration of the CLEAR1 established identity flow.
                    type: object
                    properties:
                      enabled:
                        type: boolean
                        description: If the established identity flow is enabled for the CLEAR1 MFA method.
                        default: false
                        example: true
                      projectId:
                        type: string
                        nullable: true
                        description: The ID of the CLEAR1 project used for the established identity flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                      userProfileMatchingAttributes:
                        nullable: true
                        description: Mapping of CLEAR1 user profile attributes to the Identity Security Cloud identity attributes used to match an identity during the established identity flow. This field is required if `enabled` is *true*. It may be null if `enabled` is *false*.
                        type: object
                        x-sailpoint-lint-ignore:
                          schema-property-names-must-be-camel-case: These field names belong to the external CLEAR1 system, whose APIs expect them in this exact format, so they cannot be changed to camelCase.
                        properties:
                          first_name:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 first name attribute.
                          last_name:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 last name attribute.
                          dob:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 date of birth attribute.
                          email:
                            x-sailpoint-lint-ignore:
                              schema-email-properties-must-use-email-format: This field stores the name of the identity attribute mapped to the CLEAR1 email attribute, not an actual email address, so format - email does not apply.
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 email address attribute.
                          phone:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 phone number attribute.
                          line1:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the first line of the CLEAR1 street address attribute.
                          line2:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the second line of the CLEAR1 street address attribute.
                          city:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 city attribute.
                          state:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 state attribute.
                          postal_code:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 postal code attribute.
                          country:
                            type: string
                            nullable: true
                            description: Name of the identity attribute mapped to the CLEAR1 country attribute.
                        title: mfaclear1userprofilematchingattributes
                    title: mfaclear1establishedidentityflowconfig
                required:
                  - mfaMethod
                  - apiKey
              example:
                mfaMethod: clear1
                enabled: true
                apiKey: s******O
                knownUserKeyFlowConfig:
                  enabled: true
                  projectId: known-user-key-project-id
                  identityAttribute: clearUserId
                establishIdentityFlowConfig:
                  enabled: true
                  projectId: established-identity-project-id
                  userProfileMatchingAttributes:
                    first_name: firstname
                    last_name: lastname
                    dob: dob
                    email: email
                    phone: phone
                    line1: line1
                    line2: line2
                    city: city
                    state: state
                    postal_code: postalcode
                    country: country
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
