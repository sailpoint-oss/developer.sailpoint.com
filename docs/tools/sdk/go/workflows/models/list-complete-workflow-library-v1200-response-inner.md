# ListCompleteWorkflowLibraryV1200ResponseInner

# ListCompleteWorkflowLibraryV1200ResponseInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | Operator ID. | [optional] 
**Name** | Pointer to **string** | Operator friendly name | [optional] 
**Type** | Pointer to **string** | Operator type | [optional] 
**Description** | Pointer to **string** | Description of the operator | [optional] 
**FormFields** | Pointer to [**[]WorkflowLibraryFormFields**](workflow-library-form-fields) | One or more inputs that the operator accepts | [optional] 
**ExampleOutput** | Pointer to [**WorkflowLibraryActionExampleOutput**](workflow-library-action-example-output) |  | [optional] 
**Deprecated** | Pointer to **bool** |  | [optional] 
**DeprecatedBy** | Pointer to **SailPointTime** |  | [optional] 
**VersionNumber** | Pointer to **int32** | Version number | [optional] 
**IsSimulationEnabled** | Pointer to **bool** |  | [optional] 
**IsDynamicSchema** | Pointer to **bool** | Determines whether the dynamic output schema is returned in place of the action's output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields. | [optional] 
**OutputSchema** | Pointer to **map[string]interface\{\}** | Example output schema | [optional] 
**InputExample** | Pointer to **map[string]interface\{\}** | Example trigger payload if applicable | [optional] 
**InputSchema** | Pointer to **map[string]interface\{\}** | JSON schema of the trigger payload, if the trigger defines one. | [optional] 
**OutputExample** | Pointer to **map[string]interface\{\}** | Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable. | [optional] 
**OutputTranslationRules** | Pointer to [**map[string]WorkflowLibraryTriggerOutputTranslationRulesValue**](workflow-library-trigger-output-translation-rules-value) | For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action's output that it is taken from. | [optional] 
**RequiredActions** | Pointer to [**[]WorkflowLibraryTriggerRequiredActionsInner**](workflow-library-trigger-required-actions-inner) | For `INTERNAL` triggers, the actions that the workflow must contain. | [optional] 
**FilterMode** | Pointer to **[]string** | Modes that the trigger uses, however no filterMode means the trigger is not filtered | [optional] 

## Methods

### NewListCompleteWorkflowLibraryV1200ResponseInner

`func NewListCompleteWorkflowLibraryV1200ResponseInner() *ListCompleteWorkflowLibraryV1200ResponseInner`

NewListCompleteWorkflowLibraryV1200ResponseInner instantiates a new ListCompleteWorkflowLibraryV1200ResponseInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewListCompleteWorkflowLibraryV1200ResponseInnerWithDefaults

`func NewListCompleteWorkflowLibraryV1200ResponseInnerWithDefaults() *ListCompleteWorkflowLibraryV1200ResponseInner`

NewListCompleteWorkflowLibraryV1200ResponseInnerWithDefaults instantiates a new ListCompleteWorkflowLibraryV1200ResponseInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetType

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetDescription

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### GetFormFields

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetFormFields() []WorkflowLibraryFormFields`

GetFormFields returns the FormFields field if non-nil, zero value otherwise.

### GetFormFieldsOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetFormFieldsOk() (*[]WorkflowLibraryFormFields, bool)`

GetFormFieldsOk returns a tuple with the FormFields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormFields

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetFormFields(v []WorkflowLibraryFormFields)`

SetFormFields sets FormFields field to given value.

### HasFormFields

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasFormFields() bool`

HasFormFields returns a boolean if a field has been set.

### SetFormFieldsNil

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetFormFieldsNil(b bool)`

 SetFormFieldsNil sets the value for FormFields to be an explicit nil

### UnsetFormFields
`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) UnsetFormFields()`

UnsetFormFields ensures that no value is present for FormFields, not even an explicit nil
### GetExampleOutput

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetExampleOutput() WorkflowLibraryActionExampleOutput`

