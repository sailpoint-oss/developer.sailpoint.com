# ViolationPrediction

# ViolationPrediction

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ViolationContexts** | Pointer to [**[]ViolationContext**](violation-context) | List of Violation Contexts | [optional] 
**PreventSetting** | Pointer to **string** | The preventive setting that applies to the predicted violations. It tells the caller how to handle the access request, for example `ALLOW` or `ALLOW_WITH_JUSTIFICATION`. The value is `NONE` when no preventive setting applies, for example when no violation is predicted. | [optional] 

## Methods

### NewViolationPrediction

`func NewViolationPrediction() *ViolationPrediction`

NewViolationPrediction instantiates a new ViolationPrediction object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewViolationPredictionWithDefaults

`func NewViolationPredictionWithDefaults() *ViolationPrediction`

NewViolationPredictionWithDefaults instantiates a new ViolationPrediction object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetViolationContexts

`func (o *ViolationPrediction) GetViolationContexts() []ViolationContext`

GetViolationContexts returns the ViolationContexts field if non-nil, zero value otherwise.

### GetViolationContextsOk

`func (o *ViolationPrediction) GetViolationContextsOk() (*[]ViolationContext, bool)`

GetViolationContextsOk returns a tuple with the ViolationContexts field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetViolationContexts

`func (o *ViolationPrediction) SetViolationContexts(v []ViolationContext)`

SetViolationContexts sets ViolationContexts field to given value.

### HasViolationContexts

`func (o *ViolationPrediction) HasViolationContexts() bool`

HasViolationContexts returns a boolean if a field has been set.

### GetPreventSetting

`func (o *ViolationPrediction) GetPreventSetting() string`

GetPreventSetting returns the PreventSetting field if non-nil, zero value otherwise.

### GetPreventSettingOk

`func (o *ViolationPrediction) GetPreventSettingOk() (*string, bool)`

GetPreventSettingOk returns a tuple with the PreventSetting field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPreventSetting

`func (o *ViolationPrediction) SetPreventSetting(v string)`

SetPreventSetting sets PreventSetting field to given value.

### HasPreventSetting

`func (o *ViolationPrediction) HasPreventSetting() bool`

HasPreventSetting returns a boolean if a field has been set.


