# ApprovalStatusDtoApproverCommentsInner

# ApprovalStatusDtoApproverCommentsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Comment** | Pointer to **string** | The comment text. | [optional] 
**Author** | Pointer to [**ApprovalStatusDtoApproverCommentsInnerAuthor**](approval-status-dto-approver-comments-inner-author) |  | [optional] 
**CreatedDate** | Pointer to **SailPointTime** | When the comment was added. | [optional] 

## Methods

### NewApprovalStatusDtoApproverCommentsInner

`func NewApprovalStatusDtoApproverCommentsInner() *ApprovalStatusDtoApproverCommentsInner`

NewApprovalStatusDtoApproverCommentsInner instantiates a new ApprovalStatusDtoApproverCommentsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoApproverCommentsInnerWithDefaults

`func NewApprovalStatusDtoApproverCommentsInnerWithDefaults() *ApprovalStatusDtoApproverCommentsInner`

NewApprovalStatusDtoApproverCommentsInnerWithDefaults instantiates a new ApprovalStatusDtoApproverCommentsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetComment

`func (o *ApprovalStatusDtoApproverCommentsInner) GetComment() string`

GetComment returns the Comment field if non-nil, zero value otherwise.

### GetCommentOk

`func (o *ApprovalStatusDtoApproverCommentsInner) GetCommentOk() (*string, bool)`

GetCommentOk returns a tuple with the Comment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComment

`func (o *ApprovalStatusDtoApproverCommentsInner) SetComment(v string)`

SetComment sets Comment field to given value.

### HasComment

`func (o *ApprovalStatusDtoApproverCommentsInner) HasComment() bool`

HasComment returns a boolean if a field has been set.

### GetAuthor

`func (o *ApprovalStatusDtoApproverCommentsInner) GetAuthor() ApprovalStatusDtoApproverCommentsInnerAuthor`

GetAuthor returns the Author field if non-nil, zero value otherwise.

### GetAuthorOk

`func (o *ApprovalStatusDtoApproverCommentsInner) GetAuthorOk() (*ApprovalStatusDtoApproverCommentsInnerAuthor, bool)`

GetAuthorOk returns a tuple with the Author field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthor

`func (o *ApprovalStatusDtoApproverCommentsInner) SetAuthor(v ApprovalStatusDtoApproverCommentsInnerAuthor)`

SetAuthor sets Author field to given value.

### HasAuthor

`func (o *ApprovalStatusDtoApproverCommentsInner) HasAuthor() bool`

HasAuthor returns a boolean if a field has been set.

### GetCreatedDate

`func (o *ApprovalStatusDtoApproverCommentsInner) GetCreatedDate() SailPointTime`

GetCreatedDate returns the CreatedDate field if non-nil, zero value otherwise.

### GetCreatedDateOk

`func (o *ApprovalStatusDtoApproverCommentsInner) GetCreatedDateOk() (*SailPointTime, bool)`

GetCreatedDateOk returns a tuple with the CreatedDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedDate

`func (o *ApprovalStatusDtoApproverCommentsInner) SetCreatedDate(v SailPointTime)`

SetCreatedDate sets CreatedDate field to given value.

### HasCreatedDate

`func (o *ApprovalStatusDtoApproverCommentsInner) HasCreatedDate() bool`

HasCreatedDate returns a boolean if a field has been set.


