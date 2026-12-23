# ProvisioningConfigPlanInitializerScript

# ProvisioningConfigPlanInitializerScript

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Source** | Pointer to **NullableString** | This is a Rule that allows provisioning instruction changes. | [optional] 

## Methods

### NewProvisioningConfigPlanInitializerScript

`func NewProvisioningConfigPlanInitializerScript() *ProvisioningConfigPlanInitializerScript`

NewProvisioningConfigPlanInitializerScript instantiates a new ProvisioningConfigPlanInitializerScript object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewProvisioningConfigPlanInitializerScriptWithDefaults

`func NewProvisioningConfigPlanInitializerScriptWithDefaults() *ProvisioningConfigPlanInitializerScript`

NewProvisioningConfigPlanInitializerScriptWithDefaults instantiates a new ProvisioningConfigPlanInitializerScript object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetSource

`func (o *ProvisioningConfigPlanInitializerScript) GetSource() string`

GetSource returns the Source field if non-nil, zero value otherwise.

### GetSourceOk

`func (o *ProvisioningConfigPlanInitializerScript) GetSourceOk() (*string, bool)`

GetSourceOk returns a tuple with the Source field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSource

`func (o *ProvisioningConfigPlanInitializerScript) SetSource(v string)`

SetSource sets Source field to given value.

### HasSource

`func (o *ProvisioningConfigPlanInitializerScript) HasSource() bool`

HasSource returns a boolean if a field has been set.

### SetSourceNil

`func (o *ProvisioningConfigPlanInitializerScript) SetSourceNil(b bool)`

 SetSourceNil sets the value for Source to be an explicit nil

### UnsetSource
`func (o *ProvisioningConfigPlanInitializerScript) UnsetSource()`

UnsetSource ensures that no value is present for Source, not even an explicit nil

