# SavedsearchfilterRange

# SavedsearchfilterRange

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Lower** | Pointer to [**NullableBound**](bound) | The lower bound of the range. This is null when the range has no lower bound. | [optional] 
**Upper** | Pointer to [**NullableBound**](bound) | The upper bound of the range. This is null when the range has no upper bound. | [optional] 

## Methods

### NewSavedsearchfilterRange

`func NewSavedsearchfilterRange() *SavedsearchfilterRange`

NewSavedsearchfilterRange instantiates a new SavedsearchfilterRange object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSavedsearchfilterRangeWithDefaults

`func NewSavedsearchfilterRangeWithDefaults() *SavedsearchfilterRange`

NewSavedsearchfilterRangeWithDefaults instantiates a new SavedsearchfilterRange object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetLower

`func (o *SavedsearchfilterRange) GetLower() Bound`

GetLower returns the Lower field if non-nil, zero value otherwise.

### GetLowerOk

`func (o *SavedsearchfilterRange) GetLowerOk() (*Bound, bool)`

GetLowerOk returns a tuple with the Lower field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLower

`func (o *SavedsearchfilterRange) SetLower(v Bound)`

SetLower sets Lower field to given value.

### HasLower

`func (o *SavedsearchfilterRange) HasLower() bool`

HasLower returns a boolean if a field has been set.

### SetLowerNil

`func (o *SavedsearchfilterRange) SetLowerNil(b bool)`

 SetLowerNil sets the value for Lower to be an explicit nil

### UnsetLower
`func (o *SavedsearchfilterRange) UnsetLower()`

UnsetLower ensures that no value is present for Lower, not even an explicit nil
### GetUpper

`func (o *SavedsearchfilterRange) GetUpper() Bound`

GetUpper returns the Upper field if non-nil, zero value otherwise.

### GetUpperOk

`func (o *SavedsearchfilterRange) GetUpperOk() (*Bound, bool)`

GetUpperOk returns a tuple with the Upper field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpper

`func (o *SavedsearchfilterRange) SetUpper(v Bound)`

SetUpper sets Upper field to given value.

### HasUpper

`func (o *SavedsearchfilterRange) HasUpper() bool`

HasUpper returns a boolean if a field has been set.

### SetUpperNil

`func (o *SavedsearchfilterRange) SetUpperNil(b bool)`

 SetUpperNil sets the value for Upper to be an explicit nil

### UnsetUpper
`func (o *SavedsearchfilterRange) UnsetUpper()`

UnsetUpper ensures that no value is present for Upper, not even an explicit nil

