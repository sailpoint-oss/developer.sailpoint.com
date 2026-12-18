# ApprovalConfigTeamsConfig

# ApprovalConfigTeamsConfig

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

### NewApprovalConfigTeamsConfig

`func NewApprovalConfigTeamsConfig() *ApprovalConfigTeamsConfig`

NewApprovalConfigTeamsConfig instantiates a new ApprovalConfigTeamsConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalConfigTeamsConfigWithDefaults

`func NewApprovalConfigTeamsConfigWithDefaults() *ApprovalConfigTeamsConfig`

NewApprovalConfigTeamsConfigWithDefaults instantiates a new ApprovalConfigTeamsConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAssignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetAssignedTemplateKey() string`

GetAssignedTemplateKey returns the AssignedTemplateKey field if non-nil, zero value otherwise.

### GetAssignedTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetAssignedTemplateKeyOk() (*string, bool)`

GetAssignedTemplateKeyOk returns a tuple with the AssignedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAssignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetAssignedTemplateKey(v string)`

SetAssignedTemplateKey sets AssignedTemplateKey field to given value.

### HasAssignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasAssignedTemplateKey() bool`

HasAssignedTemplateKey returns a boolean if a field has been set.

### SetAssignedTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetAssignedTemplateKeyNil(b bool)`

 SetAssignedTemplateKeyNil sets the value for AssignedTemplateKey to be an explicit nil

### UnsetAssignedTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetAssignedTemplateKey()`

UnsetAssignedTemplateKey ensures that no value is present for AssignedTemplateKey, not even an explicit nil
### GetRequesterCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetRequesterCompletedTemplateKey() string`

GetRequesterCompletedTemplateKey returns the RequesterCompletedTemplateKey field if non-nil, zero value otherwise.

### GetRequesterCompletedTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetRequesterCompletedTemplateKeyOk() (*string, bool)`

GetRequesterCompletedTemplateKeyOk returns a tuple with the RequesterCompletedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesterCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetRequesterCompletedTemplateKey(v string)`

SetRequesterCompletedTemplateKey sets RequesterCompletedTemplateKey field to given value.

### HasRequesterCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasRequesterCompletedTemplateKey() bool`

HasRequesterCompletedTemplateKey returns a boolean if a field has been set.

### SetRequesterCompletedTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetRequesterCompletedTemplateKeyNil(b bool)`

 SetRequesterCompletedTemplateKeyNil sets the value for RequesterCompletedTemplateKey to be an explicit nil

### UnsetRequesterCompletedTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetRequesterCompletedTemplateKey()`

UnsetRequesterCompletedTemplateKey ensures that no value is present for RequesterCompletedTemplateKey, not even an explicit nil
### GetRequesteeCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetRequesteeCompletedTemplateKey() string`

GetRequesteeCompletedTemplateKey returns the RequesteeCompletedTemplateKey field if non-nil, zero value otherwise.

### GetRequesteeCompletedTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetRequesteeCompletedTemplateKeyOk() (*string, bool)`

GetRequesteeCompletedTemplateKeyOk returns a tuple with the RequesteeCompletedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesteeCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetRequesteeCompletedTemplateKey(v string)`

SetRequesteeCompletedTemplateKey sets RequesteeCompletedTemplateKey field to given value.

### HasRequesteeCompletedTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasRequesteeCompletedTemplateKey() bool`

HasRequesteeCompletedTemplateKey returns a boolean if a field has been set.

### SetRequesteeCompletedTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetRequesteeCompletedTemplateKeyNil(b bool)`

 SetRequesteeCompletedTemplateKeyNil sets the value for RequesteeCompletedTemplateKey to be an explicit nil

### UnsetRequesteeCompletedTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetRequesteeCompletedTemplateKey()`

UnsetRequesteeCompletedTemplateKey ensures that no value is present for RequesteeCompletedTemplateKey, not even an explicit nil
### GetCommentedTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetCommentedTemplateKey() string`

GetCommentedTemplateKey returns the CommentedTemplateKey field if non-nil, zero value otherwise.

### GetCommentedTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetCommentedTemplateKeyOk() (*string, bool)`

GetCommentedTemplateKeyOk returns a tuple with the CommentedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCommentedTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetCommentedTemplateKey(v string)`

SetCommentedTemplateKey sets CommentedTemplateKey field to given value.

### HasCommentedTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasCommentedTemplateKey() bool`

HasCommentedTemplateKey returns a boolean if a field has been set.

### SetCommentedTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetCommentedTemplateKeyNil(b bool)`

 SetCommentedTemplateKeyNil sets the value for CommentedTemplateKey to be an explicit nil

### UnsetCommentedTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetCommentedTemplateKey()`

UnsetCommentedTemplateKey ensures that no value is present for CommentedTemplateKey, not even an explicit nil
### GetReassignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetReassignedTemplateKey() string`

GetReassignedTemplateKey returns the ReassignedTemplateKey field if non-nil, zero value otherwise.

### GetReassignedTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetReassignedTemplateKeyOk() (*string, bool)`

