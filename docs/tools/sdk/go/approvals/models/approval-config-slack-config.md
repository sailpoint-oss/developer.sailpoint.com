# ApprovalConfigSlackConfig

# ApprovalConfigSlackConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AssignedTemplateKey** | Pointer to **NullableString** | Template key used to notify assigned approvers that a request is waiting for their review. | [optional] 
**RequesterCompletedTemplateKey** | Pointer to **NullableString** | Template key used to notify the requester that their request has been approved, rejected, cancelled, or expired. | [optional] 
**RequesteeCompletedTemplateKey** | Pointer to **NullableString** | Template key used to notify the requestee that their request has been approved, rejected, cancelled, or expired. | [optional] 
**CommentedTemplateKey** | Pointer to **NullableString** | Template key used to notify approvers, requester and requestees that another user has commented on the approval request. | [optional] 
**ReassignedTemplateKey** | Pointer to **NullableString** | Template key used to notify a newly assigned approver that the request has been reassigned to them. | [optional] 
**ReminderTemplateKey** | Pointer to **NullableString** | Template key used to remind assigned approvers that a request is still pending their review. | [optional] 
**ApproverEscalationTemplateKey** | Pointer to **NullableString** | Template key used to notify newly assigned approvers that a request has been escalated to them. | [optional] 
**RequesterEscalationTemplateKey** | Pointer to **NullableString** | Template key used to notify the requester that their request has been escalated to new approvers. | [optional] 
**TimeoutTemplateKey** | Pointer to **NullableString** | Template key used to notify approvers, requester and requestees that the pending request has timed out. | [optional] 

## Methods

### NewApprovalConfigSlackConfig

`func NewApprovalConfigSlackConfig() *ApprovalConfigSlackConfig`

NewApprovalConfigSlackConfig instantiates a new ApprovalConfigSlackConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalConfigSlackConfigWithDefaults

`func NewApprovalConfigSlackConfigWithDefaults() *ApprovalConfigSlackConfig`

NewApprovalConfigSlackConfigWithDefaults instantiates a new ApprovalConfigSlackConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAssignedTemplateKey

`func (o *ApprovalConfigSlackConfig) GetAssignedTemplateKey() string`

GetAssignedTemplateKey returns the AssignedTemplateKey field if non-nil, zero value otherwise.

### GetAssignedTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetAssignedTemplateKeyOk() (*string, bool)`

GetAssignedTemplateKeyOk returns a tuple with the AssignedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAssignedTemplateKey

`func (o *ApprovalConfigSlackConfig) SetAssignedTemplateKey(v string)`

SetAssignedTemplateKey sets AssignedTemplateKey field to given value.

### HasAssignedTemplateKey

`func (o *ApprovalConfigSlackConfig) HasAssignedTemplateKey() bool`

HasAssignedTemplateKey returns a boolean if a field has been set.

### SetAssignedTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetAssignedTemplateKeyNil(b bool)`

 SetAssignedTemplateKeyNil sets the value for AssignedTemplateKey to be an explicit nil

### UnsetAssignedTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetAssignedTemplateKey()`

UnsetAssignedTemplateKey ensures that no value is present for AssignedTemplateKey, not even an explicit nil
### GetRequesterCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) GetRequesterCompletedTemplateKey() string`

GetRequesterCompletedTemplateKey returns the RequesterCompletedTemplateKey field if non-nil, zero value otherwise.

### GetRequesterCompletedTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetRequesterCompletedTemplateKeyOk() (*string, bool)`

GetRequesterCompletedTemplateKeyOk returns a tuple with the RequesterCompletedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesterCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) SetRequesterCompletedTemplateKey(v string)`

SetRequesterCompletedTemplateKey sets RequesterCompletedTemplateKey field to given value.

### HasRequesterCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) HasRequesterCompletedTemplateKey() bool`

HasRequesterCompletedTemplateKey returns a boolean if a field has been set.

### SetRequesterCompletedTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetRequesterCompletedTemplateKeyNil(b bool)`

 SetRequesterCompletedTemplateKeyNil sets the value for RequesterCompletedTemplateKey to be an explicit nil

### UnsetRequesterCompletedTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetRequesterCompletedTemplateKey()`

