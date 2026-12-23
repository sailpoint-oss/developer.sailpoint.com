# Update source's classification config

> Use this API to update Classification Config for a Source. A token with ORG_ADMIN, SOURCE_ADMIN, or SOURCE_SUBADMIN authority is required to call this API.

## OpenAPI

```yaml PUT /sources/v1/{sourceId}/machine-classification-config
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
  /sources/v1/{sourceId}/machine-classification-config:
    put:
      description: Use this API to update Classification Config for a Source. A token with ORG_ADMIN, SOURCE_ADMIN, or SOURCE_SUBADMIN authority is required to call this API.
      operationId: setMachineClassificationConfigV1
      security:
        - userAuth:
            - idn:sources:manage
        - applicationAuth:
            - idn:sources:manage
      parameters:
        - in: path
          name: sourceId
          schema:
            type: string
          required: true
          description: Source ID.
          example: ef38f94347e94562b5bb8424a56397d8
          x-sailpoint-resource-operation-id: listSourcesV1
        - name: X-SailPoint-Experimental
          in: header
          description: Use this header to enable this experimental API.
          example: 'true'
          schema:
            type: string
            default: 'true'
          required: true
      requestBody:
        required: true
        content:
          application/json:
            schema:
              allOf:
                - type: object
                  properties:
                    sourceId:
                      type: string
                      nullable: true
                      readOnly: true
                      description: ID of the source the config belongs to. Null when no config is saved for the source yet and the API returns the default config.
                      example: 2c9180835d191a86015d28455b4a2329
                    enabled:
                      type: boolean
                      default: false
                      description: Indicates whether Classification is enabled for a Source
                      example: true
                    classificationMethod:
                      description: Classification Method
                      type: string
                      enum:
                        - SOURCE
                        - CRITERIA
                      example: SOURCE
                    criteria:
                      description: The classification criteria. Null when no criteria are saved and the connector does not suggest default criteria.
                      type: object
                      nullable: true
                      properties:
                        operation:
                          type: string
                          enum:
                            - EQUALS
                            - NOT_EQUALS
                            - STARTS_WITH
                            - ENDS_WITH
                            - CONTAINS
                            - NOT_CONTAINS
                            - AND
                            - OR
                            - EXISTS
                            - NOT_EXISTS
                            - EMPTY
                            - NOT_EMPTY
                          description: |-
                            Operation applied to classification criteria.

                            `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                            operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                            `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                            `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                            `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                            `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                            `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                          example: EQUALS
                          title: machineclassificationcriteriaoperation
                        caseSensitive:
                          type: boolean
                          description: Indicates whether case matters when evaluating the criteria
                          example: false
                          default: false
                        dataType:
                          type: string
                          description: The data type of the attribute being evaluated
                          nullable: true
                          example: null
                        attribute:
                          type: string
                          description: The attribute to evaluate in the classification criteria
                          nullable: true
                          example: distinguishedName
                        value:
                          type: string
                          description: The value to compare against the attribute in the classification criteria
                          nullable: true
                          example: OU=Service Accounts
                        children:
                          type: array
                          items:
                            type: object
                            properties:
                              operation:
                                type: string
                                enum:
                                  - EQUALS
                                  - NOT_EQUALS
                                  - STARTS_WITH
                                  - ENDS_WITH
                                  - CONTAINS
                                  - NOT_CONTAINS
                                  - AND
                                  - OR
                                  - EXISTS
                                  - NOT_EXISTS
                                  - EMPTY
                                  - NOT_EMPTY
                                description: |-
                                  Operation applied to classification criteria.

                                  `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                                  operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                                  `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                                  `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                                  `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                                  `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                                  `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                                example: EQUALS
                                title: machineclassificationcriteriaoperation
                              caseSensitive:
                                type: boolean
                                description: Indicates whether case matters when evaluating the criteria
                                example: false
                                default: false
                              dataType:
                                type: string
                                description: The data type of the attribute being evaluated
                                nullable: true
                                example: null
                              attribute:
                                type: string
                                description: The attribute to evaluate in the classification criteria
                                nullable: true
                                example: employeeType
                              value:
                                type: string
                                description: The value to compare against the attribute in the classification criteria
                                nullable: true
                                example: SERVICE
                              children:
                                type: array
                                items:
                                  type: object
                                  properties:
                                    operation:
                                      type: string
                                      enum:
                                        - EQUALS
                                        - NOT_EQUALS
                                        - STARTS_WITH
                                        - ENDS_WITH
                                        - CONTAINS
                                        - NOT_CONTAINS
                                        - AND
                                        - OR
                                        - EXISTS
                                        - NOT_EXISTS
                                        - EMPTY
                                        - NOT_EMPTY
                                      description: |-
                                        Operation applied to classification criteria.

                                        `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                                        operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                                        `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                                        `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                                        `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                                        `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                                        `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                                      example: EQUALS
                                      title: machineclassificationcriteriaoperation
                                    caseSensitive:
                                      type: boolean
                                      description: Indicates whether or not case matters when evaluating the criteria
                                      example: false
                                      default: false
                                    dataType:
                                      type: string
                                      description: The data type of the attribute being evaluated
                                      nullable: true
                                      example: null
                                    attribute:
                                      type: string
                                      description: The attribute to evaluate in the classification criteria
                                      nullable: true
                                      example: sAMAccountName
                                    value:
                                      type: string
                                      description: The value to compare against the attribute in the classification criteria
                                      nullable: true
                                      example: SVC
                                    children:
                                      type: array
                                      description: An array of child classification criteria objects
                                      nullable: true
                                      example: null
                                      items:
                                        type: object
                                  title: machineclassificationcriterialevel3
                                description: An array of child classification criteria objects
                                nullable: true
                                example: null
                            title: machineclassificationcriterialevel2
                          description: An array of child classification criteria objects
                          nullable: true
                          example: null
                      title: machineclassificationcriterialevel1
                    created:
                      type: string
                      format: date-time
                      example: '2017-07-11T18:45:37.098Z'
                      description: Date the config was created. Null when no config is saved for the source yet.
                      nullable: true
                    modified:
                      type: string
                      format: date-time
                      example: '2018-06-25T20:22:28.104Z'
                      description: Date the config was last updated
                      nullable: true
              title: machineclassificationconfig
      responses:
        '200':
          description: Updated Machine Classification Config Object.
          content:
            application/json:
              schema:
                allOf:
                  - type: object
                    properties:
                      sourceId:
                        type: string
                        nullable: true
                        readOnly: true
                        description: ID of the source the config belongs to. Null when no config is saved for the source yet and the API returns the default config.
                        example: 2c9180835d191a86015d28455b4a2329
                      enabled:
                        type: boolean
                        default: false
                        description: Indicates whether Classification is enabled for a Source
                        example: true
                      classificationMethod:
                        description: Classification Method
                        type: string
                        enum:
                          - SOURCE
                          - CRITERIA
                        example: SOURCE
                      criteria:
                        description: The classification criteria. Null when no criteria are saved and the connector does not suggest default criteria.
                        type: object
                        nullable: true
                        properties:
                          operation:
                            type: string
                            enum:
                              - EQUALS
                              - NOT_EQUALS
                              - STARTS_WITH
                              - ENDS_WITH
                              - CONTAINS
                              - NOT_CONTAINS
                              - AND
                              - OR
                              - EXISTS
                              - NOT_EXISTS
                              - EMPTY
                              - NOT_EMPTY
                            description: |-
                              Operation applied to classification criteria.

                              `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                              operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                              `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                              `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                              `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                              `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                              `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                            example: EQUALS
                            title: machineclassificationcriteriaoperation
                          caseSensitive:
                            type: boolean
                            description: Indicates whether case matters when evaluating the criteria
                            example: false
                            default: false
                          dataType:
                            type: string
                            description: The data type of the attribute being evaluated
                            nullable: true
                            example: null
                          attribute:
                            type: string
                            description: The attribute to evaluate in the classification criteria
                            nullable: true
                            example: distinguishedName
                          value:
                            type: string
                            description: The value to compare against the attribute in the classification criteria
                            nullable: true
                            example: OU=Service Accounts
                          children:
                            type: array
                            items:
                              type: object
                              properties:
                                operation:
                                  type: string
                                  enum:
                                    - EQUALS
                                    - NOT_EQUALS
                                    - STARTS_WITH
                                    - ENDS_WITH
                                    - CONTAINS
                                    - NOT_CONTAINS
                                    - AND
                                    - OR
                                    - EXISTS
                                    - NOT_EXISTS
                                    - EMPTY
                                    - NOT_EMPTY
                                  description: |-
                                    Operation applied to classification criteria.

                                    `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                                    operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                                    `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                                    `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                                    `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                                    `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                                    `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                                  example: EQUALS
                                  title: machineclassificationcriteriaoperation
                                caseSensitive:
                                  type: boolean
                                  description: Indicates whether case matters when evaluating the criteria
                                  example: false
                                  default: false
                                dataType:
                                  type: string
                                  description: The data type of the attribute being evaluated
                                  nullable: true
                                  example: null
                                attribute:
                                  type: string
                                  description: The attribute to evaluate in the classification criteria
                                  nullable: true
                                  example: employeeType
                                value:
                                  type: string
                                  description: The value to compare against the attribute in the classification criteria
                                  nullable: true
                                  example: SERVICE
                                children:
                                  type: array
                                  items:
                                    type: object
                                    properties:
                                      operation:
                                        type: string
                                        enum:
                                          - EQUALS
                                          - NOT_EQUALS
                                          - STARTS_WITH
                                          - ENDS_WITH
                                          - CONTAINS
                                          - NOT_CONTAINS
                                          - AND
                                          - OR
                                          - EXISTS
                                          - NOT_EXISTS
                                          - EMPTY
                                          - NOT_EMPTY
                                        description: |-
                                          Operation applied to classification criteria.

                                          `EQUALS`, `NOT_EQUALS`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, and `NOT_CONTAINS` are leaf
                                          operators. They require `attribute` and `value`. `NOT_CONTAINS` matches when the attribute value does not contain `value`.

                                          `EXISTS` and `NOT_EXISTS` are presence-only leaf operators. They require `attribute` and do not use `value`.
                                          `EXISTS` matches when the attribute is present. `NOT_EXISTS` matches when it is absent.

                                          `EMPTY` and `NOT_EMPTY` are value-less leaf operators. They require `attribute` and do not use `value`.
                                          `EMPTY` matches when the attribute is null, blank, or an empty collection. `NOT_EMPTY` matches any other value.

                                          `AND` and `OR` are composite operators. They require `children` and do not use `attribute` or `value`.
                                        example: EQUALS
                                        title: machineclassificationcriteriaoperation
                                      caseSensitive:
                                        type: boolean
                                        description: Indicates whether or not case matters when evaluating the criteria
                                        example: false
                                        default: false
                                      dataType:
                                        type: string
                                        description: The data type of the attribute being evaluated
                                        nullable: true
                                        example: null
                                      attribute:
                                        type: string
                                        description: The attribute to evaluate in the classification criteria
                                        nullable: true
                                        example: sAMAccountName
                                      value:
                                        type: string
                                        description: The value to compare against the attribute in the classification criteria
                                        nullable: true
                                        example: SVC
                                      children:
                                        type: array
                                        description: An array of child classification criteria objects
                                        nullable: true
                                        example: null
                                        items:
                                          type: object
                                    title: machineclassificationcriterialevel3
                                  description: An array of child classification criteria objects
                                  nullable: true
                                  example: null
                              title: machineclassificationcriterialevel2
                            description: An array of child classification criteria objects
                            nullable: true
                            example: null
                        title: machineclassificationcriterialevel1
                      created:
                        type: string
                        format: date-time
                        example: '2017-07-11T18:45:37.098Z'
                        description: Date the config was created. Null when no config is saved for the source yet.
                        nullable: true
                      modified:
                        type: string
                        format: date-time
                        example: '2018-06-25T20:22:28.104Z'
                        description: Date the config was last updated
                        nullable: true
                title: machineclassificationconfig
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
