# ApprovalStatusDtoApprovalCriteria

# ApprovalStatusDtoApprovalCriteria

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of the approval criteria. | [optional] 
**Approval** | Pointer to [**NullableApprovalStatusDtoApprovalCriteriaApproval**](approval-status-dto-approval-criteria-approval) |  | [optional] 
**Rejection** | Pointer to [**NullableApprovalStatusDtoApprovalCriteriaRejection**](approval-status-dto-approval-criteria-rejection) |  | [optional] 

## Methods

### NewApprovalStatusDtoApprovalCriteria

`func NewApprovalStatusDtoApprovalCriteria() *ApprovalStatusDtoApprovalCriteria`

NewApprovalStatusDtoApprovalCriteria instantiates a new ApprovalStatusDtoApprovalCriteria object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoApprovalCriteriaWithDefaults

`func NewApprovalStatusDtoApprovalCriteriaWithDefaults() *ApprovalStatusDtoApprovalCriteria`

NewApprovalStatusDtoApprovalCriteriaWithDefaults instantiates a new ApprovalStatusDtoApprovalCriteria object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *ApprovalStatusDtoApprovalCriteria) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ApprovalStatusDtoApprovalCriteria) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ApprovalStatusDtoApprovalCriteria) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ApprovalStatusDtoApprovalCriteria) HasType() bool`

HasType returns a boolean if a field has been set.

### GetApproval

`func (o *ApprovalStatusDtoApprovalCriteria) GetApproval() ApprovalStatusDtoApprovalCriteriaApproval`

GetApproval returns the Approval field if non-nil, zero value otherwise.

### GetApprovalOk

`func (o *ApprovalStatusDtoApprovalCriteria) GetApprovalOk() (*ApprovalStatusDtoApprovalCriteriaApproval, bool)`

GetApprovalOk returns a tuple with the Approval field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApproval

`func (o *ApprovalStatusDtoApprovalCriteria) SetApproval(v ApprovalStatusDtoApprovalCriteriaApproval)`

SetApproval sets Approval field to given value.

### HasApproval

`func (o *ApprovalStatusDtoApprovalCriteria) HasApproval() bool`

HasApproval returns a boolean if a field has been set.

### SetApprovalNil

`func (o *ApprovalStatusDtoApprovalCriteria) SetApprovalNil(b bool)`

 SetApprovalNil sets the value for Approval to be an explicit nil

### UnsetApproval
`func (o *ApprovalStatusDtoApprovalCriteria) UnsetApproval()`

UnsetApproval ensures that no value is present for Approval, not even an explicit nil
### GetRejection

`func (o *ApprovalStatusDtoApprovalCriteria) GetRejection() ApprovalStatusDtoApprovalCriteriaRejection`

GetRejection returns the Rejection field if non-nil, zero value otherwise.

### GetRejectionOk

`func (o *ApprovalStatusDtoApprovalCriteria) GetRejectionOk() (*ApprovalStatusDtoApprovalCriteriaRejection, bool)`

GetRejectionOk returns a tuple with the Rejection field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRejection

`func (o *ApprovalStatusDtoApprovalCriteria) SetRejection(v ApprovalStatusDtoApprovalCriteriaRejection)`

SetRejection sets Rejection field to given value.

### HasRejection

`func (o *ApprovalStatusDtoApprovalCriteria) HasRejection() bool`

HasRejection returns a boolean if a field has been set.

### SetRejectionNil

`func (o *ApprovalStatusDtoApprovalCriteria) SetRejectionNil(b bool)`

 SetRejectionNil sets the value for Rejection to be an explicit nil

### UnsetRejection
`func (o *ApprovalStatusDtoApprovalCriteria) UnsetRejection()`

UnsetRejection ensures that no value is present for Rejection, not even an explicit nil

