# IdentityEntitlements

# IdentityEntitlements

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | DTO type. Always ENTITLEMENT. | [optional] 
**Id** | Pointer to **string** | ID of the entitlement. | [optional] 
**Name** | Pointer to **NullableString** | Name of the entitlement. | [optional] 

## Methods

### NewIdentityEntitlements

`func NewIdentityEntitlements() *IdentityEntitlements`

NewIdentityEntitlements instantiates a new IdentityEntitlements object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityEntitlementsWithDefaults

`func NewIdentityEntitlementsWithDefaults() *IdentityEntitlements`

NewIdentityEntitlementsWithDefaults instantiates a new IdentityEntitlements object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *IdentityEntitlements) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *IdentityEntitlements) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *IdentityEntitlements) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *IdentityEntitlements) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *IdentityEntitlements) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *IdentityEntitlements) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *IdentityEntitlements) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *IdentityEntitlements) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *IdentityEntitlements) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *IdentityEntitlements) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *IdentityEntitlements) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *IdentityEntitlements) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *IdentityEntitlements) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *IdentityEntitlements) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil

