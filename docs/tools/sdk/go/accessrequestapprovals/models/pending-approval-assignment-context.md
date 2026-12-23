# PendingApprovalAssignmentContext

# PendingApprovalAssignmentContext

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Requested** | Pointer to [**NullableAccessRequestContext**](access-request-context) |  | [optional] 
**Matched** | Pointer to **[]map[string]interface\{\}** | Role and dimension matches that the context attributes produced. | [optional] 
**ComputedDate** | Pointer to **NullableString** | When the assignment context was evaluated. | [optional] 

## Methods

### NewPendingApprovalAssignmentContext

`func NewPendingApprovalAssignmentContext() *PendingApprovalAssignmentContext`

NewPendingApprovalAssignmentContext instantiates a new PendingApprovalAssignmentContext object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewPendingApprovalAssignmentContextWithDefaults

`func NewPendingApprovalAssignmentContextWithDefaults() *PendingApprovalAssignmentContext`

NewPendingApprovalAssignmentContextWithDefaults instantiates a new PendingApprovalAssignmentContext object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetRequested

`func (o *PendingApprovalAssignmentContext) GetRequested() AccessRequestContext`

GetRequested returns the Requested field if non-nil, zero value otherwise.

### GetRequestedOk

`func (o *PendingApprovalAssignmentContext) GetRequestedOk() (*AccessRequestContext, bool)`

GetRequestedOk returns a tuple with the Requested field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequested

`func (o *PendingApprovalAssignmentContext) SetRequested(v AccessRequestContext)`

SetRequested sets Requested field to given value.

### HasRequested

`func (o *PendingApprovalAssignmentContext) HasRequested() bool`

HasRequested returns a boolean if a field has been set.

### SetRequestedNil

`func (o *PendingApprovalAssignmentContext) SetRequestedNil(b bool)`

 SetRequestedNil sets the value for Requested to be an explicit nil

### UnsetRequested
`func (o *PendingApprovalAssignmentContext) UnsetRequested()`

UnsetRequested ensures that no value is present for Requested, not even an explicit nil
### GetMatched

`func (o *PendingApprovalAssignmentContext) GetMatched() []map[string]interface{}`

GetMatched returns the Matched field if non-nil, zero value otherwise.

### GetMatchedOk

`func (o *PendingApprovalAssignmentContext) GetMatchedOk() (*[]map[string]interface{}, bool)`

GetMatchedOk returns a tuple with the Matched field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMatched

`func (o *PendingApprovalAssignmentContext) SetMatched(v []map[string]interface{})`

SetMatched sets Matched field to given value.

### HasMatched

`func (o *PendingApprovalAssignmentContext) HasMatched() bool`

HasMatched returns a boolean if a field has been set.

### SetMatchedNil

`func (o *PendingApprovalAssignmentContext) SetMatchedNil(b bool)`

 SetMatchedNil sets the value for Matched to be an explicit nil

### UnsetMatched
`func (o *PendingApprovalAssignmentContext) UnsetMatched()`

UnsetMatched ensures that no value is present for Matched, not even an explicit nil
### GetComputedDate

`func (o *PendingApprovalAssignmentContext) GetComputedDate() string`

GetComputedDate returns the ComputedDate field if non-nil, zero value otherwise.

### GetComputedDateOk

`func (o *PendingApprovalAssignmentContext) GetComputedDateOk() (*string, bool)`

GetComputedDateOk returns a tuple with the ComputedDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComputedDate

`func (o *PendingApprovalAssignmentContext) SetComputedDate(v string)`

SetComputedDate sets ComputedDate field to given value.

### HasComputedDate

`func (o *PendingApprovalAssignmentContext) HasComputedDate() bool`

HasComputedDate returns a boolean if a field has been set.

### SetComputedDateNil

`func (o *PendingApprovalAssignmentContext) SetComputedDateNil(b bool)`

 SetComputedDateNil sets the value for ComputedDate to be an explicit nil

### UnsetComputedDate
`func (o *PendingApprovalAssignmentContext) UnsetComputedDate()`

UnsetComputedDate ensures that no value is present for ComputedDate, not even an explicit nil

