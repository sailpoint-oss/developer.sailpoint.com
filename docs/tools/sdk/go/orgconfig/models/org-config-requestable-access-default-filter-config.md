# OrgConfigRequestableAccessDefaultFilterConfig

# OrgConfigRequestableAccessDefaultFilterConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DefaultAccessTypes** | Pointer to **[]string** | The access types that the requestable access list shows by default. Known values are `ACCESS_PROFILE`, `APPLICATION`, `ENTITLEMENT` and `ROLE`. | [optional] 
**FilterBehavior** | Pointer to **string** | Whether users can change the default filter, for example `CHANGEABLE`. | [optional] 

## Methods

### NewOrgConfigRequestableAccessDefaultFilterConfig

`func NewOrgConfigRequestableAccessDefaultFilterConfig() *OrgConfigRequestableAccessDefaultFilterConfig`

NewOrgConfigRequestableAccessDefaultFilterConfig instantiates a new OrgConfigRequestableAccessDefaultFilterConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewOrgConfigRequestableAccessDefaultFilterConfigWithDefaults

`func NewOrgConfigRequestableAccessDefaultFilterConfigWithDefaults() *OrgConfigRequestableAccessDefaultFilterConfig`

NewOrgConfigRequestableAccessDefaultFilterConfigWithDefaults instantiates a new OrgConfigRequestableAccessDefaultFilterConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDefaultAccessTypes

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) GetDefaultAccessTypes() []string`

GetDefaultAccessTypes returns the DefaultAccessTypes field if non-nil, zero value otherwise.

### GetDefaultAccessTypesOk

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) GetDefaultAccessTypesOk() (*[]string, bool)`

GetDefaultAccessTypesOk returns a tuple with the DefaultAccessTypes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDefaultAccessTypes

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) SetDefaultAccessTypes(v []string)`

SetDefaultAccessTypes sets DefaultAccessTypes field to given value.

### HasDefaultAccessTypes

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) HasDefaultAccessTypes() bool`

HasDefaultAccessTypes returns a boolean if a field has been set.

### GetFilterBehavior

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) GetFilterBehavior() string`

GetFilterBehavior returns the FilterBehavior field if non-nil, zero value otherwise.

### GetFilterBehaviorOk

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) GetFilterBehaviorOk() (*string, bool)`

GetFilterBehaviorOk returns a tuple with the FilterBehavior field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFilterBehavior

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) SetFilterBehavior(v string)`

SetFilterBehavior sets FilterBehavior field to given value.

### HasFilterBehavior

`func (o *OrgConfigRequestableAccessDefaultFilterConfig) HasFilterBehavior() bool`

HasFilterBehavior returns a boolean if a field has been set.


