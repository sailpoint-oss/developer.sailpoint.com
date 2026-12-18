# AuthUserCapabilityDetailsInner

# AuthUserCapabilityDetailsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | ID of the capability. | [optional] 
**LegacyId** | Pointer to **string** | Legacy ID of the capability. Same as `id` when the capability has no legacy ID. | [optional] 
**Name** | Pointer to **string** | Display name of the capability, translated when a translation exists. | [optional] 
**Description** | Pointer to **NullableString** | Description of the capability. | [optional] 

## Methods

### NewAuthUserCapabilityDetailsInner

`func NewAuthUserCapabilityDetailsInner() *AuthUserCapabilityDetailsInner`

NewAuthUserCapabilityDetailsInner instantiates a new AuthUserCapabilityDetailsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAuthUserCapabilityDetailsInnerWithDefaults

`func NewAuthUserCapabilityDetailsInnerWithDefaults() *AuthUserCapabilityDetailsInner`

NewAuthUserCapabilityDetailsInnerWithDefaults instantiates a new AuthUserCapabilityDetailsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *AuthUserCapabilityDetailsInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *AuthUserCapabilityDetailsInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *AuthUserCapabilityDetailsInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *AuthUserCapabilityDetailsInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetLegacyId

`func (o *AuthUserCapabilityDetailsInner) GetLegacyId() string`

GetLegacyId returns the LegacyId field if non-nil, zero value otherwise.

### GetLegacyIdOk

`func (o *AuthUserCapabilityDetailsInner) GetLegacyIdOk() (*string, bool)`

GetLegacyIdOk returns a tuple with the LegacyId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLegacyId

`func (o *AuthUserCapabilityDetailsInner) SetLegacyId(v string)`

SetLegacyId sets LegacyId field to given value.

### HasLegacyId

`func (o *AuthUserCapabilityDetailsInner) HasLegacyId() bool`

HasLegacyId returns a boolean if a field has been set.

### GetName

`func (o *AuthUserCapabilityDetailsInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *AuthUserCapabilityDetailsInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *AuthUserCapabilityDetailsInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *AuthUserCapabilityDetailsInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDescription

`func (o *AuthUserCapabilityDetailsInner) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *AuthUserCapabilityDetailsInner) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *AuthUserCapabilityDetailsInner) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *AuthUserCapabilityDetailsInner) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### SetDescriptionNil

`func (o *AuthUserCapabilityDetailsInner) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *AuthUserCapabilityDetailsInner) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil

