# BulkRejectRequestDTO

# BulkRejectRequestDTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalIds** | **[]string** | Array of Approval IDs (UUIDs) to be bulk rejected. At least one ID is required (400 otherwise). | 
**Comment** | **string** | Comment to include with the bulk reject request. Required; an empty or blank comment is rejected with 400. | 

## Methods

### NewBulkRejectRequestDTO

`func NewBulkRejectRequestDTO(approvalIds []string, comment string, ) *BulkRejectRequestDTO`

NewBulkRejectRequestDTO instantiates a new BulkRejectRequestDTO object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewBulkRejectRequestDTOWithDefaults

`func NewBulkRejectRequestDTOWithDefaults() *BulkRejectRequestDTO`

NewBulkRejectRequestDTOWithDefaults instantiates a new BulkRejectRequestDTO object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetApprovalIds

`func (o *BulkRejectRequestDTO) GetApprovalIds() []string`

GetApprovalIds returns the ApprovalIds field if non-nil, zero value otherwise.

### GetApprovalIdsOk

`func (o *BulkRejectRequestDTO) GetApprovalIdsOk() (*[]string, bool)`

GetApprovalIdsOk returns a tuple with the ApprovalIds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalIds

`func (o *BulkRejectRequestDTO) SetApprovalIds(v []string)`

SetApprovalIds sets ApprovalIds field to given value.


### GetComment

`func (o *BulkRejectRequestDTO) GetComment() string`

GetComment returns the Comment field if non-nil, zero value otherwise.

### GetCommentOk

`func (o *BulkRejectRequestDTO) GetCommentOk() (*string, bool)`

GetCommentOk returns a tuple with the Comment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComment

`func (o *BulkRejectRequestDTO) SetComment(v string)`

SetComment sets Comment field to given value.



