# IdentityV2Source

# IdentityV2Source

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | ID of the source. | [optional] 
**Name** | Pointer to **string** | Display name of the source. | [optional] 

## Methods

### NewIdentityV2Source

`func NewIdentityV2Source() *IdentityV2Source`

NewIdentityV2Source instantiates a new IdentityV2Source object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityV2SourceWithDefaults

`func NewIdentityV2SourceWithDefaults() *IdentityV2Source`

NewIdentityV2SourceWithDefaults instantiates a new IdentityV2Source object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *IdentityV2Source) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *IdentityV2Source) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *IdentityV2Source) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *IdentityV2Source) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *IdentityV2Source) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *IdentityV2Source) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *IdentityV2Source) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *IdentityV2Source) HasName() bool`

HasName returns a boolean if a field has been set.


