# Operation2

# Operation2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Op** | **string** | The operation to perform. | 
**Path** | **string** | JSON Pointer to the field that the operation changes. | 
**From** | Pointer to **string** | JSON Pointer to the source field, for the `move` and `copy` operations. | [optional] 
**Value** | Pointer to **interface\{\}** | The value to add, replace or test. Its type depends on the field at `path`; for example a string for `/description` or an object of form element keys and values for `/formData` of a form instance. | [optional] 

## Methods

### NewOperation2

`func NewOperation2(op string, path string, ) *Operation2`

NewOperation2 instantiates a new Operation2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewOperation2WithDefaults

`func NewOperation2WithDefaults() *Operation2`

NewOperation2WithDefaults instantiates a new Operation2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetOp

`func (o *Operation2) GetOp() string`

GetOp returns the Op field if non-nil, zero value otherwise.

### GetOpOk

`func (o *Operation2) GetOpOk() (*string, bool)`

GetOpOk returns a tuple with the Op field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOp

`func (o *Operation2) SetOp(v string)`

SetOp sets Op field to given value.


### GetPath

`func (o *Operation2) GetPath() string`

GetPath returns the Path field if non-nil, zero value otherwise.

### GetPathOk

`func (o *Operation2) GetPathOk() (*string, bool)`

GetPathOk returns a tuple with the Path field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPath

`func (o *Operation2) SetPath(v string)`

SetPath sets Path field to given value.


### GetFrom

`func (o *Operation2) GetFrom() string`

GetFrom returns the From field if non-nil, zero value otherwise.

### GetFromOk

`func (o *Operation2) GetFromOk() (*string, bool)`

GetFromOk returns a tuple with the From field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFrom

`func (o *Operation2) SetFrom(v string)`

SetFrom sets From field to given value.

### HasFrom

`func (o *Operation2) HasFrom() bool`

HasFrom returns a boolean if a field has been set.

### GetValue

`func (o *Operation2) GetValue() interface{}`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *Operation2) GetValueOk() (*interface{}, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *Operation2) SetValue(v interface{})`

SetValue sets Value field to given value.

### HasValue

`func (o *Operation2) HasValue() bool`

HasValue returns a boolean if a field has been set.

### SetValueNil

`func (o *Operation2) SetValueNil(b bool)`

 SetValueNil sets the value for Value to be an explicit nil

### UnsetValue
`func (o *Operation2) UnsetValue()`

UnsetValue ensures that no value is present for Value, not even an explicit nil

