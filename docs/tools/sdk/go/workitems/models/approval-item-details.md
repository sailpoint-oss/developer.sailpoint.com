# ApprovalItemDetails

# ApprovalItemDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | The approval item's ID | [optional] 
**Account** | Pointer to **NullableString** | The account referenced by the approval item | [optional] 
**Application** | Pointer to **string** | The name of the application/source | [optional] 
**Name** | Pointer to **NullableString** | The attribute's name | [optional] 
**Operation** | Pointer to **string** | The attribute's operation | [optional] 
**Value** | Pointer to **NullableString** | The attribute's value | [optional] 
**State** | Pointer to [**WorkItemState**](work-item-state) |  | [optional] 
**ReviewerComment** | Pointer to **NullableString** | Comment that the reviewer added when deciding this approval item. Null when there is no comment. | [optional] 
**ReviewerCommentDate** | Pointer to **NullableTime** | When the reviewer added the comment. Null when there is no comment. | [optional] 

## Methods

### NewApprovalItemDetails

`func NewApprovalItemDetails() *ApprovalItemDetails`

NewApprovalItemDetails instantiates a new ApprovalItemDetails object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalItemDetailsWithDefaults

`func NewApprovalItemDetailsWithDefaults() *ApprovalItemDetails`

NewApprovalItemDetailsWithDefaults instantiates a new ApprovalItemDetails object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ApprovalItemDetails) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ApprovalItemDetails) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ApprovalItemDetails) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ApprovalItemDetails) HasId() bool`

HasId returns a boolean if a field has been set.

### GetAccount

`func (o *ApprovalItemDetails) GetAccount() string`

GetAccount returns the Account field if non-nil, zero value otherwise.

### GetAccountOk

`func (o *ApprovalItemDetails) GetAccountOk() (*string, bool)`

GetAccountOk returns a tuple with the Account field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccount

`func (o *ApprovalItemDetails) SetAccount(v string)`

SetAccount sets Account field to given value.

### HasAccount

`func (o *ApprovalItemDetails) HasAccount() bool`

HasAccount returns a boolean if a field has been set.

### SetAccountNil

`func (o *ApprovalItemDetails) SetAccountNil(b bool)`

 SetAccountNil sets the value for Account to be an explicit nil

### UnsetAccount
`func (o *ApprovalItemDetails) UnsetAccount()`

UnsetAccount ensures that no value is present for Account, not even an explicit nil
### GetApplication

`func (o *ApprovalItemDetails) GetApplication() string`

GetApplication returns the Application field if non-nil, zero value otherwise.

### GetApplicationOk

`func (o *ApprovalItemDetails) GetApplicationOk() (*string, bool)`

GetApplicationOk returns a tuple with the Application field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApplication

`func (o *ApprovalItemDetails) SetApplication(v string)`

SetApplication sets Application field to given value.

### HasApplication

`func (o *ApprovalItemDetails) HasApplication() bool`

HasApplication returns a boolean if a field has been set.

### GetName

`func (o *ApprovalItemDetails) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ApprovalItemDetails) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ApprovalItemDetails) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ApprovalItemDetails) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *ApprovalItemDetails) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *ApprovalItemDetails) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetOperation

`func (o *ApprovalItemDetails) GetOperation() string`

GetOperation returns the Operation field if non-nil, zero value otherwise.

### GetOperationOk

`func (o *ApprovalItemDetails) GetOperationOk() (*string, bool)`

GetOperationOk returns a tuple with the Operation field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOperation

`func (o *ApprovalItemDetails) SetOperation(v string)`

SetOperation sets Operation field to given value.

### HasOperation

`func (o *ApprovalItemDetails) HasOperation() bool`

HasOperation returns a boolean if a field has been set.

### GetValue

`func (o *ApprovalItemDetails) GetValue() string`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *ApprovalItemDetails) GetValueOk() (*string, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *ApprovalItemDetails) SetValue(v string)`

SetValue sets Value field to given value.

### HasValue

`func (o *ApprovalItemDetails) HasValue() bool`

HasValue returns a boolean if a field has been set.

### SetValueNil

`func (o *ApprovalItemDetails) SetValueNil(b bool)`

 SetValueNil sets the value for Value to be an explicit nil

### UnsetValue
`func (o *ApprovalItemDetails) UnsetValue()`

UnsetValue ensures that no value is present for Value, not even an explicit nil
### GetState

`func (o *ApprovalItemDetails) GetState() WorkItemState`

GetState returns the State field if non-nil, zero value otherwise.

### GetStateOk

`func (o *ApprovalItemDetails) GetStateOk() (*WorkItemState, bool)`

GetStateOk returns a tuple with the State field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetState

`func (o *ApprovalItemDetails) SetState(v WorkItemState)`

SetState sets State field to given value.

### HasState

`func (o *ApprovalItemDetails) HasState() bool`

HasState returns a boolean if a field has been set.

### GetReviewerComment

`func (o *ApprovalItemDetails) GetReviewerComment() string`

GetReviewerComment returns the ReviewerComment field if non-nil, zero value otherwise.

### GetReviewerCommentOk

`func (o *ApprovalItemDetails) GetReviewerCommentOk() (*string, bool)`

GetReviewerCommentOk returns a tuple with the ReviewerComment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewerComment

`func (o *ApprovalItemDetails) SetReviewerComment(v string)`

SetReviewerComment sets ReviewerComment field to given value.

### HasReviewerComment

`func (o *ApprovalItemDetails) HasReviewerComment() bool`

HasReviewerComment returns a boolean if a field has been set.

### SetReviewerCommentNil

`func (o *ApprovalItemDetails) SetReviewerCommentNil(b bool)`

 SetReviewerCommentNil sets the value for ReviewerComment to be an explicit nil

### UnsetReviewerComment
`func (o *ApprovalItemDetails) UnsetReviewerComment()`

UnsetReviewerComment ensures that no value is present for ReviewerComment, not even an explicit nil
### GetReviewerCommentDate

`func (o *ApprovalItemDetails) GetReviewerCommentDate() SailPointTime`

GetReviewerCommentDate returns the ReviewerCommentDate field if non-nil, zero value otherwise.

### GetReviewerCommentDateOk

`func (o *ApprovalItemDetails) GetReviewerCommentDateOk() (*SailPointTime, bool)`

GetReviewerCommentDateOk returns a tuple with the ReviewerCommentDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReviewerCommentDate

`func (o *ApprovalItemDetails) SetReviewerCommentDate(v SailPointTime)`

SetReviewerCommentDate sets ReviewerCommentDate field to given value.

### HasReviewerCommentDate

`func (o *ApprovalItemDetails) HasReviewerCommentDate() bool`

HasReviewerCommentDate returns a boolean if a field has been set.

### SetReviewerCommentDateNil

`func (o *ApprovalItemDetails) SetReviewerCommentDateNil(b bool)`

 SetReviewerCommentDateNil sets the value for ReviewerCommentDate to be an explicit nil

### UnsetReviewerCommentDate
`func (o *ApprovalItemDetails) UnsetReviewerCommentDate()`

UnsetReviewerCommentDate ensures that no value is present for ReviewerCommentDate, not even an explicit nil

