# IdentityCompareResponseAccessItemsDiffValue

# IdentityCompareResponseAccessItemsDiffValue

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccessAdded** | Pointer to **NullableInt32** | Number of access items of this type that were added. | [optional] 
**AccessRemoved** | Pointer to **NullableInt32** | Number of access items of this type that were removed. | [optional] 

## Methods

### NewIdentityCompareResponseAccessItemsDiffValue

`func NewIdentityCompareResponseAccessItemsDiffValue() *IdentityCompareResponseAccessItemsDiffValue`

NewIdentityCompareResponseAccessItemsDiffValue instantiates a new IdentityCompareResponseAccessItemsDiffValue object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityCompareResponseAccessItemsDiffValueWithDefaults

`func NewIdentityCompareResponseAccessItemsDiffValueWithDefaults() *IdentityCompareResponseAccessItemsDiffValue`

NewIdentityCompareResponseAccessItemsDiffValueWithDefaults instantiates a new IdentityCompareResponseAccessItemsDiffValue object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAccessAdded

`func (o *IdentityCompareResponseAccessItemsDiffValue) GetAccessAdded() int32`

GetAccessAdded returns the AccessAdded field if non-nil, zero value otherwise.

### GetAccessAddedOk

`func (o *IdentityCompareResponseAccessItemsDiffValue) GetAccessAddedOk() (*int32, bool)`

GetAccessAddedOk returns a tuple with the AccessAdded field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessAdded

`func (o *IdentityCompareResponseAccessItemsDiffValue) SetAccessAdded(v int32)`

SetAccessAdded sets AccessAdded field to given value.

### HasAccessAdded

`func (o *IdentityCompareResponseAccessItemsDiffValue) HasAccessAdded() bool`

HasAccessAdded returns a boolean if a field has been set.

### SetAccessAddedNil

`func (o *IdentityCompareResponseAccessItemsDiffValue) SetAccessAddedNil(b bool)`

 SetAccessAddedNil sets the value for AccessAdded to be an explicit nil

### UnsetAccessAdded
`func (o *IdentityCompareResponseAccessItemsDiffValue) UnsetAccessAdded()`

UnsetAccessAdded ensures that no value is present for AccessAdded, not even an explicit nil
### GetAccessRemoved

`func (o *IdentityCompareResponseAccessItemsDiffValue) GetAccessRemoved() int32`

GetAccessRemoved returns the AccessRemoved field if non-nil, zero value otherwise.

### GetAccessRemovedOk

`func (o *IdentityCompareResponseAccessItemsDiffValue) GetAccessRemovedOk() (*int32, bool)`

GetAccessRemovedOk returns a tuple with the AccessRemoved field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessRemoved

`func (o *IdentityCompareResponseAccessItemsDiffValue) SetAccessRemoved(v int32)`

SetAccessRemoved sets AccessRemoved field to given value.

### HasAccessRemoved

`func (o *IdentityCompareResponseAccessItemsDiffValue) HasAccessRemoved() bool`

HasAccessRemoved returns a boolean if a field has been set.

### SetAccessRemovedNil

`func (o *IdentityCompareResponseAccessItemsDiffValue) SetAccessRemovedNil(b bool)`

 SetAccessRemovedNil sets the value for AccessRemoved to be an explicit nil

### UnsetAccessRemoved
`func (o *IdentityCompareResponseAccessItemsDiffValue) UnsetAccessRemoved()`

UnsetAccessRemoved ensures that no value is present for AccessRemoved, not even an explicit nil

