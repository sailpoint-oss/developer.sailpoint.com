# HumanAccountSubtypeProvisioningPolicy

# HumanAccountSubtypeProvisioningPolicy

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | Unique identifier of the provisioning policy. Set by the service; not accepted on create. | [optional] [readonly] 
**SubtypeId** | Pointer to **string** | ID of the human account subtype that owns this policy. Set by the service; not accepted on create. | [optional] [readonly] 
**Name** | Pointer to **NullableString** | Name of the provisioning policy. A blank name on create defaults to the subtype's display name. | [optional] 
**Description** | Pointer to **NullableString** | Description of the provisioning policy. | [optional] 
**UsageType** | Pointer to **string** | Usage type of the policy. This API stores only `CREATE`. | [optional] [default to "CREATE"]
**Fields** | Pointer to [**[]FieldDetailsDto**](field-details-dto) | Fields in the provisioning policy. Field order is not semantically meaningful. | [optional] [default to []]

## Methods

### NewHumanAccountSubtypeProvisioningPolicy

`func NewHumanAccountSubtypeProvisioningPolicy() *HumanAccountSubtypeProvisioningPolicy`

NewHumanAccountSubtypeProvisioningPolicy instantiates a new HumanAccountSubtypeProvisioningPolicy object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHumanAccountSubtypeProvisioningPolicyWithDefaults

`func NewHumanAccountSubtypeProvisioningPolicyWithDefaults() *HumanAccountSubtypeProvisioningPolicy`

NewHumanAccountSubtypeProvisioningPolicyWithDefaults instantiates a new HumanAccountSubtypeProvisioningPolicy object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *HumanAccountSubtypeProvisioningPolicy) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *HumanAccountSubtypeProvisioningPolicy) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *HumanAccountSubtypeProvisioningPolicy) HasId() bool`

HasId returns a boolean if a field has been set.

### GetSubtypeId

`func (o *HumanAccountSubtypeProvisioningPolicy) GetSubtypeId() string`

GetSubtypeId returns the SubtypeId field if non-nil, zero value otherwise.

### GetSubtypeIdOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetSubtypeIdOk() (*string, bool)`

GetSubtypeIdOk returns a tuple with the SubtypeId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubtypeId

`func (o *HumanAccountSubtypeProvisioningPolicy) SetSubtypeId(v string)`

SetSubtypeId sets SubtypeId field to given value.

### HasSubtypeId

`func (o *HumanAccountSubtypeProvisioningPolicy) HasSubtypeId() bool`

HasSubtypeId returns a boolean if a field has been set.

### GetName

`func (o *HumanAccountSubtypeProvisioningPolicy) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *HumanAccountSubtypeProvisioningPolicy) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *HumanAccountSubtypeProvisioningPolicy) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *HumanAccountSubtypeProvisioningPolicy) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *HumanAccountSubtypeProvisioningPolicy) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetDescription

`func (o *HumanAccountSubtypeProvisioningPolicy) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *HumanAccountSubtypeProvisioningPolicy) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *HumanAccountSubtypeProvisioningPolicy) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### SetDescriptionNil

`func (o *HumanAccountSubtypeProvisioningPolicy) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *HumanAccountSubtypeProvisioningPolicy) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil
### GetUsageType

`func (o *HumanAccountSubtypeProvisioningPolicy) GetUsageType() string`

GetUsageType returns the UsageType field if non-nil, zero value otherwise.

### GetUsageTypeOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetUsageTypeOk() (*string, bool)`

GetUsageTypeOk returns a tuple with the UsageType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUsageType

`func (o *HumanAccountSubtypeProvisioningPolicy) SetUsageType(v string)`

SetUsageType sets UsageType field to given value.

### HasUsageType

`func (o *HumanAccountSubtypeProvisioningPolicy) HasUsageType() bool`

HasUsageType returns a boolean if a field has been set.

### GetFields

`func (o *HumanAccountSubtypeProvisioningPolicy) GetFields() []FieldDetailsDto`

GetFields returns the Fields field if non-nil, zero value otherwise.

### GetFieldsOk

`func (o *HumanAccountSubtypeProvisioningPolicy) GetFieldsOk() (*[]FieldDetailsDto, bool)`

GetFieldsOk returns a tuple with the Fields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFields

`func (o *HumanAccountSubtypeProvisioningPolicy) SetFields(v []FieldDetailsDto)`

SetFields sets Fields field to given value.

### HasFields

`func (o *HumanAccountSubtypeProvisioningPolicy) HasFields() bool`

HasFields returns a boolean if a field has been set.


