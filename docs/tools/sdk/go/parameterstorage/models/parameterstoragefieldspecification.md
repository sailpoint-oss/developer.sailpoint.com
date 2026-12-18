# Parameterstoragefieldspecification

# Parameterstoragefieldspecification

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **string** | The name of the field in `publicFields` or `privateFields`. | 
**Label** | **string** | The display name of the field, in the language of the request. | 
**Type** | **string** | The value type of the field. | 
**Private** | **bool** | True when the field is stored in the encrypted `privateFields`, false when it is in `publicFields`. | 
**NewLabel** | Pointer to **string** | The display label for entering a new value of a private field. Present only for private fields. | [optional] 
**UpdateLabel** | Pointer to **string** | The display label for the action that updates a private field. Present only for private fields. | [optional] 
**UpdatedAtLabel** | Pointer to **string** | The display label for the time a private field was last updated. Present only for private fields. | [optional] 
**Options** | Pointer to [**[]ParameterstoragefieldspecificationOptionsInner**](parameterstoragefieldspecification-options-inner) | The allowed values of an `enum` field. | [optional] 
**Default** | Pointer to **int32** | The default value of the field, when it has one. | [optional] 

## Methods

### NewParameterstoragefieldspecification

`func NewParameterstoragefieldspecification(name string, label string, type_ string, private bool, ) *Parameterstoragefieldspecification`

NewParameterstoragefieldspecification instantiates a new Parameterstoragefieldspecification object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewParameterstoragefieldspecificationWithDefaults

`func NewParameterstoragefieldspecificationWithDefaults() *Parameterstoragefieldspecification`

NewParameterstoragefieldspecificationWithDefaults instantiates a new Parameterstoragefieldspecification object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *Parameterstoragefieldspecification) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *Parameterstoragefieldspecification) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *Parameterstoragefieldspecification) SetName(v string)`

SetName sets Name field to given value.


### GetLabel

`func (o *Parameterstoragefieldspecification) GetLabel() string`

GetLabel returns the Label field if non-nil, zero value otherwise.

### GetLabelOk

`func (o *Parameterstoragefieldspecification) GetLabelOk() (*string, bool)`

GetLabelOk returns a tuple with the Label field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLabel

`func (o *Parameterstoragefieldspecification) SetLabel(v string)`

SetLabel sets Label field to given value.


### GetType

`func (o *Parameterstoragefieldspecification) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *Parameterstoragefieldspecification) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *Parameterstoragefieldspecification) SetType(v string)`

SetType sets Type field to given value.


### GetPrivate

`func (o *Parameterstoragefieldspecification) GetPrivate() bool`

GetPrivate returns the Private field if non-nil, zero value otherwise.

### GetPrivateOk

`func (o *Parameterstoragefieldspecification) GetPrivateOk() (*bool, bool)`

GetPrivateOk returns a tuple with the Private field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrivate

`func (o *Parameterstoragefieldspecification) SetPrivate(v bool)`

SetPrivate sets Private field to given value.


### GetNewLabel

`func (o *Parameterstoragefieldspecification) GetNewLabel() string`

GetNewLabel returns the NewLabel field if non-nil, zero value otherwise.

### GetNewLabelOk

`func (o *Parameterstoragefieldspecification) GetNewLabelOk() (*string, bool)`

GetNewLabelOk returns a tuple with the NewLabel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNewLabel

`func (o *Parameterstoragefieldspecification) SetNewLabel(v string)`

SetNewLabel sets NewLabel field to given value.

### HasNewLabel

`func (o *Parameterstoragefieldspecification) HasNewLabel() bool`

HasNewLabel returns a boolean if a field has been set.

### GetUpdateLabel

`func (o *Parameterstoragefieldspecification) GetUpdateLabel() string`

GetUpdateLabel returns the UpdateLabel field if non-nil, zero value otherwise.

### GetUpdateLabelOk

`func (o *Parameterstoragefieldspecification) GetUpdateLabelOk() (*string, bool)`

GetUpdateLabelOk returns a tuple with the UpdateLabel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdateLabel

`func (o *Parameterstoragefieldspecification) SetUpdateLabel(v string)`

SetUpdateLabel sets UpdateLabel field to given value.

### HasUpdateLabel

`func (o *Parameterstoragefieldspecification) HasUpdateLabel() bool`

HasUpdateLabel returns a boolean if a field has been set.

### GetUpdatedAtLabel

`func (o *Parameterstoragefieldspecification) GetUpdatedAtLabel() string`

GetUpdatedAtLabel returns the UpdatedAtLabel field if non-nil, zero value otherwise.

### GetUpdatedAtLabelOk

`func (o *Parameterstoragefieldspecification) GetUpdatedAtLabelOk() (*string, bool)`

GetUpdatedAtLabelOk returns a tuple with the UpdatedAtLabel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdatedAtLabel

`func (o *Parameterstoragefieldspecification) SetUpdatedAtLabel(v string)`

SetUpdatedAtLabel sets UpdatedAtLabel field to given value.

### HasUpdatedAtLabel

`func (o *Parameterstoragefieldspecification) HasUpdatedAtLabel() bool`

HasUpdatedAtLabel returns a boolean if a field has been set.

### GetOptions

`func (o *Parameterstoragefieldspecification) GetOptions() []ParameterstoragefieldspecificationOptionsInner`

GetOptions returns the Options field if non-nil, zero value otherwise.

### GetOptionsOk

`func (o *Parameterstoragefieldspecification) GetOptionsOk() (*[]ParameterstoragefieldspecificationOptionsInner, bool)`

GetOptionsOk returns a tuple with the Options field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOptions

`func (o *Parameterstoragefieldspecification) SetOptions(v []ParameterstoragefieldspecificationOptionsInner)`

SetOptions sets Options field to given value.

### HasOptions

`func (o *Parameterstoragefieldspecification) HasOptions() bool`

HasOptions returns a boolean if a field has been set.

### GetDefault

`func (o *Parameterstoragefieldspecification) GetDefault() int32`

GetDefault returns the Default field if non-nil, zero value otherwise.

### GetDefaultOk

`func (o *Parameterstoragefieldspecification) GetDefaultOk() (*int32, bool)`

GetDefaultOk returns a tuple with the Default field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDefault

`func (o *Parameterstoragefieldspecification) SetDefault(v int32)`

SetDefault sets Default field to given value.

### HasDefault

`func (o *Parameterstoragefieldspecification) HasDefault() bool`

HasDefault returns a boolean if a field has been set.