GetReassignedTemplateKeyOk returns a tuple with the ReassignedTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReassignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetReassignedTemplateKey(v string)`

SetReassignedTemplateKey sets ReassignedTemplateKey field to given value.

### HasReassignedTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasReassignedTemplateKey() bool`

HasReassignedTemplateKey returns a boolean if a field has been set.

### SetReassignedTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetReassignedTemplateKeyNil(b bool)`

 SetReassignedTemplateKeyNil sets the value for ReassignedTemplateKey to be an explicit nil

### UnsetReassignedTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetReassignedTemplateKey()`

UnsetReassignedTemplateKey ensures that no value is present for ReassignedTemplateKey, not even an explicit nil
### GetReminderTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetReminderTemplateKey() string`

GetReminderTemplateKey returns the ReminderTemplateKey field if non-nil, zero value otherwise.

### GetReminderTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetReminderTemplateKeyOk() (*string, bool)`

GetReminderTemplateKeyOk returns a tuple with the ReminderTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReminderTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetReminderTemplateKey(v string)`

SetReminderTemplateKey sets ReminderTemplateKey field to given value.

### HasReminderTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasReminderTemplateKey() bool`

HasReminderTemplateKey returns a boolean if a field has been set.

### SetReminderTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetReminderTemplateKeyNil(b bool)`

 SetReminderTemplateKeyNil sets the value for ReminderTemplateKey to be an explicit nil

### UnsetReminderTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetReminderTemplateKey()`

UnsetReminderTemplateKey ensures that no value is present for ReminderTemplateKey, not even an explicit nil
### GetApproverEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetApproverEscalationTemplateKey() string`

GetApproverEscalationTemplateKey returns the ApproverEscalationTemplateKey field if non-nil, zero value otherwise.

### GetApproverEscalationTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetApproverEscalationTemplateKeyOk() (*string, bool)`

GetApproverEscalationTemplateKeyOk returns a tuple with the ApproverEscalationTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApproverEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetApproverEscalationTemplateKey(v string)`

SetApproverEscalationTemplateKey sets ApproverEscalationTemplateKey field to given value.

### HasApproverEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasApproverEscalationTemplateKey() bool`

HasApproverEscalationTemplateKey returns a boolean if a field has been set.

### SetApproverEscalationTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetApproverEscalationTemplateKeyNil(b bool)`

 SetApproverEscalationTemplateKeyNil sets the value for ApproverEscalationTemplateKey to be an explicit nil

### UnsetApproverEscalationTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetApproverEscalationTemplateKey()`

UnsetApproverEscalationTemplateKey ensures that no value is present for ApproverEscalationTemplateKey, not even an explicit nil
### GetRequesterEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetRequesterEscalationTemplateKey() string`

GetRequesterEscalationTemplateKey returns the RequesterEscalationTemplateKey field if non-nil, zero value otherwise.

### GetRequesterEscalationTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetRequesterEscalationTemplateKeyOk() (*string, bool)`

GetRequesterEscalationTemplateKeyOk returns a tuple with the RequesterEscalationTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequesterEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetRequesterEscalationTemplateKey(v string)`

SetRequesterEscalationTemplateKey sets RequesterEscalationTemplateKey field to given value.

### HasRequesterEscalationTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasRequesterEscalationTemplateKey() bool`

HasRequesterEscalationTemplateKey returns a boolean if a field has been set.

### SetRequesterEscalationTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetRequesterEscalationTemplateKeyNil(b bool)`

 SetRequesterEscalationTemplateKeyNil sets the value for RequesterEscalationTemplateKey to be an explicit nil

### UnsetRequesterEscalationTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetRequesterEscalationTemplateKey()`

UnsetRequesterEscalationTemplateKey ensures that no value is present for RequesterEscalationTemplateKey, not even an explicit nil
### GetTimeoutTemplateKey

`func (o *ApprovalConfigTeamsConfig) GetTimeoutTemplateKey() string`

GetTimeoutTemplateKey returns the TimeoutTemplateKey field if non-nil, zero value otherwise.

### GetTimeoutTemplateKeyOk

`func (o *ApprovalConfigTeamsConfig) GetTimeoutTemplateKeyOk() (*string, bool)`

GetTimeoutTemplateKeyOk returns a tuple with the TimeoutTemplateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimeoutTemplateKey

`func (o *ApprovalConfigTeamsConfig) SetTimeoutTemplateKey(v string)`

SetTimeoutTemplateKey sets TimeoutTemplateKey field to given value.

### HasTimeoutTemplateKey

`func (o *ApprovalConfigTeamsConfig) HasTimeoutTemplateKey() bool`

HasTimeoutTemplateKey returns a boolean if a field has been set.

### SetTimeoutTemplateKeyNil

`func (o *ApprovalConfigTeamsConfig) SetTimeoutTemplateKeyNil(b bool)`

 SetTimeoutTemplateKeyNil sets the value for TimeoutTemplateKey to be an explicit nil

### UnsetTimeoutTemplateKey
`func (o *ApprovalConfigTeamsConfig) UnsetTimeoutTemplateKey()`

UnsetTimeoutTemplateKey ensures that no value is present for TimeoutTemplateKey, not even an explicit nil

