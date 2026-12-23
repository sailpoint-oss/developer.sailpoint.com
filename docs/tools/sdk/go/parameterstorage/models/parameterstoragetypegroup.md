# Parameterstoragetypegroup

# Parameterstoragetypegroup

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | The ID of the group. The IDs of the parameter types in the group start with it. | 
**Label** | **string** | The display name of the group, in the language of the request. | 
**Parameters** | [**[]Parameterstoragetypespecification**](parameterstoragetypespecification) | The parameter types in the group. | 

## Methods

### NewParameterstoragetypegroup

`func NewParameterstoragetypegroup(id string, label string, parameters []Parameterstoragetypespecification, ) *Parameterstoragetypegroup`

NewParameterstoragetypegroup instantiates a new Parameterstoragetypegroup object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewParameterstoragetypegroupWithDefaults

`func NewParameterstoragetypegroupWithDefaults() *Parameterstoragetypegroup`

NewParameterstoragetypegroupWithDefaults instantiates a new Parameterstoragetypegroup object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *Parameterstoragetypegroup) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *Parameterstoragetypegroup) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *Parameterstoragetypegroup) SetId(v string)`

SetId sets Id field to given value.


### GetLabel

`func (o *Parameterstoragetypegroup) GetLabel() string`

GetLabel returns the Label field if non-nil, zero value otherwise.

### GetLabelOk

`func (o *Parameterstoragetypegroup) GetLabelOk() (*string, bool)`

GetLabelOk returns a tuple with the Label field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLabel

`func (o *Parameterstoragetypegroup) SetLabel(v string)`

SetLabel sets Label field to given value.


### GetParameters

`func (o *Parameterstoragetypegroup) GetParameters() []Parameterstoragetypespecification`

GetParameters returns the Parameters field if non-nil, zero value otherwise.

### GetParametersOk

`func (o *Parameterstoragetypegroup) GetParametersOk() (*[]Parameterstoragetypespecification, bool)`

GetParametersOk returns a tuple with the Parameters field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetParameters

`func (o *Parameterstoragetypegroup) SetParameters(v []Parameterstoragetypespecification)`

SetParameters sets Parameters field to given value.