UnsetRequesterCompletedTemplateKey ensures that no value is present for RequesterCompletedTemplateKey, not even an explicit nil
### GetRequesteeCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) GetRequesteeCompletedTemplateKey() string`

GetRequesteeCompletedTemplateKey returns the RequesteeCompletedTemplateKey field if non-nil, zero value otherwise.

### GetRequesteeCompletedTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetRequesteeCompletedTemplateKeyOk() (*string, bool)`

GetRequesteeCompletedTemplateKeyOk returns a tuple with the RequesteeCompletedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesteeCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) SetRequesteeCompletedTemplateKey(v string)`

SetRequesteeCompletedTemplateKey sets RequesteeCompletedTemplateKey field to given value.

### HasRequesteeCompletedTemplateKey

`func (o *ApprovalConfigSlackConfig) HasRequesteeCompletedTemplateKey() bool`

HasRequesteeCompletedTemplateKey returns a boolean if a field has been set.

### SetRequesteeCompletedTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetRequesteeCompletedTemplateKeyNil(b bool)`

 SetRequesteeCompletedTemplateKeyNil sets the value for RequesteeCompletedTemplateKey to be an explicit nil

### UnsetRequesteeCompletedTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetRequesteeCompletedTemplateKey()`

UnsetRequesteeCompletedTemplateKey ensures that no value is present for RequesteeCompletedTemplateKey, not even an explicit nil
### GetCommentedTemplateKey

`func (o *ApprovalConfigSlackConfig) GetCommentedTemplateKey() string`

GetCommentedTemplateKey returns the CommentedTemplateKey field if non-nil, zero value otherwise.

### GetCommentedTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetCommentedTemplateKeyOk() (*string, bool)`

GetCommentedTemplateKeyOk returns a tuple with the CommentedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCommentedTemplateKey

`func (o *ApprovalConfigSlackConfig) SetCommentedTemplateKey(v string)`

SetCommentedTemplateKey sets CommentedTemplateKey field to given value.

### HasCommentedTemplateKey

`func (o *ApprovalConfigSlackConfig) HasCommentedTemplateKey() bool`

HasCommentedTemplateKey returns a boolean if a field has been set.

### SetCommentedTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetCommentedTemplateKeyNil(b bool)`

 SetCommentedTemplateKeyNil sets the value for CommentedTemplateKey to be an explicit nil

### UnsetCommentedTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetCommentedTemplateKey()`

UnsetCommentedTemplateKey ensures that no value is present for CommentedTemplateKey, not even an explicit nil
### GetReassignedTemplateKey

`func (o *ApprovalConfigSlackConfig) GetReassignedTemplateKey() string`

GetReassignedTemplateKey returns the ReassignedTemplateKey field if non-nil, zero value otherwise.

### GetReassignedTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetReassignedTemplateKeyOk() (*string, bool)`

GetReassignedTemplateKeyOk returns a tuple with the ReassignedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedTemplateKey

`func (o *ApprovalConfigSlackConfig) SetReassignedTemplateKey(v string)`

SetReassignedTemplateKey sets ReassignedTemplateKey field to given value.

### HasReassignedTemplateKey

`func (o *ApprovalConfigSlackConfig) HasReassignedTemplateKey() bool`

HasReassignedTemplateKey returns a boolean if a field has been set.

### SetReassignedTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetReassignedTemplateKeyNil(b bool)`

 SetReassignedTemplateKeyNil sets the value for ReassignedTemplateKey to be an explicit nil

### UnsetReassignedTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetReassignedTemplateKey()`

UnsetReassignedTemplateKey ensures that no value is present for ReassignedTemplateKey, not even an explicit nil
### GetReminderTemplateKey

`func (o *ApprovalConfigSlackConfig) GetReminderTemplateKey() string`

GetReminderTemplateKey returns the ReminderTemplateKey field if non-nil, zero value otherwise.

### GetReminderTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetReminderTemplateKeyOk() (*string, bool)`

GetReminderTemplateKeyOk returns a tuple with the ReminderTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReminderTemplateKey

`func (o *ApprovalConfigSlackConfig) SetReminderTemplateKey(v string)`

SetReminderTemplateKey sets ReminderTemplateKey field to given value.

