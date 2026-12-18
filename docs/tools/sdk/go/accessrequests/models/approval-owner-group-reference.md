# ApprovalOwnerGroupReference

# ApprovalOwnerGroupReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of the owner. | [optional] 
**Id** | Pointer to **string** | ID of the owner. | [optional] 
**Name** | Pointer to **string** | Display name of the owner. | [optional] 
**SerialOrder** | Pointer to **int32** | Position of this owner in a serial approval chain. | [optional] 
**Members** | Pointer to [**[]IdentityReferenceWithEmail**](identity-reference-with-email) | Members of the owner group. | [optional] 

## Methods

### NewApprovalOwnerGroupReference

`func NewApprovalOwnerGroupReference() *ApprovalOwnerGroupReference`

NewApprovalOwnerGroupReference instantiates a new ApprovalOwnerGroupReference object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalOwnerGroupReferenceWithDefaults

`func NewApprovalOwnerGroupReferenceWithDefaults() *ApprovalOwnerGroupReference`

NewApprovalOwnerGroupReferenceWithDefaults instantiates a new ApprovalOwnerGroupReference object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *ApprovalOwnerGroupReference) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ApprovalOwnerGroupReference) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ApprovalOwnerGroupReference) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ApprovalOwnerGroupReference) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *ApprovalOwnerGroupReference) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ApprovalOwnerGroupReference) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ApprovalOwnerGroupReference) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ApprovalOwnerGroupReference) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *ApprovalOwnerGroupReference) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ApprovalOwnerGroupReference) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ApprovalOwnerGroupReference) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ApprovalOwnerGroupReference) HasName() bool`

HasName returns a boolean if a field has been set.

### GetSerialOrder

`func (o *ApprovalOwnerGroupReference) GetSerialOrder() int32`

GetSerialOrder returns the SerialOrder field if non-nil, zero value otherwise.

### GetSerialOrderOk

`func (o *ApprovalOwnerGroupReference) GetSerialOrderOk() (*int32, bool)`

GetSerialOrderOk returns a tuple with the SerialOrder field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSerialOrder

`func (o *ApprovalOwnerGroupReference) SetSerialOrder(v int32)`

SetSerialOrder sets SerialOrder field to given value.

### HasSerialOrder

`func (o *ApprovalOwnerGroupReference) HasSerialOrder() bool`

HasSerialOrder returns a boolean if a field has been set.

### GetMembers

`func (o *ApprovalOwnerGroupReference) GetMembers() []IdentityReferenceWithEmail`

GetMembers returns the Members field if non-nil, zero value otherwise.

### GetMembersOk

`func (o *ApprovalOwnerGroupReference) GetMembersOk() (*[]IdentityReferenceWithEmail, bool)`

GetMembersOk returns a tuple with the Members field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMembers

`func (o *ApprovalOwnerGroupReference) SetMembers(v []IdentityReferenceWithEmail)`

SetMembers sets Members field to given value.

### HasMembers

`func (o *ApprovalOwnerGroupReference) HasMembers() bool`

HasMembers returns a boolean if a field has been set.

### SetMembersNil

`func (o *ApprovalOwnerGroupReference) SetMembersNil(b bool)`

 SetMembersNil sets the value for Members to be an explicit nil

### UnsetMembers
`func (o *ApprovalOwnerGroupReference) UnsetMembers()`

UnsetMembers ensures that no value is present for Members, not even an explicit nil

