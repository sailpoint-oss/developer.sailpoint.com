# Update a service desk integration

> Update an existing Service Desk integration by ID.

## OpenAPI

```yaml PUT /service-desk-integrations/v1/{id}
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
  /service-desk-integrations/v1/{id}:
    put:
      description: Update an existing Service Desk integration by ID.
      operationId: putServiceDeskIntegrationV1
      security:
        - userAuth:
            - idn:service-desk-integration:manage
      parameters:
        - name: id
          in: path
          description: ID of the Service Desk integration to update
          required: true
          x-sailpoint-resource-operation-id: getServiceDeskIntegrationsV1
          style: simple
          explode: false
          schema:
            type: string
            example: anId
      requestBody:
        description: The specifics of the integration to update
        content:
          application/json:
            schema:
              allOf:
                - type: object
                  description: Service Desk integration's specification.
                  required:
                    - name
                    - description
                    - type
                    - attributes
                  properties:
                    id:
                      type: string
                      nullable: true
                      default: null
                      description: Unique identifier for the Service Desk integration
                      example: 62945a496ef440189b1f03e3623411c8
                    name:
                      description: Service Desk integration's name. The name must be unique.
                      type: string
                      example: Service Desk Integration Name
                    created:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Set by the server. Clients do not send it (Rule 316).
                      type: string
                      format: date-time
                      description: The date and time the Service Desk integration was created
                      example: '2024-01-17T18:45:25.994Z'
                    modified:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Set by the server. Clients do not send it (Rule 316).
                      type: string
                      format: date-time
                      description: The date and time the Service Desk integration was last modified
                      example: '2024-02-18T18:45:25.994Z'
                    description:
                      description: Service Desk integration's description.
                      type: string
                      example: A very nice Service Desk integration
                    type:
                      x-sailpoint-lint-ignore:
                        schema-property-names-must-not-be-type: type is the existing wire name for the integration type. Renaming it would break existing clients (Rule 410).
                      description: |
                        Service Desk integration types:

                        - ServiceNowSDIM
                        - ServiceNow
                      type: string
                      default: ServiceNowSDIM
                      example: ServiceNowSDIM
                    ownerRef:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                      description: Owner of the Service Desk integration. This is null when the integration has no owner.
                      nullable: true
                      allOf:
                        - type: object
                          title: Owner Dto
                          description: Owner's identity.
                          properties:
                            type:
                              type: string
                              description: Owner's DTO type.
                              enum:
                                - IDENTITY
                              example: IDENTITY
                            id:
                              type: string
                              description: Owner's identity ID.
                              example: 2c9180a46faadee4016fb4e018c20639
                            name:
                              type: string
                              description: Owner's name.
                              example: Support
                    clusterRef:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                      allOf:
                        - type: object
                          title: Source Cluster Dto
                          description: Source cluster.
                          properties:
                            type:
                              type: string
                              description: Source cluster DTO type.
                              enum:
                                - CLUSTER
                              example: CLUSTER
                            id:
                              type: string
                              description: Source cluster ID.
                              example: 2c9180847a7fccdd017aa5896f9f4f6f
                            name:
                              type: string
                              description: Source cluster display name.
                              example: Training VA
                    cluster:
                      description: Deprecated. Use clusterRef instead. Cluster ID for the Service Desk integration.
                      type: string
                      example: xyzzy999
                      deprecated: true
                      nullable: true
                      default: null
                    managedSources:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Deprecated. An empty-list default would make generated SDKs send this property on every request (Rule 316).
                      description: Deprecated. Use provisioningConfig.managedResourceRefs instead. Source IDs for the Service Desk integration.
                      type: array
                      items:
                        type: string
                      deprecated: true
                      example:
                        - 2c9180835d191a86015d28455b4a2329
                        - 2c5680835d191a85765d28455b4a9823
                    provisioningConfig:
                      description: The 'provisioningConfig' property specifies the configuration used to provision integrations.
                      type: object
                      title: Provisioning Config
                      properties:
                        universalManager:
                          description: Specifies whether this configuration is used to manage provisioning requests for all sources from the org.  If true, no managedResourceRefs are allowed.
                          type: boolean
                          readOnly: true
                          default: false
                          example: true
                        managedResourceRefs:
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: No default list. An empty-list default would make generated SDKs send this property on every request (Rule 316).
                          description: References to sources for the Service Desk integration template.  May only be specified if universalManager is false.
                          type: array
                          items:
                            allOf:
                              - type: object
                                title: Service Desk Source
                                description: Source for Service Desk integration template.
                                properties:
                                  type:
                                    type: string
                                    description: DTO type of source for service desk integration template.
                                    enum:
                                      - SOURCE
                                    example: SOURCE
                                  id:
                                    type: string
                                    description: ID of source for service desk integration template.
                                    example: 2c9180835d191a86015d28455b4b232a
                                  name:
                                    type: string
                                    description: Human-readable name of source for service desk integration template.
                                    example: HR Active Directory
                          example:
                            - type: SOURCE
                              id: 2c9180855d191c59015d291ceb051111
                              name: My Source 1
                            - type: SOURCE
                              id: 2c9180855d191c59015d291ceb052222
                              name: My Source 2
                        planInitializerScript:
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: The property is already nullable. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                          description: This is a reference to a plan initializer script.
                          type: object
                          nullable: true
                          properties:
                            source:
                              description: This is a Rule that allows provisioning instruction changes.
                              type: string
                              nullable: true
                              default: null
                              example: |
                                <?xml version='1.0' encoding='UTF-8'?>\r\n<!DOCTYPE Rule PUBLIC \"sailpoint.dtd\" \"sailpoint.dtd\">\r\n<Rule name=\"Example Rule\" type=\"BeforeProvisioning\">\r\n  <Description>Before Provisioning Rule which changes disables and enables to a modify.</Description>\r\n  <Source><![CDATA[\r\nimport sailpoint.object.*;\r\nimport sailpoint.object.ProvisioningPlan.AccountRequest;\r\nimport sailpoint.object.ProvisioningPlan.AccountRequest.Operation;\r\nimport sailpoint.object.ProvisioningPlan.AttributeRequest;\r\nimport sailpoint.object.ProvisioningPlan;\r\nimport sailpoint.object.ProvisioningPlan.Operation;\r\n\r\nfor ( AccountRequest accountRequest : plan.getAccountRequests() ) {\r\n  if ( accountRequest.getOp().equals( ProvisioningPlan.ObjectOperation.Disable ) ) {\r\n    accountRequest.setOp( ProvisioningPlan.ObjectOperation.Modify );\r\n  }\r\n  if ( accountRequest.getOp().equals( ProvisioningPlan.ObjectOperation.Enable ) ) {\r\n    accountRequest.setOp( ProvisioningPlan.ObjectOperation.Modify );\r\n  }\r\n}\r\n\r\n  ]]></Source>
                        noProvisioningRequests:
                          x-sailpoint-lint-ignore:
                            schema-boolean-names-should-be-positive: noProvisioningRequests is the existing wire name returned and accepted by the service. Renaming it would break existing clients (Rule 312).
                          description: Name of an attribute that when true disables the saving of ProvisioningRequest objects whenever plans are sent through this integration.
                          type: boolean
                          default: false
                          example: true
                        provisioningRequestExpiration:
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: There is no fixed default number of hours to document for this setting (Rule 316).
                          description: When saving pending requests is enabled, this defines the number of hours the request is allowed to live before it is considered expired and no longer affects plan compilation.
                          type: integer
                          nullable: true
                          format: int32
                          example: 7
                    attributes:
                      description: Service Desk integration's attributes. Validation constraints enforced by the implementation.
                      type: object
                      additionalProperties: true
                      example:
                        property: value
                        key: value
                    beforeProvisioningRule:
                      x-sailpoint-lint-ignore:
                        schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                      allOf:
                        - type: object
                          title: Before Provisioning Rule Dto
                          description: Before Provisioning Rule.
                          properties:
                            type:
                              type: string
                              description: Before Provisioning Rule DTO type.
                              enum:
                                - RULE
                              example: RULE
                            id:
                              type: string
                              description: Before Provisioning Rule ID.
                              example: 048eb3d55c5a4758bd07dccb87741c78
                            name:
                              type: string
                              description: Rule display name.
                              example: Before Provisioning Airtable Rule
                    credentialProviderEnabled:
                      description: Indicates whether a credential provider is used for this Service Desk integration.
                      type: boolean
                      default: false
                      example: false
              title: servicedeskintegrationdto
        required: true
      responses:
        '200':
          description: ServiceDeskIntegrationDto as updated
          content:
            application/json:
              schema:
                allOf:
                  - type: object
                    description: Service Desk integration's specification.
                    required:
                      - name
                      - description
                      - type
                      - attributes
                    properties:
                      id:
                        type: string
                        nullable: true
                        default: null
                        description: Unique identifier for the Service Desk integration
                        example: 62945a496ef440189b1f03e3623411c8
                      name:
                        description: Service Desk integration's name. The name must be unique.
                        type: string
                        example: Service Desk Integration Name
                      created:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Set by the server. Clients do not send it (Rule 316).
                        type: string
                        format: date-time
                        description: The date and time the Service Desk integration was created
                        example: '2024-01-17T18:45:25.994Z'
                      modified:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Set by the server. Clients do not send it (Rule 316).
                        type: string
                        format: date-time
                        description: The date and time the Service Desk integration was last modified
                        example: '2024-02-18T18:45:25.994Z'
                      description:
                        description: Service Desk integration's description.
                        type: string
                        example: A very nice Service Desk integration
                      type:
                        x-sailpoint-lint-ignore:
                          schema-property-names-must-not-be-type: type is the existing wire name for the integration type. Renaming it would break existing clients (Rule 410).
                        description: |
                          Service Desk integration types:

                          - ServiceNowSDIM
                          - ServiceNow
                        type: string
                        default: ServiceNowSDIM
                        example: ServiceNowSDIM
                      ownerRef:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                        description: Owner of the Service Desk integration. This is null when the integration has no owner.
                        nullable: true
                        allOf:
                          - type: object
                            title: Owner Dto
                            description: Owner's identity.
                            properties:
                              type:
                                type: string
                                description: Owner's DTO type.
                                enum:
                                  - IDENTITY
                                example: IDENTITY
                              id:
                                type: string
                                description: Owner's identity ID.
                                example: 2c9180a46faadee4016fb4e018c20639
                              name:
                                type: string
                                description: Owner's name.
                                example: Support
                      clusterRef:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                        allOf:
                          - type: object
                            title: Source Cluster Dto
                            description: Source cluster.
                            properties:
                              type:
                                type: string
                                description: Source cluster DTO type.
                                enum:
                                  - CLUSTER
                                example: CLUSTER
                              id:
                                type: string
                                description: Source cluster ID.
                                example: 2c9180847a7fccdd017aa5896f9f4f6f
                              name:
                                type: string
                                description: Source cluster display name.
                                example: Training VA
                      cluster:
                        description: Deprecated. Use clusterRef instead. Cluster ID for the Service Desk integration.
                        type: string
                        example: xyzzy999
                        deprecated: true
                        nullable: true
                        default: null
                      managedSources:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Deprecated. An empty-list default would make generated SDKs send this property on every request (Rule 316).
                        description: Deprecated. Use provisioningConfig.managedResourceRefs instead. Source IDs for the Service Desk integration.
                        type: array
                        items:
                          type: string
                        deprecated: true
                        example:
                          - 2c9180835d191a86015d28455b4a2329
                          - 2c5680835d191a85765d28455b4a9823
                      provisioningConfig:
                        description: The 'provisioningConfig' property specifies the configuration used to provision integrations.
                        type: object
                        title: Provisioning Config
                        properties:
                          universalManager:
                            description: Specifies whether this configuration is used to manage provisioning requests for all sources from the org.  If true, no managedResourceRefs are allowed.
                            type: boolean
                            readOnly: true
                            default: false
                            example: true
                          managedResourceRefs:
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: No default list. An empty-list default would make generated SDKs send this property on every request (Rule 316).
                            description: References to sources for the Service Desk integration template.  May only be specified if universalManager is false.
                            type: array
                            items:
                              allOf:
                                - type: object
                                  title: Service Desk Source
                                  description: Source for Service Desk integration template.
                                  properties:
                                    type:
                                      type: string
                                      description: DTO type of source for service desk integration template.
                                      enum:
                                        - SOURCE
                                      example: SOURCE
                                    id:
                                      type: string
                                      description: ID of source for service desk integration template.
                                      example: 2c9180835d191a86015d28455b4b232a
                                    name:
                                      type: string
                                      description: Human-readable name of source for service desk integration template.
                                      example: HR Active Directory
                            example:
                              - type: SOURCE
                                id: 2c9180855d191c59015d291ceb051111
                                name: My Source 1
                              - type: SOURCE
                                id: 2c9180855d191c59015d291ceb052222
                                name: My Source 2
                          planInitializerScript:
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: The property is already nullable. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                            description: This is a reference to a plan initializer script.
                            type: object
                            nullable: true
                            properties:
                              source:
                                description: This is a Rule that allows provisioning instruction changes.
                                type: string
                                nullable: true
                                default: null
                                example: |
                                  <?xml version='1.0' encoding='UTF-8'?>\r\n<!DOCTYPE Rule PUBLIC \"sailpoint.dtd\" \"sailpoint.dtd\">\r\n<Rule name=\"Example Rule\" type=\"BeforeProvisioning\">\r\n  <Description>Before Provisioning Rule which changes disables and enables to a modify.</Description>\r\n  <Source><![CDATA[\r\nimport sailpoint.object.*;\r\nimport sailpoint.object.ProvisioningPlan.AccountRequest;\r\nimport sailpoint.object.ProvisioningPlan.AccountRequest.Operation;\r\nimport sailpoint.object.ProvisioningPlan.AttributeRequest;\r\nimport sailpoint.object.ProvisioningPlan;\r\nimport sailpoint.object.ProvisioningPlan.Operation;\r\n\r\nfor ( AccountRequest accountRequest : plan.getAccountRequests() ) {\r\n  if ( accountRequest.getOp().equals( ProvisioningPlan.ObjectOperation.Disable ) ) {\r\n    accountRequest.setOp( ProvisioningPlan.ObjectOperation.Modify );\r\n  }\r\n  if ( accountRequest.getOp().equals( ProvisioningPlan.ObjectOperation.Enable ) ) {\r\n    accountRequest.setOp( ProvisioningPlan.ObjectOperation.Modify );\r\n  }\r\n}\r\n\r\n  ]]></Source>
                          noProvisioningRequests:
                            x-sailpoint-lint-ignore:
                              schema-boolean-names-should-be-positive: noProvisioningRequests is the existing wire name returned and accepted by the service. Renaming it would break existing clients (Rule 312).
                            description: Name of an attribute that when true disables the saving of ProvisioningRequest objects whenever plans are sent through this integration.
                            type: boolean
                            default: false
                            example: true
                          provisioningRequestExpiration:
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: There is no fixed default number of hours to document for this setting (Rule 316).
                            description: When saving pending requests is enabled, this defines the number of hours the request is allowed to live before it is considered expired and no longer affects plan compilation.
                            type: integer
                            nullable: true
                            format: int32
                            example: 7
                      attributes:
                        description: Service Desk integration's attributes. Validation constraints enforced by the implementation.
                        type: object
                        additionalProperties: true
                        example:
                          property: value
                          key: value
                      beforeProvisioningRule:
                        x-sailpoint-lint-ignore:
                          schema-optional-properties-must-have-default: Object reference. A default of null on an object property fails openapi-generator spec validation (Rule 316).
                        allOf:
                          - type: object
                            title: Before Provisioning Rule Dto
                            description: Before Provisioning Rule.
                            properties:
                              type:
                                type: string
                                description: Before Provisioning Rule DTO type.
                                enum:
                                  - RULE
                                example: RULE
                              id:
                                type: string
                                description: Before Provisioning Rule ID.
                                example: 048eb3d55c5a4758bd07dccb87741c78
                              name:
                                type: string
                                description: Rule display name.
                                example: Before Provisioning Airtable Rule
                      credentialProviderEnabled:
                        description: Indicates whether a credential provider is used for this Service Desk integration.
                        type: boolean
                        default: false
                        example: false
                title: servicedeskintegrationdto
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
