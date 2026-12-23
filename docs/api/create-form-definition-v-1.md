# Creates a form definition.

> Creates a form definition.

## OpenAPI

```yaml POST /form-definitions/v1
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
  /form-definitions/v1:
    post:
      description: Creates a form definition.
      operationId: createFormDefinitionV1
      security:
        - userAuth:
            - sp:forms:manage
      requestBody:
        description: Body is the request payload to create form definition request
        content:
          application/json:
            schema:
              properties:
                description:
                  description: Description is the form definition description
                  example: My form description
                  maxLength: 2000
                  minLength: 0
                  type: string
                  x-go-name: Description
                formConditions:
                  description: FormConditions is the conditional logic that modify the form dynamically modify the form as the recipient is interacting out the form
                  items:
                    description: Represent a form conditional.
                    properties:
                      ruleOperator:
                        description: |-
                          ConditionRuleLogicalOperatorType value.
                          AND ConditionRuleLogicalOperatorTypeAnd
                          OR ConditionRuleLogicalOperatorTypeOr
                        enum:
                          - AND
                          - OR
                        example: AND
                        type: string
                        x-go-enum-desc: |-
                          AND ConditionRuleLogicalOperatorTypeAnd
                          OR ConditionRuleLogicalOperatorTypeOr
                        x-go-name: RuleOperator
                      rules:
                        description: List of rules.
                        items:
                          properties:
                            sourceType:
                              description: |-
                                Defines the type of object being selected. It will be either a reference to a form input (by input name) or a form element (by technical key).
                                INPUT ConditionRuleSourceTypeInput
                                ELEMENT ConditionRuleSourceTypeElement
                              enum:
                                - INPUT
                                - ELEMENT
                              example: ELEMENT
                              type: string
                              x-go-enum-desc: |-
                                INPUT ConditionRuleSourceTypeInput
                                ELEMENT ConditionRuleSourceTypeElement
                              x-go-name: SourceType
                            source:
                              description: |-
                                Source - if the sourceType is ConditionRuleSourceTypeInput, the source type is the name of the form input to accept. However, if the sourceType is ConditionRuleSourceTypeElement,
                                the source is the name of a technical key of an element to retrieve its value.
                              example: department
                              type: string
                              x-go-name: Source
                            operator:
                              description: |-
                                ConditionRuleComparisonOperatorType value.
                                EQ ConditionRuleComparisonOperatorTypeEquals  This comparison operator compares the source and target for equality.
                                NE ConditionRuleComparisonOperatorTypeNotEquals  This comparison operator compares the source and target for inequality.
                                CO ConditionRuleComparisonOperatorTypeContains  This comparison operator searches the source to see whether it contains the value.
                                NOT_CO ConditionRuleComparisonOperatorTypeNotContains
                                IN ConditionRuleComparisonOperatorTypeIncludes  This comparison operator searches the source if it equals any of the values.
                                NOT_IN ConditionRuleComparisonOperatorTypeNotIncludes
                                EM ConditionRuleComparisonOperatorTypeEmpty
                                NOT_EM ConditionRuleComparisonOperatorTypeNotEmpty
                                SW ConditionRuleComparisonOperatorTypeStartsWith  Checks whether a string starts with another substring of the same string. This operator is case-sensitive.
                                NOT_SW ConditionRuleComparisonOperatorTypeNotStartsWith
                                EW ConditionRuleComparisonOperatorTypeEndsWith  Checks whether a string ends with another substring of the same string. This operator is case-sensitive.
                                NOT_EW ConditionRuleComparisonOperatorTypeNotEndsWith
                              enum:
                                - EQ
                                - NE
                                - CO
                                - NOT_CO
                                - IN
                                - NOT_IN
                                - EM
                                - NOT_EM
                                - SW
                                - NOT_SW
                                - EW
                                - NOT_EW
                              example: EQ
                              type: string
                              x-go-enum-desc: |-
                                EQ ConditionRuleComparisonOperatorTypeEquals  This comparison operator compares the source and target for equality.
                                NE ConditionRuleComparisonOperatorTypeNotEquals  This comparison operator compares the source and target for inequality.
                                CO ConditionRuleComparisonOperatorTypeContains  This comparison operator searches the source to see whether it contains the value.
                                NOT_CO ConditionRuleComparisonOperatorTypeNotContains
                                IN ConditionRuleComparisonOperatorTypeIncludes  This comparison operator searches the source if it equals any of the values.
                                NOT_IN ConditionRuleComparisonOperatorTypeNotIncludes
                                EM ConditionRuleComparisonOperatorTypeEmpty
                                NOT_EM ConditionRuleComparisonOperatorTypeNotEmpty
                                SW ConditionRuleComparisonOperatorTypeStartsWith  Checks whether a string starts with another substring of the same string. This operator is case-sensitive.
                                NOT_SW ConditionRuleComparisonOperatorTypeNotStartsWith
                                EW ConditionRuleComparisonOperatorTypeEndsWith  Checks whether a string ends with another substring of the same string. This operator is case-sensitive.
                                NOT_EW ConditionRuleComparisonOperatorTypeNotEndsWith
                              x-go-name: Operator
                            valueType:
                              description: |-
                                ConditionRuleValueType type.
                                STRING ConditionRuleValueTypeString  This value is a static string.
                                STRING_LIST ConditionRuleValueTypeStringList  This value is an array of string values.
                                INPUT ConditionRuleValueTypeInput  This value is a reference to a form input.
                                ELEMENT ConditionRuleValueTypeElement  This value is a reference to a form element (by technical key).
                                LIST ConditionRuleValueTypeList
                                BOOLEAN ConditionRuleValueTypeBoolean
                              enum:
                                - STRING
                                - STRING_LIST
                                - INPUT
                                - ELEMENT
                                - LIST
                                - BOOLEAN
                              example: STRING
                              type: string
                              x-go-enum-desc: |-
                                STRING ConditionRuleValueTypeString  This value is a static string.
                                STRING_LIST ConditionRuleValueTypeStringList   This value is an array of string values.
                                INPUT ConditionRuleValueTypeInput  This value is a reference to a form input.
                                ELEMENT ConditionRuleValueTypeElement  This value is a reference to a form element (by technical key).
                                LIST ConditionRuleValueTypeList
                                BOOLEAN ConditionRuleValueTypeBoolean
                              x-go-name: ValueType
                            value:
                              type: string
                              description: Based on the ValueType.
                              example: Engineering
                              x-go-name: Value
                          type: object
                          x-go-package: github.com/sailpoint/sp-forms/domain
                          title: conditionrule
                        type: array
                        x-go-name: Rules
                      effects:
                        description: List of effects.
                        items:
                          description: Effect produced by a condition.
                          properties:
                            effectType:
                              description: |-
                                Type of effect to perform when the conditions are evaluated for this logic block.
                                HIDE ConditionEffectTypeHide  Disables validations.
                                SHOW ConditionEffectTypeShow  Enables validations.
                                DISABLE ConditionEffectTypeDisable  Disables validations.
                                ENABLE ConditionEffectTypeEnable  Enables validations.
                                REQUIRE ConditionEffectTypeRequire
                                OPTIONAL ConditionEffectTypeOptional
                                SUBMIT_MESSAGE ConditionEffectTypeSubmitMessage
                                SUBMIT_NOTIFICATION ConditionEffectTypeSubmitNotification
                                SET_DEFAULT_VALUE ConditionEffectTypeSetDefaultValue  This value is ignored on purpose.
                              enum:
                                - HIDE
                                - SHOW
                                - DISABLE
                                - ENABLE
                                - REQUIRE
                                - OPTIONAL
                                - SUBMIT_MESSAGE
                                - SUBMIT_NOTIFICATION
                                - SET_DEFAULT_VALUE
                              example: HIDE
                              type: string
                              x-go-enum-desc: |-
                                HIDE ConditionEffectTypeHide  Disables validations.
                                SHOW ConditionEffectTypeShow  Enables validations.
                                DISABLE ConditionEffectTypeDisable  Disables validations.
                                ENABLE ConditionEffectTypeEnable  Enables validations.
                                REQUIRE ConditionEffectTypeRequire
                                OPTIONAL ConditionEffectTypeOptional
                                SUBMIT_MESSAGE ConditionEffectTypeSubmitMessage
                                SUBMIT_NOTIFICATION ConditionEffectTypeSubmitNotification
                                SET_DEFAULT_VALUE ConditionEffectTypeSetDefaultValue  This value is ignored on purpose.
                              x-go-name: EffectType
                            config:
                              description: Arbitrary map containing a configuration based on the EffectType.
                              type: object
                              properties:
                                defaultValueLabel:
                                  type: string
                                  description: Effect type's label.
                                  example: Access to Remove
                                element:
                                  type: string
                                  description: Element's identifier.
                                  example: 8110662963316867
                              x-go-name: Config
                          type: object
                          x-go-package: github.com/sailpoint/sp-forms/domain
                          title: conditioneffect
                        type: array
                        x-go-name: Effects
                    type: object
                    x-go-package: github.com/sailpoint/sp-forms/domain
                    title: formcondition
                  type: array
                  x-go-name: FormConditions
                formElements:
                  description: FormElements is a list of nested form elements
                  items:
                    properties:
                      id:
                        description: Form element identifier.
                        example: 00000000-0000-0000-0000-000000000000
                        type: string
                        x-go-name: ID
                      elementType:
                        description: |-
                          FormElementType value. 
                          TEXT FormElementTypeText
                          TOGGLE FormElementTypeToggle
                          TEXTAREA FormElementTypeTextArea
                          HIDDEN FormElementTypeHidden
                          PHONE FormElementTypePhone
                          EMAIL FormElementTypeEmail
                          SELECT FormElementTypeSelect
                          DATE FormElementTypeDate
                          SECTION FormElementTypeSection
                          COLUMN_SET FormElementTypeColumns
                          IMAGE FormElementTypeImage
                          DESCRIPTION FormElementTypeDescription
                        enum:
                          - TEXT
                          - TOGGLE
                          - TEXTAREA
                          - HIDDEN
                          - PHONE
                          - EMAIL
                          - SELECT
                          - DATE
                          - SECTION
                          - COLUMN_SET
                          - IMAGE
                          - DESCRIPTION
                        example: TEXT
                        type: string
                        x-go-name: ElementType
                      config:
                        additionalProperties: true
                        description: Config object.
                        example:
                          label: Department
                        type: object
                        x-go-name: Config
                        x-go-enum-desc: |-
                          TEXT FormElementTypeText
                          TOGGLE FormElementTypeToggle
                          TEXTAREA FormElementTypeTextArea
                          HIDDEN FormElementTypeHidden
                          PHONE FormElementTypePhone
                          EMAIL FormElementTypeEmail
                          SELECT FormElementTypeSelect
                          DATE FormElementTypeDate
                          SECTION FormElementTypeSection
                          COLUMNS FormElementTypeColumns
                      key:
                        description: Technical key.
                        example: department
                        type: string
                        x-go-name: Key
                      validations:
                        nullable: true
                        type: array
                        items:
                          description: Set of FormElementValidation items.
                          type: object
                          properties:
                            validationType:
                              description: The type of data validation that you wish to enforce, e.g., a required field, a minimum length, etc.
                              example: REQUIRED
                              type: string
                              enum:
                                - REQUIRED
                                - MIN_LENGTH
                                - MAX_LENGTH
                                - REGEX
                                - DATE
                                - MAX_DATE
                                - MIN_DATE
                                - LESS_THAN_DATE
                                - PHONE
                                - EMAIL
                                - DATA_SOURCE
                                - TEXTAREA
                          x-go-package: github.com/sailpoint/sp-forms/domain
                          title: formelementvalidationsset
                    type: object
                    x-go-package: github.com/sailpoint/sp-forms/domain
                    title: formelement
                  type: array
                  x-go-name: FormElements
                formInput:
                  description: FormInput is a list of form inputs that are required when creating a form-instance object
                  items:
                    properties:
                      id:
                        description: Unique identifier for the form input.
                        example: 00000000-0000-0000-0000-000000000000
                        type: string
                        x-go-name: ID
                      type:
                        description: |-
                          FormDefinitionInputType value.
                          STRING FormDefinitionInputTypeString
                        enum:
                          - STRING
                          - ARRAY
                        example: STRING
                        type: string
                        x-go-enum-desc: STRING FormDefinitionInputTypeString
                        x-go-name: Type
                      label:
                        description: Name for the form input.
                        example: input1
                        type: string
                        x-go-name: Label
                      description:
                        description: Form input's description.
                        example: A single dynamic scalar value (i.e. number, string, date, etc.) that can be passed into the form for use in conditional logic
                        type: string
                        x-go-name: Description
                    type: object
                    x-go-package: github.com/sailpoint/sp-forms/domain
                    title: formdefinitioninput
                  type: array
                  x-go-name: FormInput
                name:
                  description: Name is the form definition name
                  example: My form
                  maxLength: 255
                  type: string
                  x-go-name: Name
                owner:
                  properties:
                    type:
                      description: |-
                        FormOwnerType value.
                        IDENTITY FormOwnerTypeIdentity
                      enum:
                        - IDENTITY
                      example: IDENTITY
                      type: string
                      x-go-enum-desc: IDENTITY FormOwnerTypeIdentity
                      x-go-name: Type
                    id:
                      description: Unique identifier of the form's owner.
                      example: 2c9180867624cbd7017642d8c8c81f67
                      type: string
                      x-go-name: ID
                    name:
                      description: Name of the form's owner. Only used by the export and import endpoints, where the owner is a reference with type, id and name.
                      example: Grant Smith
                      type: string
                      x-go-name: Name
                    fullName:
                      description: Name of the form's owner, read from the identity service. It is returned in responses and ignored in requests.
                      example: Grant Smith
                      type: string
                      readOnly: true
                      x-go-name: FullName
                  type: object
                  x-go-package: github.com/sailpoint/sp-forms/domain
                  title: formowner
                usedBy:
                  description: UsedBy is a list of objects where when any system uses a particular form it reaches out to the form service to record it is currently being used
                  items:
                    properties:
                      type:
                        description: |-
                          FormUsedByType value. 
                          WORKFLOW FormUsedByTypeWorkflow
                          SOURCE FormUsedByTypeSource
                          MySailPoint FormUsedByType
                        enum:
                          - WORKFLOW
                          - SOURCE
                          - MySailPoint
                        example: WORKFLOW
                        type: string
                        x-go-enum-desc: |-
                          WORKFLOW FormUsedByTypeWorkflow
                          SOURCE FormUsedByTypeSource
                        x-go-name: Type
                      id:
                        description: Unique identifier of the system using the form.
                        example: 61940a92-5484-42bc-bc10-b9982b218cdf
                        type: string
                        x-go-name: ID
                      name:
                        description: Name of the system using the form.
                        example: Access Request Form
                        type: string
                    type: object
                    x-go-package: github.com/sailpoint/sp-forms/domain
                    title: formusedby
                  type: array
                  x-go-name: UsedBy
              required:
                - name
                - owner
              type: object
              x-go-package: github.com/sailpoint/sp-forms/domain
              title: createformdefinitionrequest
            example:
              name: my form
              description: my form description
              owner:
                type: IDENTITY
                id: 00000000-0000-0000-0000-000000000000
              formElements:
                - id: '000000000000'
                  elementType: SECTION
                  config:
                    alignment: LEFT
                    description: elementType must be 'SECTION' for the root formElements,  child formElements must be within the 'config' attribute
                    label: Section
                    labelStyle: h2
                    showLabel: true
                    formElements:
                      - id: '0000000000000'
                        key: textField
                        elementType: TEXT
                        config:
                          default: ''
                          description: ''
                          helpText: form element type text
                          label: Text Field
                          placeholder: ''
                          required: false
                        validations: []
        required: false
      responses:
        '201':
          description: Returns a new form definition
          content:
            application/json:
              schema:
                properties:
                  id:
                    description: Unique guid identifying the form definition.
                    example: 00000000-0000-0000-0000-000000000000
                    type: string
                    x-go-name: FormDefinitionID
                  name:
                    description: Name of the form definition.
                    example: My form
                    type: string
                    x-go-name: Name
                  description:
                    description: Form definition's description.
                    example: My form description
                    type: string
                    x-go-name: Description
                  owner:
                    properties:
                      type:
                        description: |-
                          FormOwnerType value.
                          IDENTITY FormOwnerTypeIdentity
                        enum:
                          - IDENTITY
                        example: IDENTITY
                        type: string
                        x-go-enum-desc: IDENTITY FormOwnerTypeIdentity
                        x-go-name: Type
                      id:
                        description: Unique identifier of the form's owner.
                        example: 2c9180867624cbd7017642d8c8c81f67
                        type: string
                        x-go-name: ID
                      name:
                        description: Name of the form's owner. Only used by the export and import endpoints, where the owner is a reference with type, id and name.
                        example: Grant Smith
                        type: string
                        x-go-name: Name
                      fullName:
                        description: Name of the form's owner, read from the identity service. It is returned in responses and ignored in requests.
                        example: Grant Smith
                        type: string
                        readOnly: true
                        x-go-name: FullName
                    type: object
                    x-go-package: github.com/sailpoint/sp-forms/domain
                    title: formowner
                  usedBy:
                    description: List of objects using the form definition. Whenever a system uses a form, the API reaches out to the form service to record that the system is currently using it.
                    items:
                      properties:
                        type:
                          description: |-
                            FormUsedByType value. 
                            WORKFLOW FormUsedByTypeWorkflow
                            SOURCE FormUsedByTypeSource
                            MySailPoint FormUsedByType
                          enum:
                            - WORKFLOW
                            - SOURCE
                            - MySailPoint
                          example: WORKFLOW
                          type: string
                          x-go-enum-desc: |-
                            WORKFLOW FormUsedByTypeWorkflow
                            SOURCE FormUsedByTypeSource
                          x-go-name: Type
                        id:
                          description: Unique identifier of the system using the form.
                          example: 61940a92-5484-42bc-bc10-b9982b218cdf
                          type: string
                          x-go-name: ID
                        name:
                          description: Name of the system using the form.
                          example: Access Request Form
                          type: string
                      type: object
                      x-go-package: github.com/sailpoint/sp-forms/domain
                      title: formusedby
                    type: array
                    x-go-name: UsedBy
                  formInput:
                    description: List of form inputs required to create a form-instance object.
                    items:
                      properties:
                        id:
                          description: Unique identifier for the form input.
                          example: 00000000-0000-0000-0000-000000000000
                          type: string
                          x-go-name: ID
                        type:
                          description: |-
                            FormDefinitionInputType value.
                            STRING FormDefinitionInputTypeString
                          enum:
                            - STRING
                            - ARRAY
                          example: STRING
                          type: string
                          x-go-enum-desc: STRING FormDefinitionInputTypeString
                          x-go-name: Type
                        label:
                          description: Name for the form input.
                          example: input1
                          type: string
                          x-go-name: Label
                        description:
                          description: Form input's description.
                          example: A single dynamic scalar value (i.e. number, string, date, etc.) that can be passed into the form for use in conditional logic
                          type: string
                          x-go-name: Description
                      type: object
                      x-go-package: github.com/sailpoint/sp-forms/domain
                      title: formdefinitioninput
                    type: array
                    x-go-name: FormInput
                  formElements:
                    description: List of nested form elements.
                    items:
                      properties:
                        id:
                          description: Form element identifier.
                          example: 00000000-0000-0000-0000-000000000000
                          type: string
                          x-go-name: ID
                        elementType:
                          description: |-
                            FormElementType value. 
                            TEXT FormElementTypeText
                            TOGGLE FormElementTypeToggle
                            TEXTAREA FormElementTypeTextArea
                            HIDDEN FormElementTypeHidden
                            PHONE FormElementTypePhone
                            EMAIL FormElementTypeEmail
                            SELECT FormElementTypeSelect
                            DATE FormElementTypeDate
                            SECTION FormElementTypeSection
                            COLUMN_SET FormElementTypeColumns
                            IMAGE FormElementTypeImage
                            DESCRIPTION FormElementTypeDescription
                          enum:
                            - TEXT
                            - TOGGLE
                            - TEXTAREA
                            - HIDDEN
                            - PHONE
                            - EMAIL
                            - SELECT
                            - DATE
                            - SECTION
                            - COLUMN_SET
                            - IMAGE
                            - DESCRIPTION
                          example: TEXT
                          type: string
                          x-go-name: ElementType
                        config:
                          additionalProperties: true
                          description: Config object.
                          example:
                            label: Department
                          type: object
                          x-go-name: Config
                          x-go-enum-desc: |-
                            TEXT FormElementTypeText
                            TOGGLE FormElementTypeToggle
                            TEXTAREA FormElementTypeTextArea
                            HIDDEN FormElementTypeHidden
                            PHONE FormElementTypePhone
                            EMAIL FormElementTypeEmail
                            SELECT FormElementTypeSelect
                            DATE FormElementTypeDate
                            SECTION FormElementTypeSection
                            COLUMNS FormElementTypeColumns
                        key:
                          description: Technical key.
                          example: department
                          type: string
                          x-go-name: Key
                        validations:
                          nullable: true
                          type: array
                          items:
                            description: Set of FormElementValidation items.
                            type: object
                            properties:
                              validationType:
                                description: The type of data validation that you wish to enforce, e.g., a required field, a minimum length, etc.
                                example: REQUIRED
                                type: string
                                enum:
                                  - REQUIRED
                                  - MIN_LENGTH
                                  - MAX_LENGTH
                                  - REGEX
                                  - DATE
                                  - MAX_DATE
                                  - MIN_DATE
                                  - LESS_THAN_DATE
                                  - PHONE
                                  - EMAIL
                                  - DATA_SOURCE
                                  - TEXTAREA
                            x-go-package: github.com/sailpoint/sp-forms/domain
                            title: formelementvalidationsset
                      type: object
                      x-go-package: github.com/sailpoint/sp-forms/domain
                      title: formelement
                    type: array
                    x-go-name: FormElements
                  formConditions:
                    description: Conditional logic that can dynamically modify the form as the recipient is interacting with it.
                    items:
                      description: Represent a form conditional.
                      properties:
                        ruleOperator:
                          description: |-
                            ConditionRuleLogicalOperatorType value.
                            AND ConditionRuleLogicalOperatorTypeAnd
                            OR ConditionRuleLogicalOperatorTypeOr
                          enum:
                            - AND
                            - OR
                          example: AND
                          type: string
                          x-go-enum-desc: |-
                            AND ConditionRuleLogicalOperatorTypeAnd
                            OR ConditionRuleLogicalOperatorTypeOr
                          x-go-name: RuleOperator
                        rules:
                          description: List of rules.
                          items:
                            properties:
                              sourceType:
                                description: |-
                                  Defines the type of object being selected. It will be either a reference to a form input (by input name) or a form element (by technical key).
                                  INPUT ConditionRuleSourceTypeInput
                                  ELEMENT ConditionRuleSourceTypeElement
                                enum:
                                  - INPUT
                                  - ELEMENT
                                example: ELEMENT
                                type: string
                                x-go-enum-desc: |-
                                  INPUT ConditionRuleSourceTypeInput
                                  ELEMENT ConditionRuleSourceTypeElement
                                x-go-name: SourceType
                              source:
                                description: |-
                                  Source - if the sourceType is ConditionRuleSourceTypeInput, the source type is the name of the form input to accept. However, if the sourceType is ConditionRuleSourceTypeElement,
                                  the source is the name of a technical key of an element to retrieve its value.
                                example: department
                                type: string
                                x-go-name: Source
                              operator:
                                description: |-
                                  ConditionRuleComparisonOperatorType value.
                                  EQ ConditionRuleComparisonOperatorTypeEquals  This comparison operator compares the source and target for equality.
                                  NE ConditionRuleComparisonOperatorTypeNotEquals  This comparison operator compares the source and target for inequality.
                                  CO ConditionRuleComparisonOperatorTypeContains  This comparison operator searches the source to see whether it contains the value.
                                  NOT_CO ConditionRuleComparisonOperatorTypeNotContains
                                  IN ConditionRuleComparisonOperatorTypeIncludes  This comparison operator searches the source if it equals any of the values.
                                  NOT_IN ConditionRuleComparisonOperatorTypeNotIncludes
                                  EM ConditionRuleComparisonOperatorTypeEmpty
                                  NOT_EM ConditionRuleComparisonOperatorTypeNotEmpty
                                  SW ConditionRuleComparisonOperatorTypeStartsWith  Checks whether a string starts with another substring of the same string. This operator is case-sensitive.
                                  NOT_SW ConditionRuleComparisonOperatorTypeNotStartsWith
                                  EW ConditionRuleComparisonOperatorTypeEndsWith  Checks whether a string ends with another substring of the same string. This operator is case-sensitive.
                                  NOT_EW ConditionRuleComparisonOperatorTypeNotEndsWith
                                enum:
                                  - EQ
                                  - NE
                                  - CO
                                  - NOT_CO
                                  - IN
                                  - NOT_IN
                                  - EM
                                  - NOT_EM
                                  - SW
                                  - NOT_SW
                                  - EW
                                  - NOT_EW
                                example: EQ
                                type: string
                                x-go-enum-desc: |-
                                  EQ ConditionRuleComparisonOperatorTypeEquals  This comparison operator compares the source and target for equality.
                                  NE ConditionRuleComparisonOperatorTypeNotEquals  This comparison operator compares the source and target for inequality.
                                  CO ConditionRuleComparisonOperatorTypeContains  This comparison operator searches the source to see whether it contains the value.
                                  NOT_CO ConditionRuleComparisonOperatorTypeNotContains
                                  IN ConditionRuleComparisonOperatorTypeIncludes  This comparison operator searches the source if it equals any of the values.
                                  NOT_IN ConditionRuleComparisonOperatorTypeNotIncludes
                                  EM ConditionRuleComparisonOperatorTypeEmpty
                                  NOT_EM ConditionRuleComparisonOperatorTypeNotEmpty
                                  SW ConditionRuleComparisonOperatorTypeStartsWith  Checks whether a string starts with another substring of the same string. This operator is case-sensitive.
                                  NOT_SW ConditionRuleComparisonOperatorTypeNotStartsWith
                                  EW ConditionRuleComparisonOperatorTypeEndsWith  Checks whether a string ends with another substring of the same string. This operator is case-sensitive.
                                  NOT_EW ConditionRuleComparisonOperatorTypeNotEndsWith
                                x-go-name: Operator
                              valueType:
                                description: |-
                                  ConditionRuleValueType type.
                                  STRING ConditionRuleValueTypeString  This value is a static string.
                                  STRING_LIST ConditionRuleValueTypeStringList  This value is an array of string values.
                                  INPUT ConditionRuleValueTypeInput  This value is a reference to a form input.
                                  ELEMENT ConditionRuleValueTypeElement  This value is a reference to a form element (by technical key).
                                  LIST ConditionRuleValueTypeList
                                  BOOLEAN ConditionRuleValueTypeBoolean
                                enum:
                                  - STRING
                                  - STRING_LIST
                                  - INPUT
                                  - ELEMENT
                                  - LIST
                                  - BOOLEAN
                                example: STRING
                                type: string
                                x-go-enum-desc: |-
                                  STRING ConditionRuleValueTypeString  This value is a static string.
                                  STRING_LIST ConditionRuleValueTypeStringList   This value is an array of string values.
                                  INPUT ConditionRuleValueTypeInput  This value is a reference to a form input.
                                  ELEMENT ConditionRuleValueTypeElement  This value is a reference to a form element (by technical key).
                                  LIST ConditionRuleValueTypeList
                                  BOOLEAN ConditionRuleValueTypeBoolean
                                x-go-name: ValueType
                              value:
                                type: string
                                description: Based on the ValueType.
                                example: Engineering
                                x-go-name: Value
                            type: object
                            x-go-package: github.com/sailpoint/sp-forms/domain
                            title: conditionrule
                          type: array
                          x-go-name: Rules
                        effects:
                          description: List of effects.
                          items:
                            description: Effect produced by a condition.
                            properties:
                              effectType:
                                description: |-
                                  Type of effect to perform when the conditions are evaluated for this logic block.
                                  HIDE ConditionEffectTypeHide  Disables validations.
                                  SHOW ConditionEffectTypeShow  Enables validations.
                                  DISABLE ConditionEffectTypeDisable  Disables validations.
                                  ENABLE ConditionEffectTypeEnable  Enables validations.
                                  REQUIRE ConditionEffectTypeRequire
                                  OPTIONAL ConditionEffectTypeOptional
                                  SUBMIT_MESSAGE ConditionEffectTypeSubmitMessage
                                  SUBMIT_NOTIFICATION ConditionEffectTypeSubmitNotification
                                  SET_DEFAULT_VALUE ConditionEffectTypeSetDefaultValue  This value is ignored on purpose.
                                enum:
                                  - HIDE
                                  - SHOW
                                  - DISABLE
                                  - ENABLE
                                  - REQUIRE
                                  - OPTIONAL
                                  - SUBMIT_MESSAGE
                                  - SUBMIT_NOTIFICATION
                                  - SET_DEFAULT_VALUE
                                example: HIDE
                                type: string
                                x-go-enum-desc: |-
                                  HIDE ConditionEffectTypeHide  Disables validations.
                                  SHOW ConditionEffectTypeShow  Enables validations.
                                  DISABLE ConditionEffectTypeDisable  Disables validations.
                                  ENABLE ConditionEffectTypeEnable  Enables validations.
                                  REQUIRE ConditionEffectTypeRequire
                                  OPTIONAL ConditionEffectTypeOptional
                                  SUBMIT_MESSAGE ConditionEffectTypeSubmitMessage
                                  SUBMIT_NOTIFICATION ConditionEffectTypeSubmitNotification
                                  SET_DEFAULT_VALUE ConditionEffectTypeSetDefaultValue  This value is ignored on purpose.
                                x-go-name: EffectType
                              config:
                                description: Arbitrary map containing a configuration based on the EffectType.
                                type: object
                                properties:
                                  defaultValueLabel:
                                    type: string
                                    description: Effect type's label.
                                    example: Access to Remove
                                  element:
                                    type: string
                                    description: Element's identifier.
                                    example: 8110662963316867
                                x-go-name: Config
                            type: object
                            x-go-package: github.com/sailpoint/sp-forms/domain
                            title: conditioneffect
                          type: array
                          x-go-name: Effects
                      type: object
                      x-go-package: github.com/sailpoint/sp-forms/domain
                      title: formcondition
                    type: array
                    x-go-name: FormConditions
                  created:
                    description: Created is the date the form definition was created
                    example: '2023-07-12T20:14:57.74486Z'
                    format: date-time
                    type: string
                    x-go-name: Created
                  modified:
                    description: Modified is the last date the form definition was modified
                    example: '2023-07-12T20:14:57.74486Z'
                    format: date-time
                    type: string
                    x-go-name: Modified
                type: object
                x-go-package: github.com/sailpoint/sp-forms/domain
                title: formdefinitionresponse
        '400':
          description: An error with the request occurred
          content:
            application/json:
              schema:
                type: object
                properties:
                  detailCode:
                    type: string
                    x-go-name: DetailCode
                  messages:
                    type: array
                    items:
                      title: ErrorMessage is the standard API error response message type.
                      type: object
                      properties:
                        locale:
                          description: Locale is the current Locale
                          example: en-US
                          type: string
                          x-go-name: Locale
                        localeOrigin:
                          description: LocaleOrigin holds possible values of how the locale was selected
                          example: DEFAULT
                          type: string
                          x-go-name: LocaleOrigin
                        text:
                          description: Text is the actual text of the error message
                          example: This is an error
                          type: string
                          x-go-name: Text
                      x-go-package: github.com/sailpoint/atlas-go/atlas/web
                    x-go-name: Messages
                  statusCode:
                    type: integer
                    format: int64
                    x-go-name: StatusCode
                  trackingId:
                    type: string
                    x-go-name: TrackingID
        '401':
          description: An error with the authorization occurred. The API gateway returns only `error` when the token is missing or not valid.
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    type: string
                    description: A message describing the error. Returned by the API gateway.
                    example: 'JWT validation failed: JWT is expired'
                  detailCode:
                    type: string
                    x-go-name: DetailCode
                  messages:
                    type: array
                    items:
                      title: ErrorMessage is the standard API error response message type.
                      type: object
                      properties:
                        locale:
                          description: Locale is the current Locale
                          example: en-US
                          type: string
                          x-go-name: Locale
                        localeOrigin:
                          description: LocaleOrigin holds possible values of how the locale was selected
                          example: DEFAULT
                          type: string
                          x-go-name: LocaleOrigin
                        text:
                          description: Text is the actual text of the error message
                          example: This is an error
                          type: string
                          x-go-name: Text
                      x-go-package: github.com/sailpoint/atlas-go/atlas/web
                    x-go-name: Messages
                  statusCode:
                    type: integer
                    format: int64
                    x-go-name: StatusCode
                  trackingId:
                    type: string
                    x-go-name: TrackingID
        '403':
          description: An error with the user permissions occurred
          content:
            application/json:
              schema:
                type: object
                properties:
                  detailCode:
                    type: string
                    x-go-name: DetailCode
                  messages:
                    type: array
                    items:
                      title: ErrorMessage is the standard API error response message type.
                      type: object
                      properties:
                        locale:
                          description: Locale is the current Locale
                          example: en-US
                          type: string
                          x-go-name: Locale
                        localeOrigin:
                          description: LocaleOrigin holds possible values of how the locale was selected
                          example: DEFAULT
                          type: string
                          x-go-name: LocaleOrigin
                        text:
                          description: Text is the actual text of the error message
                          example: This is an error
                          type: string
                          x-go-name: Text
                      x-go-package: github.com/sailpoint/atlas-go/atlas/web
                    x-go-name: Messages
                  statusCode:
                    type: integer
                    format: int64
                    x-go-name: StatusCode
                  trackingId:
                    type: string
                    x-go-name: TrackingID
        '429':
          description: Too many requests
          content:
            application/json:
              schema:
                title: Error is the standard API error response type.
                type: object
                properties:
                  detailCode:
                    description: DetailCode is the text of the status code returned
                    example: Internal Server Error
                    type: string
                    x-go-name: DetailCode
                  messages:
                    type: array
                    items:
                      title: ErrorMessage is the standard API error response message type.
                      type: object
                      properties:
                        locale:
                          description: Locale is the current Locale
                          example: en-US
                          type: string
                          x-go-name: Locale
                        localeOrigin:
                          description: LocaleOrigin holds possible values of how the locale was selected
                          example: DEFAULT
                          type: string
                          x-go-name: LocaleOrigin
                        text:
                          description: Text is the actual text of the error message
                          example: This is an error
                          type: string
                          x-go-name: Text
                      x-go-package: github.com/sailpoint/atlas-go/atlas/web
                    x-go-name: Messages
                  trackingId:
                    description: TrackingID is the request tracking unique identifier
                    example: 9cd03ef80e6a425eb6b11bdbb057cdb4
                    type: string
                    x-go-name: TrackingID
                x-go-package: github.com/sailpoint/atlas-go/atlas/web
        '500':
          description: An internal server error occurred
          content:
            application/json:
              schema:
                type: object
                properties:
                  detailCode:
                    type: string
                    x-go-name: DetailCode
                  messages:
                    type: array
                    items:
                      title: ErrorMessage is the standard API error response message type.
                      type: object
                      properties:
                        locale:
                          description: Locale is the current Locale
                          example: en-US
                          type: string
                          x-go-name: Locale
                        localeOrigin:
                          description: LocaleOrigin holds possible values of how the locale was selected
                          example: DEFAULT
                          type: string
                          x-go-name: LocaleOrigin
                        text:
                          description: Text is the actual text of the error message
                          example: This is an error
                          type: string
                          x-go-name: Text
                      x-go-package: github.com/sailpoint/atlas-go/atlas/web
                    x-go-name: Messages
                  statusCode:
                    type: integer
                    format: int64
                    x-go-name: StatusCode
                  trackingId:
                    type: string
                    x-go-name: TrackingID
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
