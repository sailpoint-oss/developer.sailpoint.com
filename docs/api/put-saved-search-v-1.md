# Updates an existing saved search 

> Updates an existing saved search.

## OpenAPI

```yaml PUT /saved-searches/v1/{id}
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
  /saved-searches/v1/{id}:
    put:
      description: |
        Updates an existing saved search. 

        >**NOTE: You cannot update the `owner` of the saved search.**
      operationId: putSavedSearchV1
      security:
        - userAuth:
            - sp:saved-search:manage
      parameters:
        - in: path
          name: id
          description: ID of the requested document.
          schema:
            type: string
          required: true
          example: 2c91808568c529c60168cca6f90c1313
          x-sailpoint-resource-operation-id: listSavedSearchesV1
      requestBody:
        description: The saved search to persist.
        content:
          application/json:
            schema:
              type: object
              allOf:
                - type: object
                  properties:
                    id:
                      description: |
                        The saved search ID.
                      type: string
                      example: 0de46054-fe90-434a-b84e-c6b3359d0c64
                    owner:
                      description: |
                        The owner of the saved search.
                      type: object
                      properties:
                        type:
                          type: string
                          enum:
                            - ACCOUNT_CORRELATION_CONFIG
                            - ACCESS_PROFILE
                            - ACCESS_REQUEST_APPROVAL
                            - ACCOUNT
                            - APPLICATION
                            - CAMPAIGN
                            - CAMPAIGN_FILTER
                            - CERTIFICATION
                            - CLUSTER
                            - CONNECTOR_SCHEMA
                            - ENTITLEMENT
                            - GOVERNANCE_GROUP
                            - IDENTITY
                            - IDENTITY_PROFILE
                            - IDENTITY_REQUEST
                            - MACHINE_IDENTITY
                            - LIFECYCLE_STATE
                            - PASSWORD_POLICY
                            - ROLE
                            - RULE
                            - SOD_POLICY
                            - SOURCE
                            - TAG
                            - TAG_CATEGORY
                            - TASK_RESULT
                            - REPORT_RESULT
                            - SOD_VIOLATION
                            - ACCOUNT_ACTIVITY
                            - WORKGROUP
                          description: An enumeration of the types of DTOs supported within the IdentityNow infrastructure.
                          example: IDENTITY
                          title: dtotype
                        id:
                          description: |
                            The id of the object.
                          type: string
                          example: 2c91808568c529c60168cca6f90c1313
                      required:
                        - type
                        - id
                      title: typedreference
                    ownerId:
                      type: string
                      description: The ID of the identity that owns this saved search.
                      example: 2c91808568c529c60168cca6f90c1313
                    public:
                      type: boolean
                      description: Whether this saved search is visible to anyone but the owner. This field will always be false as there is no way to set a saved search as public at this time.
                      default: false
                      example: false
                - type: object
                  properties:
                    name:
                      description: |
                        The name of the saved search.
                      type: string
                      example: Disabled accounts
                    description:
                      description: |
                        The description of the saved search.
                      type: string
                      nullable: true
                      example: Disabled accounts
                  title: savedsearchname
                - type: object
                  properties:
                    created:
                      description: |
                        The date the saved search was initially created.
                      type: string
                      nullable: true
                      format: date-time
                      example: '2018-06-25T20:22:28.104Z'
                      title: datetime
                    modified:
                      description: |
                        The last date the saved search was modified.
                      type: string
                      nullable: true
                      format: date-time
                      example: '2018-06-25T20:22:28.104Z'
                      title: datetime
                    indices:
                      description: |
                        The names of the Elasticsearch indices in which to search.
                      type: array
                      items:
                        description: |-
                          Enum representing the currently supported indices.
                          Additional values may be added in the future without notice.

                          The `*` value does not include the `workflowsummaries` index. To search workflow summaries, specify `workflowsummaries` explicitly.
                        type: string
                        x-sailpoint-lint-ignore:
                          schema-enum-values-must-be-upper-snake-case: These are the search service's index names. Clients send these exact lowercase values, so they cannot be converted to UPPER_SNAKE_CASE.
                        enum:
                          - accessprofiles
                          - accountactivities
                          - activationhistories
                          - connections
                          - entitlements
                          - events
                          - identities
                          - machineidentities
                          - resources
                          - roles
                          - workflowexecutions
                          - workflowsummaries
                          - '*'
                        example: identities
                        title: index
                      example:
                        - identities
                    columns:
                      description: |
                        The columns to be returned (specifies the order in which they will be presented) for each document type.

                        The currently supported document types are: _accessprofile_, _accountactivity_, _account_, _aggregation_, _entitlement_, _event_, _identity_, and _role_.
                      type: object
                      additionalProperties:
                        type: array
                        items:
                          type: object
                          properties:
                            field:
                              description: |
                                The name of the field.
                              type: string
                              example: email
                            header:
                              description: |
                                The value of the header.
                              type: string
                              example: Work Email
                          required:
                            - field
                          title: column
                      example:
                        identity:
                          - field: displayName
                            header: Display Name
                          - field: e-mail
                            header: Work Email
                    query:
                      description: |
                        The search query using Elasticsearch [Query String Query](https://www.elastic.co/guide/en/elasticsearch/reference/5.2/query-dsl-query-string-query.html#query-string) syntax from the Query DSL.
                      type: string
                      example: '@accounts(disabled:true)'
                    fields:
                      description: |
                        The fields to be searched against in a multi-field query.
                      type: array
                      nullable: true
                      items:
                        type: string
                      example:
                        - disabled
                    orderBy:
                      description: |
                        Sort by index. This takes precedence over the `sort` property.
                      type: object
                      additionalProperties:
                        type: array
                        items:
                          type: string
                      nullable: true
                      example:
                        identity:
                          - lastName
                          - firstName
                        role:
                          - name
                    sort:
                      description: |
                        The fields to be used to sort the search results.
                      type: array
                      items:
                        type: string
                      example:
                        - displayName
                      nullable: true
                    filters:
                      type: object
                      nullable: true
                      description: The filters to be applied for each filtered field name. The key is the field name.
                      additionalProperties:
                        type: object
                        description: A filter on one field of a saved search.
                        properties:
                          type:
                            type: string
                            description: |-
                              Type of the filter.
                              Additional values may be added in the future without notice.
                            enum:
                              - OR
                              - EXISTS
                              - RANGE
                              - TERMS
                              - TEXT
                            example: RANGE
                          filters:
                            type: array
                            nullable: true
                            description: Filters that are combined by an `OR` filter. This is null for other filter types.
                            items: circular(savedsearchfilter)
                            example: null
                          range:
                            type: object
                            nullable: true
                            description: The range of values to be filtered. This is null when the filter type is not `RANGE`.
                            properties:
                              lower:
                                description: The lower bound of the range. This is null when the range has no lower bound.
                                nullable: true
                                allOf:
                                  - type: object
                                    required:
                                      - value
                                    properties:
                                      value:
                                        description: The value of the range's endpoint.
                                        type: string
                                        example: '1'
                                      inclusive:
                                        description: Indicates if the endpoint is included in the range.
                                        type: boolean
                                        default: false
                                        example: false
                                    title: bound
                              upper:
                                description: The upper bound of the range. This is null when the range has no upper bound.
                                nullable: true
                                allOf:
                                  - type: object
                                    required:
                                      - value
                                    properties:
                                      value:
                                        description: The value of the range's endpoint.
                                        type: string
                                        example: '1'
                                      inclusive:
                                        description: Indicates if the endpoint is included in the range.
                                        type: boolean
                                        default: false
                                        example: false
                                    title: bound
                          terms:
                            type: array
                            nullable: true
                            description: The terms to be filtered. This is null when the filter type is not `TERMS`.
                            items:
                              type: string
                            example:
                              - HR Employees
                              - Corporate Active Directory
                          matchAny:
                            type: boolean
                            description: Indicates whether a document matches when it matches any of the terms.
                            default: false
                            example: false
                          exclude:
                            type: boolean
                            description: Indicates if the filter excludes results.
                            default: false
                            example: false
                        title: savedsearchfilter
                      example:
                        attributes.cloudAuthoritativeSource:
                          type: EXISTS
                          exclude: true
                        accessCount:
                          type: RANGE
                          range:
                            lower:
                              value: '3'
                        created:
                          type: RANGE
                          range:
                            lower:
                              value: '2019-12-01'
                              inclusive: true
                            upper:
                              value: '2020-01-01'
                        source.name:
                          type: TERMS
                          terms:
                            - HR Employees
                            - Corporate Active Directory
                          exclude: true
                        protected:
                          type: TERMS
                          terms:
                            - 'true'
                  required:
                    - indices
                    - query
                  title: savedsearchdetail
              title: savedsearch
        required: true
      responses:
        '200':
          description: The persisted saved search.
          content:
            application/json:
              schema:
                type: object
                allOf:
                  - type: object
                    properties:
                      id:
                        description: |
                          The saved search ID.
                        type: string
                        example: 0de46054-fe90-434a-b84e-c6b3359d0c64
                      owner:
                        description: |
                          The owner of the saved search.
                        type: object
                        properties:
                          type:
                            type: string
                            enum:
                              - ACCOUNT_CORRELATION_CONFIG
                              - ACCESS_PROFILE
                              - ACCESS_REQUEST_APPROVAL
                              - ACCOUNT
                              - APPLICATION
                              - CAMPAIGN
                              - CAMPAIGN_FILTER
                              - CERTIFICATION
                              - CLUSTER
                              - CONNECTOR_SCHEMA
                              - ENTITLEMENT
                              - GOVERNANCE_GROUP
                              - IDENTITY
                              - IDENTITY_PROFILE
                              - IDENTITY_REQUEST
                              - MACHINE_IDENTITY
                              - LIFECYCLE_STATE
                              - PASSWORD_POLICY
                              - ROLE
                              - RULE
                              - SOD_POLICY
                              - SOURCE
                              - TAG
                              - TAG_CATEGORY
                              - TASK_RESULT
                              - REPORT_RESULT
                              - SOD_VIOLATION
                              - ACCOUNT_ACTIVITY
                              - WORKGROUP
                            description: An enumeration of the types of DTOs supported within the IdentityNow infrastructure.
                            example: IDENTITY
                            title: dtotype
                          id:
                            description: |
                              The id of the object.
                            type: string
                            example: 2c91808568c529c60168cca6f90c1313
                        required:
                          - type
                          - id
                        title: typedreference
                      ownerId:
                        type: string
                        description: The ID of the identity that owns this saved search.
                        example: 2c91808568c529c60168cca6f90c1313
                      public:
                        type: boolean
                        description: Whether this saved search is visible to anyone but the owner. This field will always be false as there is no way to set a saved search as public at this time.
                        default: false
                        example: false
                  - type: object
                    properties:
                      name:
                        description: |
                          The name of the saved search.
                        type: string
                        example: Disabled accounts
                      description:
                        description: |
                          The description of the saved search.
                        type: string
                        nullable: true
                        example: Disabled accounts
                    title: savedsearchname
                  - type: object
                    properties:
                      created:
                        description: |
                          The date the saved search was initially created.
                        type: string
                        nullable: true
                        format: date-time
                        example: '2018-06-25T20:22:28.104Z'
                        title: datetime
                      modified:
                        description: |
                          The last date the saved search was modified.
                        type: string
                        nullable: true
                        format: date-time
                        example: '2018-06-25T20:22:28.104Z'
                        title: datetime
                      indices:
                        description: |
                          The names of the Elasticsearch indices in which to search.
                        type: array
                        items:
                          description: |-
                            Enum representing the currently supported indices.
                            Additional values may be added in the future without notice.

                            The `*` value does not include the `workflowsummaries` index. To search workflow summaries, specify `workflowsummaries` explicitly.
                          type: string
                          x-sailpoint-lint-ignore:
                            schema-enum-values-must-be-upper-snake-case: These are the search service's index names. Clients send these exact lowercase values, so they cannot be converted to UPPER_SNAKE_CASE.
                          enum:
                            - accessprofiles
                            - accountactivities
                            - activationhistories
                            - connections
                            - entitlements
                            - events
                            - identities
                            - machineidentities
                            - resources
                            - roles
                            - workflowexecutions
                            - workflowsummaries
                            - '*'
                          example: identities
                          title: index
                        example:
                          - identities
                      columns:
                        description: |
                          The columns to be returned (specifies the order in which they will be presented) for each document type.

                          The currently supported document types are: _accessprofile_, _accountactivity_, _account_, _aggregation_, _entitlement_, _event_, _identity_, and _role_.
                        type: object
                        additionalProperties:
                          type: array
                          items:
                            type: object
                            properties:
                              field:
                                description: |
                                  The name of the field.
                                type: string
                                example: email
                              header:
                                description: |
                                  The value of the header.
                                type: string
                                example: Work Email
                            required:
                              - field
                            title: column
                        example:
                          identity:
                            - field: displayName
                              header: Display Name
                            - field: e-mail
                              header: Work Email
                      query:
                        description: |
                          The search query using Elasticsearch [Query String Query](https://www.elastic.co/guide/en/elasticsearch/reference/5.2/query-dsl-query-string-query.html#query-string) syntax from the Query DSL.
                        type: string
                        example: '@accounts(disabled:true)'
                      fields:
                        description: |
                          The fields to be searched against in a multi-field query.
                        type: array
                        nullable: true
                        items:
                          type: string
                        example:
                          - disabled
                      orderBy:
                        description: |
                          Sort by index. This takes precedence over the `sort` property.
                        type: object
                        additionalProperties:
                          type: array
                          items:
                            type: string
                        nullable: true
                        example:
                          identity:
                            - lastName
                            - firstName
                          role:
                            - name
                      sort:
                        description: |
                          The fields to be used to sort the search results.
                        type: array
                        items:
                          type: string
                        example:
                          - displayName
                        nullable: true
                      filters:
                        type: object
                        nullable: true
                        description: The filters to be applied for each filtered field name. The key is the field name.
                        additionalProperties:
                          type: object
                          description: A filter on one field of a saved search.
                          properties:
                            type:
                              type: string
                              description: |-
                                Type of the filter.
                                Additional values may be added in the future without notice.
                              enum:
                                - OR
                                - EXISTS
                                - RANGE
                                - TERMS
                                - TEXT
                              example: RANGE
                            filters:
                              type: array
                              nullable: true
                              description: Filters that are combined by an `OR` filter. This is null for other filter types.
                              items: circular(savedsearchfilter)
                              example: null
                            range:
                              type: object
                              nullable: true
                              description: The range of values to be filtered. This is null when the filter type is not `RANGE`.
                              properties:
                                lower:
                                  description: The lower bound of the range. This is null when the range has no lower bound.
                                  nullable: true
                                  allOf:
                                    - type: object
                                      required:
                                        - value
                                      properties:
                                        value:
                                          description: The value of the range's endpoint.
                                          type: string
                                          example: '1'
                                        inclusive:
                                          description: Indicates if the endpoint is included in the range.
                                          type: boolean
                                          default: false
                                          example: false
                                      title: bound
                                upper:
                                  description: The upper bound of the range. This is null when the range has no upper bound.
                                  nullable: true
                                  allOf:
                                    - type: object
                                      required:
                                        - value
                                      properties:
                                        value:
                                          description: The value of the range's endpoint.
                                          type: string
                                          example: '1'
                                        inclusive:
                                          description: Indicates if the endpoint is included in the range.
                                          type: boolean
                                          default: false
                                          example: false
                                      title: bound
                            terms:
                              type: array
                              nullable: true
                              description: The terms to be filtered. This is null when the filter type is not `TERMS`.
                              items:
                                type: string
                              example:
                                - HR Employees
                                - Corporate Active Directory
                            matchAny:
                              type: boolean
                              description: Indicates whether a document matches when it matches any of the terms.
                              default: false
                              example: false
                            exclude:
                              type: boolean
                              description: Indicates if the filter excludes results.
                              default: false
                              example: false
                          title: savedsearchfilter
                        example:
                          attributes.cloudAuthoritativeSource:
                            type: EXISTS
                            exclude: true
                          accessCount:
                            type: RANGE
                            range:
                              lower:
                                value: '3'
                          created:
                            type: RANGE
                            range:
                              lower:
                                value: '2019-12-01'
                                inclusive: true
                              upper:
                                value: '2020-01-01'
                          source.name:
                            type: TERMS
                            terms:
                              - HR Employees
                              - Corporate Active Directory
                            exclude: true
                          protected:
                            type: TERMS
                            terms:
                              - 'true'
                    required:
                      - indices
                      - query
                    title: savedsearchdetail
                title: savedsearch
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
