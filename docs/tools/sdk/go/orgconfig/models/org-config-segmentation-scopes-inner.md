# OrgConfigSegmentationScopesInner

# OrgConfigSegmentationScopesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ScopeType** | Pointer to **string** | The object type that the segmentation scope applies to, for example `ROLE`, `ACCESS_PROFILE`, `IDENTITY` or `ENTITLEMENT`. | [optional] 
**Enabled** | Pointer to **bool** | Flag to determine whether segmentation is enabled for this object type. | [optional] [default to false]

## Methods

### NewOrgConfigSegmentationScopesInner

`func NewOrgConfigSegmentationScopesInner() *OrgConfigSegmentationScopesInner`

NewOrgConfigSegmentationScopesInner instantiates a new OrgConfigSegmentationScopesInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewOrgConfigSegmentationScopesInnerWithDefaults

`func NewOrgConfigSegmentationScopesInnerWithDefaults() *OrgConfigSegmentationScopesInner`

NewOrgConfigSegmentationScopesInnerWithDefaults instantiates a new OrgConfigSegmentationScopesInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetScopeType

`func (o *OrgConfigSegmentationScopesInner) GetScopeType() string`

GetScopeType returns the ScopeType field if non-nil, zero value otherwise.

### GetScopeTypeOk

`func (o *OrgConfigSegmentationScopesInner) GetScopeTypeOk() (*string, bool)`

GetScopeTypeOk returns a tuple with the ScopeType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScopeType

`func (o *OrgConfigSegmentationScopesInner) SetScopeType(v string)`

SetScopeType sets ScopeType field to given value.

### HasScopeType

`func (o *OrgConfigSegmentationScopesInner) HasScopeType() bool`

HasScopeType returns a boolean if a field has been set.

### GetEnabled

`func (o *OrgConfigSegmentationScopesInner) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *OrgConfigSegmentationScopesInner) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *OrgConfigSegmentationScopesInner) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *OrgConfigSegmentationScopesInner) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.


