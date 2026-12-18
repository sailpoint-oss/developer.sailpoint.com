# IdentityReferenceWithEmail

# IdentityReferenceWithEmail

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | DTO type of the referenced object. | [optional] 
**Id** | Pointer to **string** | ID of the referenced object. | [optional] 
**Name** | Pointer to **string** | Display name of the referenced object. | [optional] 
**Email** | Pointer to **NullableString** | Email address of the referenced identity. Null for governance groups or when the identity has no email address. | [optional] 

## Methods

### NewIdentityReferenceWithEmail

`func NewIdentityReferenceWithEmail() *IdentityReferenceWithEmail`

NewIdentityReferenceWithEmail instantiates a new IdentityReferenceWithEmail object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityReferenceWithEmailWithDefaults

`func NewIdentityReferenceWithEmailWithDefaults() *IdentityReferenceWithEmail`

NewIdentityReferenceWithEmailWithDefaults instantiates a new IdentityReferenceWithEmail object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *IdentityReferenceWithEmail) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *IdentityReferenceWithEmail) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *IdentityReferenceWithEmail) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *IdentityReferenceWithEmail) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *IdentityReferenceWithEmail) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *IdentityReferenceWithEmail) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *IdentityReferenceWithEmail) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *IdentityReferenceWithEmail) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *IdentityReferenceWithEmail) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *IdentityReferenceWithEmail) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *IdentityReferenceWithEmail) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *IdentityReferenceWithEmail) HasName() bool`

HasName returns a boolean if a field has been set.

### GetEmail

`func (o *IdentityReferenceWithEmail) GetEmail() string`

GetEmail returns the Email field if non-nil, zero value otherwise.

### GetEmailOk

`func (o *IdentityReferenceWithEmail) GetEmailOk() (*string, bool)`

GetEmailOk returns a tuple with the Email field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmail

`func (o *IdentityReferenceWithEmail) SetEmail(v string)`

SetEmail sets Email field to given value.

### HasEmail

`func (o *IdentityReferenceWithEmail) HasEmail() bool`

HasEmail returns a boolean if a field has been set.

### SetEmailNil

`func (o *IdentityReferenceWithEmail) SetEmailNil(b bool)`

 SetEmailNil sets the value for Email to be an explicit nil

### UnsetEmail
`func (o *IdentityReferenceWithEmail) UnsetEmail()`

UnsetEmail ensures that no value is present for Email, not even an explicit nil