GetExampleOutput returns the ExampleOutput field if non-nil, zero value otherwise.

### GetExampleOutputOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetExampleOutputOk() (*WorkflowLibraryActionExampleOutput, bool)`

GetExampleOutputOk returns a tuple with the ExampleOutput field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExampleOutput

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetExampleOutput(v WorkflowLibraryActionExampleOutput)`

SetExampleOutput sets ExampleOutput field to given value.

### HasExampleOutput

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasExampleOutput() bool`

HasExampleOutput returns a boolean if a field has been set.

### GetDeprecated

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDeprecated() bool`

GetDeprecated returns the Deprecated field if non-nil, zero value otherwise.

### GetDeprecatedOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDeprecatedOk() (*bool, bool)`

GetDeprecatedOk returns a tuple with the Deprecated field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeprecated

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetDeprecated(v bool)`

SetDeprecated sets Deprecated field to given value.

### HasDeprecated

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasDeprecated() bool`

HasDeprecated returns a boolean if a field has been set.

### GetDeprecatedBy

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDeprecatedBy() SailPointTime`

GetDeprecatedBy returns the DeprecatedBy field if non-nil, zero value otherwise.

### GetDeprecatedByOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetDeprecatedByOk() (*SailPointTime, bool)`

GetDeprecatedByOk returns a tuple with the DeprecatedBy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeprecatedBy

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetDeprecatedBy(v SailPointTime)`

SetDeprecatedBy sets DeprecatedBy field to given value.

### HasDeprecatedBy

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasDeprecatedBy() bool`

HasDeprecatedBy returns a boolean if a field has been set.

### GetVersionNumber

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetVersionNumber() int32`

GetVersionNumber returns the VersionNumber field if non-nil, zero value otherwise.

### GetVersionNumberOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetVersionNumberOk() (*int32, bool)`

GetVersionNumberOk returns a tuple with the VersionNumber field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVersionNumber

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetVersionNumber(v int32)`

SetVersionNumber sets VersionNumber field to given value.

### HasVersionNumber

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasVersionNumber() bool`

HasVersionNumber returns a boolean if a field has been set.

### GetIsSimulationEnabled

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetIsSimulationEnabled() bool`

GetIsSimulationEnabled returns the IsSimulationEnabled field if non-nil, zero value otherwise.

### GetIsSimulationEnabledOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetIsSimulationEnabledOk() (*bool, bool)`

GetIsSimulationEnabledOk returns a tuple with the IsSimulationEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsSimulationEnabled

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetIsSimulationEnabled(v bool)`

SetIsSimulationEnabled sets IsSimulationEnabled field to given value.

### HasIsSimulationEnabled

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasIsSimulationEnabled() bool`

HasIsSimulationEnabled returns a boolean if a field has been set.

### GetIsDynamicSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetIsDynamicSchema() bool`

GetIsDynamicSchema returns the IsDynamicSchema field if non-nil, zero value otherwise.

### GetIsDynamicSchemaOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetIsDynamicSchemaOk() (*bool, bool)`

GetIsDynamicSchemaOk returns a tuple with the IsDynamicSchema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsDynamicSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetIsDynamicSchema(v bool)`

SetIsDynamicSchema sets IsDynamicSchema field to given value.

### HasIsDynamicSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasIsDynamicSchema() bool`

HasIsDynamicSchema returns a boolean if a field has been set.

### GetOutputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputSchema() map[string]interface{}`

GetOutputSchema returns the OutputSchema field if non-nil, zero value otherwise.

### GetOutputSchemaOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputSchemaOk() (*map[string]interface{}, bool)`

GetOutputSchemaOk returns a tuple with the OutputSchema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOutputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetOutputSchema(v map[string]interface{})`

SetOutputSchema sets OutputSchema field to given value.

### HasOutputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasOutputSchema() bool`

HasOutputSchema returns a boolean if a field has been set.

### GetInputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetInputExample() map[string]interface{}`

GetInputExample returns the InputExample field if non-nil, zero value otherwise.

### GetInputExampleOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetInputExampleOk() (*map[string]interface{}, bool)`

GetInputExampleOk returns a tuple with the InputExample field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetInputExample(v map[string]interface{})`

SetInputExample sets InputExample field to given value.

### HasInputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasInputExample() bool`

HasInputExample returns a boolean if a field has been set.

### SetInputExampleNil

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetInputExampleNil(b bool)`

 SetInputExampleNil sets the value for InputExample to be an explicit nil

### UnsetInputExample
`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) UnsetInputExample()`

UnsetInputExample ensures that no value is present for InputExample, not even an explicit nil
### GetInputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetInputSchema() map[string]interface{}`

GetInputSchema returns the InputSchema field if non-nil, zero value otherwise.

### GetInputSchemaOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetInputSchemaOk() (*map[string]interface{}, bool)`

GetInputSchemaOk returns a tuple with the InputSchema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetInputSchema(v map[string]interface{})`

SetInputSchema sets InputSchema field to given value.

### HasInputSchema

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasInputSchema() bool`

HasInputSchema returns a boolean if a field has been set.

### GetOutputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputExample() map[string]interface{}`

GetOutputExample returns the OutputExample field if non-nil, zero value otherwise.

### GetOutputExampleOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputExampleOk() (*map[string]interface{}, bool)`

GetOutputExampleOk returns a tuple with the OutputExample field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOutputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetOutputExample(v map[string]interface{})`

SetOutputExample sets OutputExample field to given value.

### HasOutputExample

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasOutputExample() bool`

HasOutputExample returns a boolean if a field has been set.

### GetOutputTranslationRules

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputTranslationRules() map[string]WorkflowLibraryTriggerOutputTranslationRulesValue`

GetOutputTranslationRules returns the OutputTranslationRules field if non-nil, zero value otherwise.

### GetOutputTranslationRulesOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetOutputTranslationRulesOk() (*map[string]WorkflowLibraryTriggerOutputTranslationRulesValue, bool)`

GetOutputTranslationRulesOk returns a tuple with the OutputTranslationRules field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOutputTranslationRules

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetOutputTranslationRules(v map[string]WorkflowLibraryTriggerOutputTranslationRulesValue)`

SetOutputTranslationRules sets OutputTranslationRules field to given value.

### HasOutputTranslationRules

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasOutputTranslationRules() bool`

HasOutputTranslationRules returns a boolean if a field has been set.

### GetRequiredActions

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetRequiredActions() []WorkflowLibraryTriggerRequiredActionsInner`

GetRequiredActions returns the RequiredActions field if non-nil, zero value otherwise.

### GetRequiredActionsOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetRequiredActionsOk() (*[]WorkflowLibraryTriggerRequiredActionsInner, bool)`

GetRequiredActionsOk returns a tuple with the RequiredActions field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequiredActions

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetRequiredActions(v []WorkflowLibraryTriggerRequiredActionsInner)`

SetRequiredActions sets RequiredActions field to given value.

### HasRequiredActions

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasRequiredActions() bool`

HasRequiredActions returns a boolean if a field has been set.

### GetFilterMode

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetFilterMode() []string`

GetFilterMode returns the FilterMode field if non-nil, zero value otherwise.

### GetFilterModeOk

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) GetFilterModeOk() (*[]string, bool)`

GetFilterModeOk returns a tuple with the FilterMode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFilterMode

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) SetFilterMode(v []string)`

SetFilterMode sets FilterMode field to given value.

### HasFilterMode

`func (o *ListCompleteWorkflowLibraryV1200ResponseInner) HasFilterMode() bool`

HasFilterMode returns a boolean if a field has been set.


