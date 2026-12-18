# IdentityCompareResponse

# IdentityCompareResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccessItemsDiff** | Pointer to [**map[string]IdentityCompareResponseAccessItemsDiffValue**](identity-compare-response-access-items-diff-value) | A map with the number of added and removed access items between the two snapshots, for each access item type (for example app, role, accessProfile, entitlement, account). | [optional] 

## Methods

### NewIdentityCompareResponse

`func NewIdentityCompareResponse() *IdentityCompareResponse`

NewIdentityCompareResponse instantiates a new IdentityCompareResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityCompareResponseWithDefaults

`func NewIdentityCompareResponseWithDefaults() *IdentityCompareResponse`

NewIdentityCompareResponseWithDefaults instantiates a new IdentityCompareResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAccessItemsDiff

`func (o *IdentityCompareResponse) GetAccessItemsDiff() map[string]IdentityCompareResponseAccessItemsDiffValue`

GetAccessItemsDiff returns the AccessItemsDiff field if non-nil, zero value otherwise.

### GetAccessItemsDiffOk

`func (o *IdentityCompareResponse) GetAccessItemsDiffOk() (*map[string]IdentityCompareResponseAccessItemsDiffValue, bool)`

GetAccessItemsDiffOk returns a tuple with the AccessItemsDiff field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessItemsDiff

`func (o *IdentityCompareResponse) SetAccessItemsDiff(v map[string]IdentityCompareResponseAccessItemsDiffValue)`

SetAccessItemsDiff sets AccessItemsDiff field to given value.

### HasAccessItemsDiff

`func (o *IdentityCompareResponse) HasAccessItemsDiff() bool`

HasAccessItemsDiff returns a boolean if a field has been set.


