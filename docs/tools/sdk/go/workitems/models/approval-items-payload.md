# ApprovalItemsPayload

# ApprovalItemsPayload

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalItemIds** | Pointer to **[]string** | IDs of the approval items to approve or reject. The IDs must belong to the work item in the path. | [optional] 

## Methods

### NewApprovalItemsPayload

`func NewApprovalItemsPayload() *ApprovalItemsPayload`

NewApprovalItemsPayload instantiates a new ApprovalItemsPayload object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalItemsPayloadWithDefaults

`func NewApprovalItemsPayloadWithDefaults() *ApprovalItemsPayload`

NewApprovalItemsPayloadWithDefaults instantiates a new ApprovalItemsPayload object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetApprovalItemIds

`func (o *ApprovalItemsPayload) GetApprovalItemIds() []string`

GetApprovalItemIds returns the ApprovalItemIds field if non-nil, zero value otherwise.

### GetApprovalItemIdsOk

`func (o *ApprovalItemsPayload) GetApprovalItemIdsOk() (*[]string, bool)`

GetApprovalItemIdsOk returns a tuple with the ApprovalItemIds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalItemIds

`func (o *ApprovalItemsPayload) SetApprovalItemIds(v []string)`

SetApprovalItemIds sets ApprovalItemIds field to given value.

### HasApprovalItemIds

`func (o *ApprovalItemsPayload) HasApprovalItemIds() bool`

HasApprovalItemIds returns a boolean if a field has been set.


