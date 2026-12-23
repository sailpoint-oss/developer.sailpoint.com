# AccountDeleteConfigDtoApprovalConfig

# AccountDeleteConfigDtoApprovalConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Approvers** | Pointer to **NullableString** | Comma-separated list of the approvers of an account deletion request, in order. Values can be `manager`, `sourceOwner`, `accountOwner` and `workgroup:{workgroupId}`. | [optional] 
**Comments** | Pointer to **NullableString** | Specifies when a comment is required: for all decisions (ALL), only to approve (APPROVAL), only to reject (REJECTION), or never (OFF). | [optional] 

## Methods

### NewAccountDeleteConfigDtoApprovalConfig

`func NewAccountDeleteConfigDtoApprovalConfig() *AccountDeleteConfigDtoApprovalConfig`

NewAccountDeleteConfigDtoApprovalConfig instantiates a new AccountDeleteConfigDtoApprovalConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAccountDeleteConfigDtoApprovalConfigWithDefaults

`func NewAccountDeleteConfigDtoApprovalConfigWithDefaults() *AccountDeleteConfigDtoApprovalConfig`

NewAccountDeleteConfigDtoApprovalConfigWithDefaults instantiates a new AccountDeleteConfigDtoApprovalConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetApprovers

`func (o *AccountDeleteConfigDtoApprovalConfig) GetApprovers() string`

GetApprovers returns the Approvers field if non-nil, zero value otherwise.

### GetApproversOk

`func (o *AccountDeleteConfigDtoApprovalConfig) GetApproversOk() (*string, bool)`

GetApproversOk returns a tuple with the Approvers field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovers

`func (o *AccountDeleteConfigDtoApprovalConfig) SetApprovers(v string)`

SetApprovers sets Approvers field to given value.

### HasApprovers

`func (o *AccountDeleteConfigDtoApprovalConfig) HasApprovers() bool`

HasApprovers returns a boolean if a field has been set.

### SetApproversNil

`func (o *AccountDeleteConfigDtoApprovalConfig) SetApproversNil(b bool)`

 SetApproversNil sets the value for Approvers to be an explicit nil

### UnsetApprovers
`func (o *AccountDeleteConfigDtoApprovalConfig) UnsetApprovers()`

UnsetApprovers ensures that no value is present for Approvers, not even an explicit nil
### GetComments

`func (o *AccountDeleteConfigDtoApprovalConfig) GetComments() string`

GetComments returns the Comments field if non-nil, zero value otherwise.

### GetCommentsOk

`func (o *AccountDeleteConfigDtoApprovalConfig) GetCommentsOk() (*string, bool)`

GetCommentsOk returns a tuple with the Comments field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComments

`func (o *AccountDeleteConfigDtoApprovalConfig) SetComments(v string)`

SetComments sets Comments field to given value.

### HasComments

`func (o *AccountDeleteConfigDtoApprovalConfig) HasComments() bool`

HasComments returns a boolean if a field has been set.

### SetCommentsNil

`func (o *AccountDeleteConfigDtoApprovalConfig) SetCommentsNil(b bool)`

 SetCommentsNil sets the value for Comments to be an explicit nil

### UnsetComments
`func (o *AccountDeleteConfigDtoApprovalConfig) UnsetComments()`

UnsetComments ensures that no value is present for Comments, not even an explicit nil

