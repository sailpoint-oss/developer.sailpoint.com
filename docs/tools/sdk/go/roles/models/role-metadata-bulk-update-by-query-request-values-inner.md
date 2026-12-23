# RoleMetadataBulkUpdateByQueryRequestValuesInner

# RoleMetadataBulkUpdateByQueryRequestValuesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Attribute** | **string** | the key of metadata attribute | 
**Values** | **[]string** | the values of attribute to be updated | 

## Methods

### NewRoleMetadataBulkUpdateByQueryRequestValuesInner

`func NewRoleMetadataBulkUpdateByQueryRequestValuesInner(attribute string, values []string, ) *RoleMetadataBulkUpdateByQueryRequestValuesInner`

NewRoleMetadataBulkUpdateByQueryRequestValuesInner instantiates a new RoleMetadataBulkUpdateByQueryRequestValuesInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewRoleMetadataBulkUpdateByQueryRequestValuesInnerWithDefaults

`func NewRoleMetadataBulkUpdateByQueryRequestValuesInnerWithDefaults() *RoleMetadataBulkUpdateByQueryRequestValuesInner`

NewRoleMetadataBulkUpdateByQueryRequestValuesInnerWithDefaults instantiates a new RoleMetadataBulkUpdateByQueryRequestValuesInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAttribute

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) GetAttribute() string`

GetAttribute returns the Attribute field if non-nil, zero value otherwise.

### GetAttributeOk

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) GetAttributeOk() (*string, bool)`

GetAttributeOk returns a tuple with the Attribute field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttribute

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) SetAttribute(v string)`

SetAttribute sets Attribute field to given value.


### GetValues

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) GetValues() []string`

GetValues returns the Values field if non-nil, zero value otherwise.

### GetValuesOk

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) GetValuesOk() (*[]string, bool)`

GetValuesOk returns a tuple with the Values field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValues

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) SetValues(v []string)`

SetValues sets Values field to given value.


### SetValuesNil

`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) SetValuesNil(b bool)`

 SetValuesNil sets the value for Values to be an explicit nil

### UnsetValues
`func (o *RoleMetadataBulkUpdateByQueryRequestValuesInner) UnsetValues()`

UnsetValues ensures that no value is present for Values, not even an explicit nil

