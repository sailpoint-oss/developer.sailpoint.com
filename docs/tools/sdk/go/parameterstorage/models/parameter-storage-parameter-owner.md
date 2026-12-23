# ParameterStorageParameterOwner

# ParameterStorageParameterOwner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | The ID of the owner identity. | [optional] 
**Type** | Pointer to **string** | The type of the owner object. | [optional] 
**Name** | Pointer to **string** | The name of the owner identity. | [optional] 
**Deleted** | Pointer to **bool** | Whether the owner identity was deleted. | [optional] [default to false]

## Methods

### NewParameterStorageParameterOwner

`func NewParameterStorageParameterOwner() *ParameterStorageParameterOwner`

NewParameterStorageParameterOwner instantiates a new ParameterStorageParameterOwner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewParameterStorageParameterOwnerWithDefaults

`func NewParameterStorageParameterOwnerWithDefaults() *ParameterStorageParameterOwner`

NewParameterStorageParameterOwnerWithDefaults instantiates a new ParameterStorageParameterOwner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ParameterStorageParameterOwner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ParameterStorageParameterOwner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ParameterStorageParameterOwner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ParameterStorageParameterOwner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetType

`func (o *ParameterStorageParameterOwner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ParameterStorageParameterOwner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ParameterStorageParameterOwner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ParameterStorageParameterOwner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetName

`func (o *ParameterStorageParameterOwner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ParameterStorageParameterOwner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ParameterStorageParameterOwner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ParameterStorageParameterOwner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDeleted

`func (o *ParameterStorageParameterOwner) GetDeleted() bool`

GetDeleted returns the Deleted field if non-nil, zero value otherwise.

### GetDeletedOk

`func (o *ParameterStorageParameterOwner) GetDeletedOk() (*bool, bool)`

GetDeletedOk returns a tuple with the Deleted field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeleted

`func (o *ParameterStorageParameterOwner) SetDeleted(v bool)`

SetDeleted sets Deleted field to given value.

### HasDeleted

`func (o *ParameterStorageParameterOwner) HasDeleted() bool`

HasDeleted returns a boolean if a field has been set.


