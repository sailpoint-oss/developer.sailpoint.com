# AccessRequestPostApprovalRequestedItemsStatusInnerForm

# AccessRequestPostApprovalRequestedItemsStatusInnerForm

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**FormDefinitionId** | Pointer to **NullableString** | ID of the form definition that was completed for this item. | [optional] 
**FormInstanceId** | Pointer to **NullableString** | ID of the completed form instance. | [optional] 
**FormData** | Pointer to **map[string]interface\{\}** | Key-value pairs (form field technical name to value) from the completed form instance. | [optional] 
**FormElements** | Pointer to **[]map[string]interface\{\}** | Optional form element definitions when present. Shape follows the form instance payload. | [optional] 
**FormConditions** | Pointer to **[]map[string]interface\{\}** | Optional conditional display rules when present. Shape follows the form instance payload; do not depend on a fixed condition schema in this API. | [optional] 
**FormInstanceInputs** | Pointer to **map[string]interface\{\}** | Optional inputs passed into the form instance when present. Copied from the form instance payload as-is. | [optional] 

## Methods

### NewAccessRequestPostApprovalRequestedItemsStatusInnerForm

`func NewAccessRequestPostApprovalRequestedItemsStatusInnerForm() *AccessRequestPostApprovalRequestedItemsStatusInnerForm`

NewAccessRequestPostApprovalRequestedItemsStatusInnerForm instantiates a new AccessRequestPostApprovalRequestedItemsStatusInnerForm object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAccessRequestPostApprovalRequestedItemsStatusInnerFormWithDefaults

`func NewAccessRequestPostApprovalRequestedItemsStatusInnerFormWithDefaults() *AccessRequestPostApprovalRequestedItemsStatusInnerForm`

NewAccessRequestPostApprovalRequestedItemsStatusInnerFormWithDefaults instantiates a new AccessRequestPostApprovalRequestedItemsStatusInnerForm object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetFormDefinitionId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormDefinitionId() string`

GetFormDefinitionId returns the FormDefinitionId field if non-nil, zero value otherwise.

### GetFormDefinitionIdOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormDefinitionIdOk() (*string, bool)`

GetFormDefinitionIdOk returns a tuple with the FormDefinitionId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormDefinitionId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormDefinitionId(v string)`

SetFormDefinitionId sets FormDefinitionId field to given value.

### HasFormDefinitionId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormDefinitionId() bool`

HasFormDefinitionId returns a boolean if a field has been set.

### SetFormDefinitionIdNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormDefinitionIdNil(b bool)`

 SetFormDefinitionIdNil sets the value for FormDefinitionId to be an explicit nil

### UnsetFormDefinitionId
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormDefinitionId()`

UnsetFormDefinitionId ensures that no value is present for FormDefinitionId, not even an explicit nil
### GetFormInstanceId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormInstanceId() string`

GetFormInstanceId returns the FormInstanceId field if non-nil, zero value otherwise.

### GetFormInstanceIdOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormInstanceIdOk() (*string, bool)`

GetFormInstanceIdOk returns a tuple with the FormInstanceId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormInstanceId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormInstanceId(v string)`

SetFormInstanceId sets FormInstanceId field to given value.

### HasFormInstanceId

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormInstanceId() bool`

HasFormInstanceId returns a boolean if a field has been set.

### SetFormInstanceIdNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormInstanceIdNil(b bool)`

 SetFormInstanceIdNil sets the value for FormInstanceId to be an explicit nil

### UnsetFormInstanceId
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormInstanceId()`

UnsetFormInstanceId ensures that no value is present for FormInstanceId, not even an explicit nil
### GetFormData

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormData() map[string]interface{}`

GetFormData returns the FormData field if non-nil, zero value otherwise.

### GetFormDataOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormDataOk() (*map[string]interface{}, bool)`

GetFormDataOk returns a tuple with the FormData field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormData

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormData(v map[string]interface{})`

SetFormData sets FormData field to given value.

### HasFormData

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormData() bool`

HasFormData returns a boolean if a field has been set.

### SetFormDataNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormDataNil(b bool)`

 SetFormDataNil sets the value for FormData to be an explicit nil

### UnsetFormData
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormData()`

UnsetFormData ensures that no value is present for FormData, not even an explicit nil
### GetFormElements

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormElements() []map[string]interface{}`

GetFormElements returns the FormElements field if non-nil, zero value otherwise.

### GetFormElementsOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormElementsOk() (*[]map[string]interface{}, bool)`

GetFormElementsOk returns a tuple with the FormElements field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormElements

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormElements(v []map[string]interface{})`

SetFormElements sets FormElements field to given value.

### HasFormElements

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormElements() bool`

HasFormElements returns a boolean if a field has been set.

### SetFormElementsNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormElementsNil(b bool)`

 SetFormElementsNil sets the value for FormElements to be an explicit nil

### UnsetFormElements
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormElements()`

UnsetFormElements ensures that no value is present for FormElements, not even an explicit nil
### GetFormConditions

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormConditions() []map[string]interface{}`

GetFormConditions returns the FormConditions field if non-nil, zero value otherwise.

### GetFormConditionsOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormConditionsOk() (*[]map[string]interface{}, bool)`

GetFormConditionsOk returns a tuple with the FormConditions field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormConditions

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormConditions(v []map[string]interface{})`

SetFormConditions sets FormConditions field to given value.

### HasFormConditions

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormConditions() bool`

HasFormConditions returns a boolean if a field has been set.

### SetFormConditionsNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormConditionsNil(b bool)`

 SetFormConditionsNil sets the value for FormConditions to be an explicit nil

### UnsetFormConditions
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormConditions()`

UnsetFormConditions ensures that no value is present for FormConditions, not even an explicit nil
### GetFormInstanceInputs

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormInstanceInputs() map[string]interface{}`

GetFormInstanceInputs returns the FormInstanceInputs field if non-nil, zero value otherwise.

### GetFormInstanceInputsOk

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) GetFormInstanceInputsOk() (*map[string]interface{}, bool)`

GetFormInstanceInputsOk returns a tuple with the FormInstanceInputs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormInstanceInputs

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormInstanceInputs(v map[string]interface{})`

SetFormInstanceInputs sets FormInstanceInputs field to given value.

### HasFormInstanceInputs

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) HasFormInstanceInputs() bool`

HasFormInstanceInputs returns a boolean if a field has been set.

### SetFormInstanceInputsNil

`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) SetFormInstanceInputsNil(b bool)`

 SetFormInstanceInputsNil sets the value for FormInstanceInputs to be an explicit nil

### UnsetFormInstanceInputs
`func (o *AccessRequestPostApprovalRequestedItemsStatusInnerForm) UnsetFormInstanceInputs()`

UnsetFormInstanceInputs ensures that no value is present for FormInstanceInputs, not even an explicit nil

