# MachineAccountAllOfResource

# MachineAccountAllOfResource

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | The source resource identifier. | [optional] 
**Type** | Pointer to **string** | The type of the source resource. | [optional] 
**Name** | Pointer to **NullableString** | The display name of the source resource. | [optional] 
**Features** | Pointer to **[]string** | The features supported by the source resource. | [optional] 

## Methods

### NewMachineAccountAllOfResource

`func NewMachineAccountAllOfResource() *MachineAccountAllOfResource`

NewMachineAccountAllOfResource instantiates a new MachineAccountAllOfResource object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMachineAccountAllOfResourceWithDefaults

`func NewMachineAccountAllOfResourceWithDefaults() *MachineAccountAllOfResource`

NewMachineAccountAllOfResourceWithDefaults instantiates a new MachineAccountAllOfResource object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *MachineAccountAllOfResource) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *MachineAccountAllOfResource) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *MachineAccountAllOfResource) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *MachineAccountAllOfResource) HasId() bool`

HasId returns a boolean if a field has been set.

### GetType

`func (o *MachineAccountAllOfResource) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *MachineAccountAllOfResource) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *MachineAccountAllOfResource) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *MachineAccountAllOfResource) HasType() bool`

HasType returns a boolean if a field has been set.

### GetName

`func (o *MachineAccountAllOfResource) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *MachineAccountAllOfResource) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *MachineAccountAllOfResource) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *MachineAccountAllOfResource) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *MachineAccountAllOfResource) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *MachineAccountAllOfResource) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetFeatures

`func (o *MachineAccountAllOfResource) GetFeatures() []string`

GetFeatures returns the Features field if non-nil, zero value otherwise.

### GetFeaturesOk

`func (o *MachineAccountAllOfResource) GetFeaturesOk() (*[]string, bool)`

GetFeaturesOk returns a tuple with the Features field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFeatures

`func (o *MachineAccountAllOfResource) SetFeatures(v []string)`

SetFeatures sets Features field to given value.

### HasFeatures

`func (o *MachineAccountAllOfResource) HasFeatures() bool`

HasFeatures returns a boolean if a field has been set.

### SetFeaturesNil

`func (o *MachineAccountAllOfResource) SetFeaturesNil(b bool)`

 SetFeaturesNil sets the value for Features to be an explicit nil

### UnsetFeatures
`func (o *MachineAccountAllOfResource) UnsetFeatures()`

UnsetFeatures ensures that no value is present for Features, not even an explicit nil

