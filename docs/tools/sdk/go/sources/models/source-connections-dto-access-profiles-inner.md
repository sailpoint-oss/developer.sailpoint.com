# SourceConnectionsDtoAccessProfilesInner

# SourceConnectionsDtoAccessProfilesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | Access profile ID. | [optional] 
**Name** | Pointer to **string** | Access profile name. | [optional] 
**Description** | Pointer to **NullableString** | Access profile description. | [optional] 
**Enabled** | Pointer to **bool** | True if the access profile is enabled. | [optional] [default to false]
**Requestable** | Pointer to **bool** | True if the access profile can be requested. | [optional] [default to false]
**Owner** | Pointer to **map[string]interface\{\}** | Reference to the owner identity of the access profile. | [optional] 
**Source** | Pointer to **map[string]interface\{\}** | Reference to the source of the access profile. | [optional] 
**Created** | Pointer to **SailPointTime** | Date-time when the access profile was created. | [optional] 
**Modified** | Pointer to **NullableTime** | Date-time when the access profile was last modified. | [optional] 

## Methods

### NewSourceConnectionsDtoAccessProfilesInner

`func NewSourceConnectionsDtoAccessProfilesInner() *SourceConnectionsDtoAccessProfilesInner`

NewSourceConnectionsDtoAccessProfilesInner instantiates a new SourceConnectionsDtoAccessProfilesInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceConnectionsDtoAccessProfilesInnerWithDefaults

`func NewSourceConnectionsDtoAccessProfilesInnerWithDefaults() *SourceConnectionsDtoAccessProfilesInner`

NewSourceConnectionsDtoAccessProfilesInnerWithDefaults instantiates a new SourceConnectionsDtoAccessProfilesInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *SourceConnectionsDtoAccessProfilesInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *SourceConnectionsDtoAccessProfilesInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *SourceConnectionsDtoAccessProfilesInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *SourceConnectionsDtoAccessProfilesInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *SourceConnectionsDtoAccessProfilesInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *SourceConnectionsDtoAccessProfilesInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDescription

`func (o *SourceConnectionsDtoAccessProfilesInner) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *SourceConnectionsDtoAccessProfilesInner) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *SourceConnectionsDtoAccessProfilesInner) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### SetDescriptionNil

`func (o *SourceConnectionsDtoAccessProfilesInner) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *SourceConnectionsDtoAccessProfilesInner) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil
### GetEnabled

`func (o *SourceConnectionsDtoAccessProfilesInner) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *SourceConnectionsDtoAccessProfilesInner) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *SourceConnectionsDtoAccessProfilesInner) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.

### GetRequestable

`func (o *SourceConnectionsDtoAccessProfilesInner) GetRequestable() bool`

GetRequestable returns the Requestable field if non-nil, zero value otherwise.

### GetRequestableOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetRequestableOk() (*bool, bool)`

GetRequestableOk returns a tuple with the Requestable field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestable

`func (o *SourceConnectionsDtoAccessProfilesInner) SetRequestable(v bool)`

SetRequestable sets Requestable field to given value.

### HasRequestable

`func (o *SourceConnectionsDtoAccessProfilesInner) HasRequestable() bool`

HasRequestable returns a boolean if a field has been set.

### GetOwner

`func (o *SourceConnectionsDtoAccessProfilesInner) GetOwner() map[string]interface{}`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetOwnerOk() (*map[string]interface{}, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *SourceConnectionsDtoAccessProfilesInner) SetOwner(v map[string]interface{})`

SetOwner sets Owner field to given value.

### HasOwner

`func (o *SourceConnectionsDtoAccessProfilesInner) HasOwner() bool`

HasOwner returns a boolean if a field has been set.

### SetOwnerNil

`func (o *SourceConnectionsDtoAccessProfilesInner) SetOwnerNil(b bool)`

 SetOwnerNil sets the value for Owner to be an explicit nil

### UnsetOwner
`func (o *SourceConnectionsDtoAccessProfilesInner) UnsetOwner()`

UnsetOwner ensures that no value is present for Owner, not even an explicit nil
### GetSource

`func (o *SourceConnectionsDtoAccessProfilesInner) GetSource() map[string]interface{}`

GetSource returns the Source field if non-nil, zero value otherwise.

### GetSourceOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetSourceOk() (*map[string]interface{}, bool)`

GetSourceOk returns a tuple with the Source field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSource

`func (o *SourceConnectionsDtoAccessProfilesInner) SetSource(v map[string]interface{})`

SetSource sets Source field to given value.

### HasSource

`func (o *SourceConnectionsDtoAccessProfilesInner) HasSource() bool`

HasSource returns a boolean if a field has been set.

### SetSourceNil

`func (o *SourceConnectionsDtoAccessProfilesInner) SetSourceNil(b bool)`

 SetSourceNil sets the value for Source to be an explicit nil

### UnsetSource
`func (o *SourceConnectionsDtoAccessProfilesInner) UnsetSource()`

UnsetSource ensures that no value is present for Source, not even an explicit nil
### GetCreated

`func (o *SourceConnectionsDtoAccessProfilesInner) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *SourceConnectionsDtoAccessProfilesInner) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *SourceConnectionsDtoAccessProfilesInner) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### GetModified

`func (o *SourceConnectionsDtoAccessProfilesInner) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *SourceConnectionsDtoAccessProfilesInner) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *SourceConnectionsDtoAccessProfilesInner) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *SourceConnectionsDtoAccessProfilesInner) HasModified() bool`

HasModified returns a boolean if a field has been set.

### SetModifiedNil

`func (o *SourceConnectionsDtoAccessProfilesInner) SetModifiedNil(b bool)`

 SetModifiedNil sets the value for Modified to be an explicit nil

### UnsetModified
`func (o *SourceConnectionsDtoAccessProfilesInner) UnsetModified()`

UnsetModified ensures that no value is present for Modified, not even an explicit nil

