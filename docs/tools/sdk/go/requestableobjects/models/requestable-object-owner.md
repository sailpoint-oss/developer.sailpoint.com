# RequestableObjectOwner

# RequestableObjectOwner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **NullableString** | The type of the owner. It is IDENTITY. When the `term` query parameter is used (results come from the search service), the type can be null. | [optional] 
**Id** | Pointer to **string** | Identity ID. | [optional] 
**Name** | Pointer to **string** | Identity's human-readable display name. | [optional] 
**Email** | Pointer to **NullableString** | Identity's email address. | [optional] 

## Methods

### NewRequestableObjectOwner

`func NewRequestableObjectOwner() *RequestableObjectOwner`

NewRequestableObjectOwner instantiates a new RequestableObjectOwner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewRequestableObjectOwnerWithDefaults

`func NewRequestableObjectOwnerWithDefaults() *RequestableObjectOwner`

NewRequestableObjectOwnerWithDefaults instantiates a new RequestableObjectOwner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *RequestableObjectOwner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *RequestableObjectOwner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *RequestableObjectOwner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *RequestableObjectOwner) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *RequestableObjectOwner) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *RequestableObjectOwner) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetId

`func (o *RequestableObjectOwner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *RequestableObjectOwner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *RequestableObjectOwner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *RequestableObjectOwner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *RequestableObjectOwner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *RequestableObjectOwner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *RequestableObjectOwner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *RequestableObjectOwner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetEmail

`func (o *RequestableObjectOwner) GetEmail() string`

GetEmail returns the Email field if non-nil, zero value otherwise.

### GetEmailOk

`func (o *RequestableObjectOwner) GetEmailOk() (*string, bool)`

GetEmailOk returns a tuple with the Email field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmail

`func (o *RequestableObjectOwner) SetEmail(v string)`

SetEmail sets Email field to given value.

### HasEmail

`func (o *RequestableObjectOwner) HasEmail() bool`

HasEmail returns a boolean if a field has been set.

### SetEmailNil

`func (o *RequestableObjectOwner) SetEmailNil(b bool)`

 SetEmailNil sets the value for Email to be an explicit nil

### UnsetEmail
`func (o *RequestableObjectOwner) UnsetEmail()`

UnsetEmail ensures that no value is present for Email, not even an explicit nil

