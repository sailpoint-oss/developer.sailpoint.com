# Create machine identity

> Use this API to create a machine identity.

## OpenAPI

```yaml POST /machine-identities/v1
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
  /machine-identities/v1:
    post:
      description: |-
        Use this API to create a machine identity.
        The maximum supported length for the description field is 2000 characters.
      operationId: createMachineIdentityV1
      security:
        - userAuth:
            - idn:mis-identity:manage
        - applicationAuth:
            - idn:mis-identity:manage
      parameters:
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
                - allOf:
                    - type: object
                      title: Base Common Dto
                      required:
                        - name
                      properties:
                        id:
                          description: System-generated unique ID of the Object
                          type: string
                          example: id12345
                          readOnly: true
                        name:
                          description: Name of the Object
                          type: string
                          example: aName
                          nullable: true
                        created:
                          description: Creation date of the Object
                          type: string
                          example: '2015-05-28T14:07:17Z'
                          format: date-time
                          readOnly: true
                        modified:
                          description: Last modification date of the Object
                          type: string
                          example: '2015-05-28T14:07:17Z'
                          format: date-time
                          readOnly: true
                    - type: object
                      title: MachineIdentityDto
                      required:
                        - nativeIdentity
                        - subtype
                      properties:
                        nativeIdentity:
                          type: string
                          description: The native identity associated to the machine identity directly aggregated from a source
                          example: abc:123:dddd
                        description:
                          type: string
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: Description is optional; when omitted, the field is left unset.
                          description: Description of machine identity
                          example: ''
                        attributes:
                          type: object
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: Custom attributes are optional; when omitted, no custom attributes are set.
                          description: A map of custom machine identity attributes
                          example: '{"Region":"EU"}'
                        subtype:
                          type: string
                          description: The subtype value associated to the machine identity
                          example: Application
                        owners:
                          type: object
                          nullable: true
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: Owners are optional; when omitted, no owner configuration is assigned.
                          description: The owner configuration associated to the machine identity
                          properties:
                            primaryIdentity:
                              type: object
                              description: Defines the identity which is selected as the primary owner
                              nullable: true
                              x-sailpoint-lint-ignore:
                                schema-optional-properties-must-have-default: Primary owner and its reference fields (type, id, name) are optional; when omitted, no primary owner is assigned.
                                schema-property-names-must-not-be-type: Property name "type" matches BaseReferenceDto wire contract (IDENTITY). Renaming it would break existing API consumers.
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
                                  type: string
                                  x-sailpoint-lint-ignore:
                                    schema-optional-properties-must-have-default: No default id; each owner reference carries a specific identity ID.
                                  description: ID of the object to which this reference applies
                                  example: 2c91808568c529c60168cca6f90c1313
                                name:
                                  type: string
                                  x-sailpoint-lint-ignore:
                                    schema-optional-properties-must-have-default: No default name; display name is resolved from the referenced identity.
                                  description: Human-readable display name of the object to which this reference applies
                                  example: William Wilson
                            secondaryIdentities:
                              type: array
                              nullable: true
                              x-sailpoint-lint-ignore:
                                schema-arrays-must-not-be-nullable: The service returns null for secondaryIdentities when no secondary owners are set and accepts null on write.
                                schema-optional-properties-must-have-default: Secondary owners are optional; when omitted, no secondary owners are assigned.
                              items:
                                type: object
                                title: Base Reference Dto
                                properties:
                                  type:
                                    description: DTO type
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
                                    example: IDENTITY
                                    title: dtotype
                                  id:
                                    type: string
                                    description: ID of the object to which this reference applies
                                    example: 2c91808568c529c60168cca6f90c1313
                                  name:
                                    type: string
                                    description: Human-readable display name of the object to which this reference applies
                                    example: William Wilson
                              description: Defines the identities which are selected as secondary owners
                        sourceId:
                          type: string
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: No default sourceId; when omitted, the machine identity is not linked to a source.
                          description: The source id associated to the machine identity
                          example: 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa
                        uuid:
                          type: string
                          nullable: true
                          x-sailpoint-lint-ignore:
                            schema-optional-properties-must-have-default: No default uuid; when omitted, the field is left unset.
                          description: The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually.
                          example: f5dd23fe-3414-42b7-bb1c-869400ad7a10
                  title: machineidentity
                - type: object
                  title: Machine Identity Request
                  properties:
                    userEntitlements:
                      type: array
                      description: The user entitlements associated to the machine identity
                      items:
                        type: object
                        required:
                          - entitlementId
                          - sourceId
                        properties:
                          entitlementId:
                            type: string
                            description: The ID of the entitlement
                            example: 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa
                          sourceId:
                            type: string
                            description: The source ID of the entitlement
                            example: 5898b7c1-620c-49c6-cccc-cbf81eb4bddd
              title: machineidentityrequest
      responses:
        '200':
          description: Machine Identity created.
          content:
            application/json:
              schema:
                allOf:
                  - allOf:
                      - type: object
                        title: Base Common Dto
                        required:
                          - name
                        properties:
                          id:
                            description: System-generated unique ID of the Object
                            type: string
                            example: id12345
                            readOnly: true
                          name:
                            description: Name of the Object
                            type: string
                            example: aName
                            nullable: true
                          created:
                            description: Creation date of the Object
                            type: string
                            example: '2015-05-28T14:07:17Z'
                            format: date-time
                            readOnly: true
                          modified:
                            description: Last modification date of the Object
                            type: string
                            example: '2015-05-28T14:07:17Z'
                            format: date-time
                            readOnly: true
                      - type: object
                        title: MachineIdentityDto
                        required:
                          - nativeIdentity
                          - subtype
                        properties:
                          nativeIdentity:
                            type: string
                            description: The native identity associated to the machine identity directly aggregated from a source
                            example: abc:123:dddd
                          description:
                            type: string
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: Description is optional; when omitted, the field is left unset.
                            description: Description of machine identity
                            example: ''
                          attributes:
                            type: object
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: Custom attributes are optional; when omitted, no custom attributes are set.
                            description: A map of custom machine identity attributes
                            example: '{"Region":"EU"}'
                          subtype:
                            type: string
                            description: The subtype value associated to the machine identity
                            example: Application
                          owners:
                            type: object
                            nullable: true
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: Owners are optional; when omitted, no owner configuration is assigned.
                            description: The owner configuration associated to the machine identity
                            properties:
                              primaryIdentity:
                                type: object
                                description: Defines the identity which is selected as the primary owner
                                nullable: true
                                x-sailpoint-lint-ignore:
                                  schema-optional-properties-must-have-default: Primary owner and its reference fields (type, id, name) are optional; when omitted, no primary owner is assigned.
                                  schema-property-names-must-not-be-type: Property name "type" matches BaseReferenceDto wire contract (IDENTITY). Renaming it would break existing API consumers.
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
                                    type: string
                                    x-sailpoint-lint-ignore:
                                      schema-optional-properties-must-have-default: No default id; each owner reference carries a specific identity ID.
                                    description: ID of the object to which this reference applies
                                    example: 2c91808568c529c60168cca6f90c1313
                                  name:
                                    type: string
                                    x-sailpoint-lint-ignore:
                                      schema-optional-properties-must-have-default: No default name; display name is resolved from the referenced identity.
                                    description: Human-readable display name of the object to which this reference applies
                                    example: William Wilson
                              secondaryIdentities:
                                type: array
                                nullable: true
                                x-sailpoint-lint-ignore:
                                  schema-arrays-must-not-be-nullable: The service returns null for secondaryIdentities when no secondary owners are set and accepts null on write.
                                  schema-optional-properties-must-have-default: Secondary owners are optional; when omitted, no secondary owners are assigned.
                                items:
                                  type: object
                                  title: Base Reference Dto
                                  properties:
                                    type:
                                      description: DTO type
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
                                      example: IDENTITY
                                      title: dtotype
                                    id:
                                      type: string
                                      description: ID of the object to which this reference applies
                                      example: 2c91808568c529c60168cca6f90c1313
                                    name:
                                      type: string
                                      description: Human-readable display name of the object to which this reference applies
                                      example: William Wilson
                                description: Defines the identities which are selected as secondary owners
                          sourceId:
                            type: string
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: No default sourceId; when omitted, the machine identity is not linked to a source.
                            description: The source id associated to the machine identity
                            example: 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa
                          uuid:
                            type: string
                            nullable: true
                            x-sailpoint-lint-ignore:
                              schema-optional-properties-must-have-default: No default uuid; when omitted, the field is left unset.
                            description: The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually.
                            example: f5dd23fe-3414-42b7-bb1c-869400ad7a10
                    title: machineidentity
                  - type: object
                    title: Machine Identity Response
                    properties:
                      manuallyEdited:
                        type: boolean
                        description: Indicates if the machine identity has been manually edited
                        default: false
                        example: true
                      manuallyCreated:
                        type: boolean
                        description: Indicates if the machine identity has been manually created
                        default: false
                        example: true
                      source:
                        type: object
                        description: The source of the machine identity
                        allOf:
                          - type: object
                            title: Base Reference Dto
                            properties:
                              type:
                                description: DTO type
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
                                example: IDENTITY
                                title: dtotype
                              id:
                                type: string
                                description: ID of the object to which this reference applies
                                example: 2c91808568c529c60168cca6f90c1313
                              name:
                                type: string
                                description: Human-readable display name of the object to which this reference applies
                                example: William Wilson
                          - example:
                              id: 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa
                              name: Active Directory
                              type: SOURCE
                      datasetId:
                        type: string
                        nullable: true
                        description: The dataset id associated to the source in which the identity was retrieved from. Null for machine identities that were created manually.
                        example: 8886e5e3-63d0-462f-a195-d98da885b8dc
                      userEntitlements:
                        type: array
                        description: The user entitlements associated to the machine identity
                        items:
                          type: object
                          properties:
                            sourceId:
                              type: string
                              description: The source ID of the entitlement
                              example: 5898b7c1-620c-49c6-cccc-cbf81eb4bddd
                            entitlementId:
                              type: string
                              description: The ID of the entitlement
                              example: 6d28b7c1-620c-49c6-b6d5-cbf81eb4b5fa
                            displayName:
                              type: string
                              description: The display name of the entitlement
                              example: Entitlement Name
                            source:
                              type: object
                              description: The source of the entitlement
                              allOf:
                                - type: object
                                  title: Base Reference Dto
                                  properties:
                                    type:
                                      description: DTO type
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
                                      example: IDENTITY
                                      title: dtotype
                                    id:
                                      type: string
                                      description: ID of the object to which this reference applies
                                      example: 2c91808568c529c60168cca6f90c1313
                                    name:
                                      type: string
                                      description: Human-readable display name of the object to which this reference applies
                                      example: William Wilson
                                - example:
                                    id: 5898b7c1-620c-49c6-cccc-cbf81eb4bddd
                                    name: Test Source
                                    type: SOURCE
                      existsOnSource:
                        type: string
                        nullable: true
                        readOnly: true
                        description: Indicates whether the machine identity still exists on its source. Manually created machine identities return `FALSE`.
                        enum:
                          - 'TRUE'
                          - 'FALSE'
                          - NOT_APPLICABLE
                          - null
                        example: 'FALSE'
                      businessApplicationRefs:
                        type: array
                        nullable: true
                        maxItems: 1
                        description: |-
                          Business Application references associated with this machine identity.
                          Available when Business Applications is enabled for the tenant; null when it is not enabled.
                          On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation.
                        items:
                          type: object
                          title: Business Application Ref
                          description: |-
                            Reference to a Business Application associated with a machine identity.
                            Available when Business Applications is enabled for the tenant.
                            At most one Business Application reference is supported per machine identity on create and patch.
                          required:
                            - type
                            - id
                          properties:
                            type:
                              type: string
                              description: Reference type. Must be `BUSINESS_APPLICATION`.
                              enum:
                                - BUSINESS_APPLICATION
                              example: BUSINESS_APPLICATION
                            id:
                              type: string
                              format: uuid
                              description: Existing Business Application id in the tenant.
                              example: 2ee5e239-e68c-4d69-93fb-6c7ce4576190
                            name:
                              type: string
                              nullable: true
                              description: |-
                                Business Application display name.
                                Ignored on write; responses are enriched from the Business Application.
                              example: Cursor
                            sanctionedStatus:
                              allOf:
                                - type: string
                                  title: Sanctioned Status
                                  description: |-
                                    Sanctioned status for a Business Application or the derived effective status on a machine identity.
                                    Values are case-sensitive.
                                  enum:
                                    - SANCTIONED
                                    - UNSANCTIONED
                                    - UNKNOWN
                                  example: SANCTIONED
                              readOnly: true
                              description: |-
                                Sanctioned status of the linked Business Application.
                                Ignored on write; responses are enriched from the Business Application.
                              example: SANCTIONED
                            correlationType:
                              allOf:
                                - type: string
                                  title: Correlation Type
                                  description: |-
                                    Whether the Business Application reference was manually assigned or automatically correlated.
                                    On write (create/patch), omit or send `MANUAL` (default). `AUTOMATIC` is rejected with `400 Bad Request`.
                                  enum:
                                    - MANUAL
                                    - AUTOMATIC
                                  example: MANUAL
                              description: |-
                                Correlation type for this reference.
                                On write: omit or `MANUAL` (default). `AUTOMATIC` is rejected (`400`).
                                On response: may be `MANUAL` or `AUTOMATIC`.
                              example: MANUAL
                      effectiveSanctionedStatus:
                        readOnly: true
                        nullable: true
                        allOf:
                          - type: string
                            title: Sanctioned Status
                            description: |-
                              Sanctioned status for a Business Application or the derived effective status on a machine identity.
                              Values are case-sensitive.
                            enum:
                              - SANCTIONED
                              - UNSANCTIONED
                              - UNKNOWN
                            example: SANCTIONED
                        description: |-
                          Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present.
                          Available when Business Applications is enabled for the tenant; null when it is not enabled.
                        example: UNKNOWN
                      privilegeLevel:
                        type: string
                        nullable: true
                        readOnly: true
                        description: Privilege level of the machine identity. Null when no privilege level is known.
                        example: HIGH
                title: machineidentityresponse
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
