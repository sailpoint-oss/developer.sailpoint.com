# Parameterstoragetypespecification

# Parameterstoragetypespecification

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | The ID of the parameter type. | 
**Label** | **string** | The display name of the parameter type, in the language of the request. | 
**PrimaryField** | **string** | The name of the public field that identifies a parameter of this type. | 
**Fields** | [**[]Parameterstoragefieldspecification**](parameterstoragefieldspecification) | The fields that a parameter of this type stores. | 
**NeedsLicense** | Pointer to **string** | The license that the tenant needs to use this parameter type. Not present when no license is needed. | [optional] 
**NeedsFeatureFlag** | Pointer to **string** | The feature flag that must be on to use this parameter type. Not present when no feature flag is needed. | [optional] 
**ManagedByConsumer** | Pointer to **string** | The consumer that manages parameters of this type. Not present when users manage the parameters. | [optional] 

## Methods

### NewParameterstoragetypespecification

`func NewParameterstoragetypespecification(id string, label string, primaryField string, fields []Parameterstoragefieldspecification, ) *Parameterstoragetypespecification`

NewParameterstoragetypespecification instantiates a new Parameterstoragetypespecification object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewParameterstoragetypespecificationWithDefaults

`func NewParameterstoragetypespecificationWithDefaults() *Parameterstoragetypespecification`

NewParameterstoragetypespecificationWithDefaults instantiates a new Parameterstoragetypespecification object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *Parameterstoragetypespecification) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *Parameterstoragetypespecification) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *Parameterstoragetypespecification) SetId(v string)`

SetId sets Id field to given value.


### GetLabel

`func (o *Parameterstoragetypespecification) GetLabel() string`

GetLabel returns the Label field if non-nil, zero value otherwise.

### GetLabelOk

`func (o *Parameterstoragetypespecification) GetLabelOk() (*string, bool)`

GetLabelOk returns a tuple with the Label field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLabel

`func (o *Parameterstoragetypespecification) SetLabel(v string)`

SetLabel sets Label field to given value.


### GetPrimaryField

`func (o *Parameterstoragetypespecification) GetPrimaryField() string`

GetPrimaryField returns the PrimaryField field if non-nil, zero value otherwise.

### GetPrimaryFieldOk

`func (o *Parameterstoragetypespecification) GetPrimaryFieldOk() (*string, bool)`

GetPrimaryFieldOk returns a tuple with the PrimaryField field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrimaryField

`func (o *Parameterstoragetypespecification) SetPrimaryField(v string)`

SetPrimaryField sets PrimaryField field to given value.


### GetFields

`func (o *Parameterstoragetypespecification) GetFields() []Parameterstoragefieldspecification`

GetFields returns the Fields field if non-nil, zero value otherwise.

### GetFieldsOk

`func (o *Parameterstoragetypespecification) GetFieldsOk() (*[]Parameterstoragefieldspecification, bool)`

GetFieldsOk returns a tuple with the Fields field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFields

`func (o *Parameterstoragetypespecification) SetFields(v []Parameterstoragefieldspecification)`

SetFields sets Fields field to given value.


### GetNeedsLicense

`func (o *Parameterstoragetypespecification) GetNeedsLicense() string`

GetNeedsLicense returns the NeedsLicense field if non-nil, zero value otherwise.

### GetNeedsLicenseOk

`func (o *Parameterstoragetypespecification) GetNeedsLicenseOk() (*string, bool)`

GetNeedsLicenseOk returns a tuple with the NeedsLicense field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNeedsLicense

`func (o *Parameterstoragetypespecification) SetNeedsLicense(v string)`

SetNeedsLicense sets NeedsLicense field to given value.

### HasNeedsLicense

`func (o *Parameterstoragetypespecification) HasNeedsLicense() bool`

HasNeedsLicense returns a boolean if a field has been set.

### GetNeedsFeatureFlag

`func (o *Parameterstoragetypespecification) GetNeedsFeatureFlag() string`

GetNeedsFeatureFlag returns the NeedsFeatureFlag field if non-nil, zero value otherwise.

### GetNeedsFeatureFlagOk

`func (o *Parameterstoragetypespecification) GetNeedsFeatureFlagOk() (*string, bool)`

GetNeedsFeatureFlagOk returns a tuple with the NeedsFeatureFlag field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNeedsFeatureFlag

`func (o *Parameterstoragetypespecification) SetNeedsFeatureFlag(v string)`

SetNeedsFeatureFlag sets NeedsFeatureFlag field to given value.

### HasNeedsFeatureFlag

`func (o *Parameterstoragetypespecification) HasNeedsFeatureFlag() bool`

HasNeedsFeatureFlag returns a boolean if a field has been set.

### GetManagedByConsumer

`func (o *Parameterstoragetypespecification) GetManagedByConsumer() string`

GetManagedByConsumer returns the ManagedByConsumer field if non-nil, zero value otherwise.

### GetManagedByConsumerOk

`func (o *Parameterstoragetypespecification) GetManagedByConsumerOk() (*string, bool)`

GetManagedByConsumerOk returns a tuple with the ManagedByConsumer field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManagedByConsumer

`func (o *Parameterstoragetypespecification) SetManagedByConsumer(v string)`

SetManagedByConsumer sets ManagedByConsumer field to given value.

### HasManagedByConsumer

`func (o *Parameterstoragetypespecification) HasManagedByConsumer() bool`

HasManagedByConsumer returns a boolean if a field has been set.


