# WorkflowLibraryFormFields

# WorkflowLibraryFormFields

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Description** | Pointer to **string** | Description of the form field | [optional] 
**HelpText** | Pointer to **string** | Describes the form field in the UI | [optional] 
**Label** | Pointer to **string** | A human readable name for this form field in the UI | [optional] 
**Name** | Pointer to **string** | The name of the input attribute | [optional] 
**Required** | Pointer to **bool** | Denotes if this field is a required attribute | [optional] [default to false]
**Type** | Pointer to **NullableString** | The type of the form field. The list of types is defined by the workflow library data and grows over time. Known values include `text`, `textarea`, `boolean`, `email`, `url`, `number`, `json`, `checkbox`, `jsonpath`, `select`, `multiType`, `duration`, `toggle`, `formPicker`, `identityPicker`, `governanceGroupPicker`, `string`, `object`, `array`, `secret`, `keyValuePairs`, `sensitiveKeyValuePairs`, `emailPicker`, `advancedToggle`, `variableCreator`, `variableUpdater`, `htmlEditor`, `conditionBuilder`, `resultSelector`, `date`, `pagInstancePicker` and `pagCommandPicker`. | [optional] 
**Placeholder** | Pointer to **string** | Placeholder text that the UI shows in the empty form field. | [optional] 
**Default** | Pointer to **interface\{\}** | Default value of the form field. Its type depends on the form field type. | [optional] 
**ValueOnly** | Pointer to **bool** | Whether the field only accepts a literal value (and not a JSONPath expression). | [optional] [default to false]
**CheckboxLabel** | Pointer to **string** | Label that the UI shows next to a `checkbox` form field. | [optional] 
**Options** | Pointer to **[]map[string]interface\{\}** | The choices of a `select` or `multiType` form field. Each choice has a `label` and a `value` (or a `name` and `subfields` for `multiType`). | [optional] 
**Config** | Pointer to **map[string]interface\{\}** | Extra UI configuration of the form field, such as the subfields of an `advancedToggle` field. | [optional] 
**DynamicConfig** | Pointer to **map[string]interface\{\}** | Configuration that the UI uses to load the choices of the form field from an API, such as the service, method and path of the request. | [optional] 

## Methods

### NewWorkflowLibraryFormFields

`func NewWorkflowLibraryFormFields() *WorkflowLibraryFormFields`

NewWorkflowLibraryFormFields instantiates a new WorkflowLibraryFormFields object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWorkflowLibraryFormFieldsWithDefaults

`func NewWorkflowLibraryFormFieldsWithDefaults() *WorkflowLibraryFormFields`

NewWorkflowLibraryFormFieldsWithDefaults instantiates a new WorkflowLibraryFormFields object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDescription

`func (o *WorkflowLibraryFormFields) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *WorkflowLibraryFormFields) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *WorkflowLibraryFormFields) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *WorkflowLibraryFormFields) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### GetHelpText

`func (o *WorkflowLibraryFormFields) GetHelpText() string`

GetHelpText returns the HelpText field if non-nil, zero value otherwise.

### GetHelpTextOk

`func (o *WorkflowLibraryFormFields) GetHelpTextOk() (*string, bool)`

GetHelpTextOk returns a tuple with the HelpText field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHelpText

`func (o *WorkflowLibraryFormFields) SetHelpText(v string)`

SetHelpText sets HelpText field to given value.

### HasHelpText

`func (o *WorkflowLibraryFormFields) HasHelpText() bool`

HasHelpText returns a boolean if a field has been set.

### GetLabel

`func (o *WorkflowLibraryFormFields) GetLabel() string`

GetLabel returns the Label field if non-nil, zero value otherwise.

### GetLabelOk

`func (o *WorkflowLibraryFormFields) GetLabelOk() (*string, bool)`

GetLabelOk returns a tuple with the Label field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLabel

`func (o *WorkflowLibraryFormFields) SetLabel(v string)`

SetLabel sets Label field to given value.

### HasLabel

`func (o *WorkflowLibraryFormFields) HasLabel() bool`

HasLabel returns a boolean if a field has been set.

### GetName

`func (o *WorkflowLibraryFormFields) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *WorkflowLibraryFormFields) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *WorkflowLibraryFormFields) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *WorkflowLibraryFormFields) HasName() bool`

HasName returns a boolean if a field has been set.

### GetRequired

`func (o *WorkflowLibraryFormFields) GetRequired() bool`

GetRequired returns the Required field if non-nil, zero value otherwise.

### GetRequiredOk

`func (o *WorkflowLibraryFormFields) GetRequiredOk() (*bool, bool)`

GetRequiredOk returns a tuple with the Required field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequired

`func (o *WorkflowLibraryFormFields) SetRequired(v bool)`

SetRequired sets Required field to given value.

### HasRequired

`func (o *WorkflowLibraryFormFields) HasRequired() bool`

HasRequired returns a boolean if a field has been set.

### GetType

`func (o *WorkflowLibraryFormFields) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *WorkflowLibraryFormFields) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *WorkflowLibraryFormFields) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *WorkflowLibraryFormFields) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *WorkflowLibraryFormFields) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *WorkflowLibraryFormFields) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetPlaceholder

