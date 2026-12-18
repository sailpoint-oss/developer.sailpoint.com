# IdentityAttributeNames

# IdentityAttributeNames

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Ids** | Pointer to **[]string** | List of identity attributes' technical names. | [optional] 
**EnsureNotUsedInCorrelation** | Pointer to **bool** | If true, the service checks that no identity attribute in the list is used in a correlation configuration before it deletes them. | [optional] [default to false]

## Methods

### NewIdentityAttributeNames

`func NewIdentityAttributeNames() *IdentityAttributeNames`

NewIdentityAttributeNames instantiates a new IdentityAttributeNames object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityAttributeNamesWithDefaults

`func NewIdentityAttributeNamesWithDefaults() *IdentityAttributeNames`

NewIdentityAttributeNamesWithDefaults instantiates a new IdentityAttributeNames object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetIds

`func (o *IdentityAttributeNames) GetIds() []string`

GetIds returns the Ids field if non-nil, zero value otherwise.

### GetIdsOk

`func (o *IdentityAttributeNames) GetIdsOk() (*[]string, bool)`

GetIdsOk returns a tuple with the Ids field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIds

`func (o *IdentityAttributeNames) SetIds(v []string)`

SetIds sets Ids field to given value.

### HasIds

`func (o *IdentityAttributeNames) HasIds() bool`

HasIds returns a boolean if a field has been set.

### GetEnsureNotUsedInCorrelation

`func (o *IdentityAttributeNames) GetEnsureNotUsedInCorrelation() bool`

GetEnsureNotUsedInCorrelation returns the EnsureNotUsedInCorrelation field if non-nil, zero value otherwise.

### GetEnsureNotUsedInCorrelationOk

`func (o *IdentityAttributeNames) GetEnsureNotUsedInCorrelationOk() (*bool, bool)`

GetEnsureNotUsedInCorrelationOk returns a tuple with the EnsureNotUsedInCorrelation field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnsureNotUsedInCorrelation

`func (o *IdentityAttributeNames) SetEnsureNotUsedInCorrelation(v bool)`

SetEnsureNotUsedInCorrelation sets EnsureNotUsedInCorrelation field to given value.

### HasEnsureNotUsedInCorrelation

`func (o *IdentityAttributeNames) HasEnsureNotUsedInCorrelation() bool`

HasEnsureNotUsedInCorrelation returns a boolean if a field has been set.