### HasReminderTemplateKey

`func (o *ApprovalConfigSlackConfig) HasReminderTemplateKey() bool`

HasReminderTemplateKey returns a boolean if a field has been set.

### SetReminderTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetReminderTemplateKeyNil(b bool)`

 SetReminderTemplateKeyNil sets the value for ReminderTemplateKey to be an explicit nil

### UnsetReminderTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetReminderTemplateKey()`

UnsetReminderTemplateKey ensures that no value is present for ReminderTemplateKey, not even an explicit nil
### GetApproverEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) GetApproverEscalationTemplateKey() string`

GetApproverEscalationTemplateKey returns the ApproverEscalationTemplateKey field if non-nil, zero value otherwise.

### GetApproverEscalationTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetApproverEscalationTemplateKeyOk() (*string, bool)`

GetApproverEscalationTemplateKeyOk returns a tuple with the ApproverEscalationTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApproverEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) SetApproverEscalationTemplateKey(v string)`

SetApproverEscalationTemplateKey sets ApproverEscalationTemplateKey field to given value.

### HasApproverEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) HasApproverEscalationTemplateKey() bool`

HasApproverEscalationTemplateKey returns a boolean if a field has been set.

### SetApproverEscalationTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetApproverEscalationTemplateKeyNil(b bool)`

 SetApproverEscalationTemplateKeyNil sets the value for ApproverEscalationTemplateKey to be an explicit nil

### UnsetApproverEscalationTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetApproverEscalationTemplateKey()`

UnsetApproverEscalationTemplateKey ensures that no value is present for ApproverEscalationTemplateKey, not even an explicit nil
### GetRequesterEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) GetRequesterEscalationTemplateKey() string`

GetRequesterEscalationTemplateKey returns the RequesterEscalationTemplateKey field if non-nil, zero value otherwise.

### GetRequesterEscalationTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetRequesterEscalationTemplateKeyOk() (*string, bool)`

GetRequesterEscalationTemplateKeyOk returns a tuple with the RequesterEscalationTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesterEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) SetRequesterEscalationTemplateKey(v string)`

SetRequesterEscalationTemplateKey sets RequesterEscalationTemplateKey field to given value.

### HasRequesterEscalationTemplateKey

`func (o *ApprovalConfigSlackConfig) HasRequesterEscalationTemplateKey() bool`

HasRequesterEscalationTemplateKey returns a boolean if a field has been set.

### SetRequesterEscalationTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetRequesterEscalationTemplateKeyNil(b bool)`

 SetRequesterEscalationTemplateKeyNil sets the value for RequesterEscalationTemplateKey to be an explicit nil

### UnsetRequesterEscalationTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetRequesterEscalationTemplateKey()`

UnsetRequesterEscalationTemplateKey ensures that no value is present for RequesterEscalationTemplateKey, not even an explicit nil
### GetTimeoutTemplateKey

`func (o *ApprovalConfigSlackConfig) GetTimeoutTemplateKey() string`

GetTimeoutTemplateKey returns the TimeoutTemplateKey field if non-nil, zero value otherwise.

### GetTimeoutTemplateKeyOk

`func (o *ApprovalConfigSlackConfig) GetTimeoutTemplateKeyOk() (*string, bool)`

GetTimeoutTemplateKeyOk returns a tuple with the TimeoutTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimeoutTemplateKey

`func (o *ApprovalConfigSlackConfig) SetTimeoutTemplateKey(v string)`

SetTimeoutTemplateKey sets TimeoutTemplateKey field to given value.

### HasTimeoutTemplateKey

`func (o *ApprovalConfigSlackConfig) HasTimeoutTemplateKey() bool`

HasTimeoutTemplateKey returns a boolean if a field has been set.

### SetTimeoutTemplateKeyNil

`func (o *ApprovalConfigSlackConfig) SetTimeoutTemplateKeyNil(b bool)`

 SetTimeoutTemplateKeyNil sets the value for TimeoutTemplateKey to be an explicit nil

### UnsetTimeoutTemplateKey
`func (o *ApprovalConfigSlackConfig) UnsetTimeoutTemplateKey()`

UnsetTimeoutTemplateKey ensures that no value is present for TimeoutTemplateKey, not even an explicit nil