`func (o *WorkflowLibraryFormFields) GetPlaceholder() string`

GetPlaceholder returns the Placeholder field if non-nil, zero value otherwise.

### GetPlaceholderOk

`func (o *WorkflowLibraryFormFields) GetPlaceholderOk() (*string, bool)`

GetPlaceholderOk returns a tuple with the Placeholder field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPlaceholder

`func (o *WorkflowLibraryFormFields) SetPlaceholder(v string)`

SetPlaceholder sets Placeholder field to given value.

### HasPlaceholder

`func (o *WorkflowLibraryFormFields) HasPlaceholder() bool`

HasPlaceholder returns a boolean if a field has been set.

### GetDefault

`func (o *WorkflowLibraryFormFields) GetDefault() interface{}`

GetDefault returns the Default field if non-nil, zero value otherwise.

### GetDefaultOk

`func (o *WorkflowLibraryFormFields) GetDefaultOk() (*interface{}, bool)`

GetDefaultOk returns a tuple with the Default field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDefault

`func (o *WorkflowLibraryFormFields) SetDefault(v interface{})`

SetDefault sets Default field to given value.

### HasDefault

`func (o *WorkflowLibraryFormFields) HasDefault() bool`

HasDefault returns a boolean if a field has been set.

### SetDefaultNil

`func (o *WorkflowLibraryFormFields) SetDefaultNil(b bool)`

 SetDefaultNil sets the value for Default to be an explicit nil

### UnsetDefault
`func (o *WorkflowLibraryFormFields) UnsetDefault()`

UnsetDefault ensures that no value is present for Default, not even an explicit nil
### GetValueOnly

`func (o *WorkflowLibraryFormFields) GetValueOnly() bool`

GetValueOnly returns the ValueOnly field if non-nil, zero value otherwise.

### GetValueOnlyOk

`func (o *WorkflowLibraryFormFields) GetValueOnlyOk() (*bool, bool)`

GetValueOnlyOk returns a tuple with the ValueOnly field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValueOnly

`func (o *WorkflowLibraryFormFields) SetValueOnly(v bool)`

SetValueOnly sets ValueOnly field to given value.

### HasValueOnly

`func (o *WorkflowLibraryFormFields) HasValueOnly() bool`

HasValueOnly returns a boolean if a field has been set.

### GetCheckboxLabel

`func (o *WorkflowLibraryFormFields) GetCheckboxLabel() string`

GetCheckboxLabel returns the CheckboxLabel field if non-nil, zero value otherwise.

### GetCheckboxLabelOk

`func (o *WorkflowLibraryFormFields) GetCheckboxLabelOk() (*string, bool)`

GetCheckboxLabelOk returns a tuple with the CheckboxLabel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCheckboxLabel

`func (o *WorkflowLibraryFormFields) SetCheckboxLabel(v string)`

SetCheckboxLabel sets CheckboxLabel field to given value.

### HasCheckboxLabel

`func (o *WorkflowLibraryFormFields) HasCheckboxLabel() bool`

HasCheckboxLabel returns a boolean if a field has been set.

### GetOptions

`func (o *WorkflowLibraryFormFields) GetOptions() []map[string]interface{}`

GetOptions returns the Options field if non-nil, zero value otherwise.

### GetOptionsOk

`func (o *WorkflowLibraryFormFields) GetOptionsOk() (*[]map[string]interface{}, bool)`

GetOptionsOk returns a tuple with the Options field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOptions

`func (o *WorkflowLibraryFormFields) SetOptions(v []map[string]interface{})`

SetOptions sets Options field to given value.

### HasOptions

`func (o *WorkflowLibraryFormFields) HasOptions() bool`

HasOptions returns a boolean if a field has been set.

### GetConfig

`func (o *WorkflowLibraryFormFields) GetConfig() map[string]interface{}`

GetConfig returns the Config field if non-nil, zero value otherwise.

### GetConfigOk

`func (o *WorkflowLibraryFormFields) GetConfigOk() (*map[string]interface{}, bool)`

GetConfigOk returns a tuple with the Config field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfig

`func (o *WorkflowLibraryFormFields) SetConfig(v map[string]interface{})`

SetConfig sets Config field to given value.

### HasConfig

`func (o *WorkflowLibraryFormFields) HasConfig() bool`

HasConfig returns a boolean if a field has been set.

### GetDynamicConfig

`func (o *WorkflowLibraryFormFields) GetDynamicConfig() map[string]interface{}`

GetDynamicConfig returns the DynamicConfig field if non-nil, zero value otherwise.

### GetDynamicConfigOk

`func (o *WorkflowLibraryFormFields) GetDynamicConfigOk() (*map[string]interface{}, bool)`

GetDynamicConfigOk returns a tuple with the DynamicConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDynamicConfig

`func (o *WorkflowLibraryFormFields) SetDynamicConfig(v map[string]interface{})`

SetDynamicConfig sets DynamicConfig field to given value.

### HasDynamicConfig

`func (o *WorkflowLibraryFormFields) HasDynamicConfig() bool`

HasDynamicConfig returns a boolean if a field has been set.


