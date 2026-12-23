# ApprovalConfig

# ApprovalConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | ID of the object that this configuration applies to. It depends on `scope`: the approval ID, the domain object ID (role, access profile, entitlement or other object), the approval type, or the tenant ID. Returned in lower case. | [optional] 
**Scope** | Pointer to **string** | Level that this configuration applies to. Configurations put with scope ROLE, ACCESS_PROFILE or ENTITLEMENT are stored and returned as DOMAIN_OBJECT. | [optional] 
**ReminderConfig** | Pointer to [**NullableApprovalConfigReminderConfig**](approval-config-reminder-config) |  | [optional] 
**EscalationConfig** | Pointer to [**NullableApprovalConfigEscalationConfig**](approval-config-escalation-config) |  | [optional] 
**TimeoutConfig** | Pointer to [**NullableApprovalConfigTimeoutConfig**](approval-config-timeout-config) |  | [optional] 
**CronTimezone** | Pointer to [**NullableApprovalConfigCronTimezone**](approval-config-cron-timezone) |  | [optional] 
**SerialChain** | Pointer to [**[]ApprovalConfigSerialChainInner**](approval-config-serial-chain-inner) | If the approval request has an approvalCriteria of SERIAL this chain will be used to determine the assignment order. | [optional] 
**RequiresComment** | Pointer to **NullableString** | Determines whether a comment is required when approving or rejecting the approval request. | [optional] 
**FallbackApprover** | Pointer to [**NullableApprovalConfigFallbackApprover**](approval-config-fallback-approver) |  | [optional] 
**MachineIdentityManagerAssignment** | Pointer to **NullableString** | Specifies how to treat the identity type \"MANAGER_OF\" when the requestee is a machine identity. If it is not set, the default is MANAGER_OF_REQUESTER. | [optional] 
**CircumventApprovalProcess** | Pointer to **NullableBool** | When true, all approvals will be created with the status \"PASSED\" effectively skipping the approval process. Note this field should only be used for Machine Account or Machine related approvals. | [optional] [default to false]
**AutoApprove** | Pointer to **NullableString** | OFF will prevent the approval request from being assigned to the requester or requestee by assigning it to their manager instead. DIRECT when the requester != requestee this will cause steps assigned directly to the requester to be auto-approved. INDIRECT when the requester != requestee this will cause steps assigned to the requester or a group containing the requester to be auto-approved. SELF_REQUEST will cause steps assigned to the requester or a group containing the requester to be auto-approved whether or not the requester is the same as the requestee. This field will only be effective if requestedTarget.reauthRequired is set to false, otherwise the approval will have to be manually approved. | [optional] 
**EmailConfig** | Pointer to [**NullableApprovalConfigEmailConfig**](approval-config-email-config) |  | [optional] 
**TeamsConfig** | Pointer to [**NullableApprovalConfigTeamsConfig**](approval-config-teams-config) |  | [optional] 
**SlackConfig** | Pointer to [**NullableApprovalConfigSlackConfig**](approval-config-slack-config) |  | [optional] 

## Methods

### NewApprovalConfig

`func NewApprovalConfig() *ApprovalConfig`

NewApprovalConfig instantiates a new ApprovalConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalConfigWithDefaults

`func NewApprovalConfigWithDefaults() *ApprovalConfig`

NewApprovalConfigWithDefaults instantiates a new ApprovalConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ApprovalConfig) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ApprovalConfig) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ApprovalConfig) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ApprovalConfig) HasId() bool`

HasId returns a boolean if a field has been set.

### GetScope

`func (o *ApprovalConfig) GetScope() string`

GetScope returns the Scope field if non-nil, zero value otherwise.

### GetScopeOk

`func (o *ApprovalConfig) GetScopeOk() (*string, bool)`

GetScopeOk returns a tuple with the Scope field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScope

`func (o *ApprovalConfig) SetScope(v string)`

SetScope sets Scope field to given value.

### HasScope

`func (o *ApprovalConfig) HasScope() bool`

HasScope returns a boolean if a field has been set.

### GetReminderConfig

`func (o *ApprovalConfig) GetReminderConfig() ApprovalConfigReminderConfig`

GetReminderConfig returns the ReminderConfig field if non-nil, zero value otherwise.

### GetReminderConfigOk

`func (o *ApprovalConfig) GetReminderConfigOk() (*ApprovalConfigReminderConfig, bool)`

GetReminderConfigOk returns a tuple with the ReminderConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReminderConfig

`func (o *ApprovalConfig) SetReminderConfig(v ApprovalConfigReminderConfig)`

SetReminderConfig sets ReminderConfig field to given value.

### HasReminderConfig

`func (o *ApprovalConfig) HasReminderConfig() bool`

HasReminderConfig returns a boolean if a field has been set.

### SetReminderConfigNil

`func (o *ApprovalConfig) SetReminderConfigNil(b bool)`

 SetReminderConfigNil sets the value for ReminderConfig to be an explicit nil

### UnsetReminderConfig
`func (o *ApprovalConfig) UnsetReminderConfig()`

UnsetReminderConfig ensures that no value is present for ReminderConfig, not even an explicit nil
### GetEscalationConfig

`func (o *ApprovalConfig) GetEscalationConfig() ApprovalConfigEscalationConfig`

GetEscalationConfig returns the EscalationConfig field if non-nil, zero value otherwise.

### GetEscalationConfigOk

`func (o *ApprovalConfig) GetEscalationConfigOk() (*ApprovalConfigEscalationConfig, bool)`

GetEscalationConfigOk returns a tuple with the EscalationConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEscalationConfig

`func (o *ApprovalConfig) SetEscalationConfig(v ApprovalConfigEscalationConfig)`

SetEscalationConfig sets EscalationConfig field to given value.

### HasEscalationConfig

`func (o *ApprovalConfig) HasEscalationConfig() bool`

HasEscalationConfig returns a boolean if a field has been set.

### SetEscalationConfigNil

`func (o *ApprovalConfig) SetEscalationConfigNil(b bool)`

 SetEscalationConfigNil sets the value for EscalationConfig to be an explicit nil

### UnsetEscalationConfig
`func (o *ApprovalConfig) UnsetEscalationConfig()`

UnsetEscalationConfig ensures that no value is present for EscalationConfig, not even an explicit nil
### GetTimeoutConfig

`func (o *ApprovalConfig) GetTimeoutConfig() ApprovalConfigTimeoutConfig`

GetTimeoutConfig returns the TimeoutConfig field if non-nil, zero value otherwise.

### GetTimeoutConfigOk

`func (o *ApprovalConfig) GetTimeoutConfigOk() (*ApprovalConfigTimeoutConfig, bool)`

GetTimeoutConfigOk returns a tuple with the TimeoutConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimeoutConfig

`func (o *ApprovalConfig) SetTimeoutConfig(v ApprovalConfigTimeoutConfig)`

SetTimeoutConfig sets TimeoutConfig field to given value.

### HasTimeoutConfig

`func (o *ApprovalConfig) HasTimeoutConfig() bool`

HasTimeoutConfig returns a boolean if a field has been set.

### SetTimeoutConfigNil

`func (o *ApprovalConfig) SetTimeoutConfigNil(b bool)`

 SetTimeoutConfigNil sets the value for TimeoutConfig to be an explicit nil

### UnsetTimeoutConfig
`func (o *ApprovalConfig) UnsetTimeoutConfig()`

UnsetTimeoutConfig ensures that no value is present for TimeoutConfig, not even an explicit nil
### GetCronTimezone

`func (o *ApprovalConfig) GetCronTimezone() ApprovalConfigCronTimezone`

GetCronTimezone returns the CronTimezone field if non-nil, zero value otherwise.

### GetCronTimezoneOk

`func (o *ApprovalConfig) GetCronTimezoneOk() (*ApprovalConfigCronTimezone, bool)`

GetCronTimezoneOk returns a tuple with the CronTimezone field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCronTimezone

`func (o *ApprovalConfig) SetCronTimezone(v ApprovalConfigCronTimezone)`

SetCronTimezone sets CronTimezone field to given value.

### HasCronTimezone

`func (o *ApprovalConfig) HasCronTimezone() bool`

HasCronTimezone returns a boolean if a field has been set.

### SetCronTimezoneNil

`func (o *ApprovalConfig) SetCronTimezoneNil(b bool)`

 SetCronTimezoneNil sets the value for CronTimezone to be an explicit nil

### UnsetCronTimezone
`func (o *ApprovalConfig) UnsetCronTimezone()`

UnsetCronTimezone ensures that no value is present for CronTimezone, not even an explicit nil
### GetSerialChain

`func (o *ApprovalConfig) GetSerialChain() []ApprovalConfigSerialChainInner`

GetSerialChain returns the SerialChain field if non-nil, zero value otherwise.

### GetSerialChainOk

`func (o *ApprovalConfig) GetSerialChainOk() (*[]ApprovalConfigSerialChainInner, bool)`

GetSerialChainOk returns a tuple with the SerialChain field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSerialChain

`func (o *ApprovalConfig) SetSerialChain(v []ApprovalConfigSerialChainInner)`

SetSerialChain sets SerialChain field to given value.

### HasSerialChain

`func (o *ApprovalConfig) HasSerialChain() bool`

HasSerialChain returns a boolean if a field has been set.

### SetSerialChainNil

`func (o *ApprovalConfig) SetSerialChainNil(b bool)`

 SetSerialChainNil sets the value for SerialChain to be an explicit nil

### UnsetSerialChain
`func (o *ApprovalConfig) UnsetSerialChain()`

UnsetSerialChain ensures that no value is present for SerialChain, not even an explicit nil
### GetRequiresComment

`func (o *ApprovalConfig) GetRequiresComment() string`

GetRequiresComment returns the RequiresComment field if non-nil, zero value otherwise.

### GetRequiresCommentOk

`func (o *ApprovalConfig) GetRequiresCommentOk() (*string, bool)`

GetRequiresCommentOk returns a tuple with the RequiresComment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequiresComment

`func (o *ApprovalConfig) SetRequiresComment(v string)`

SetRequiresComment sets RequiresComment field to given value.

### HasRequiresComment

`func (o *ApprovalConfig) HasRequiresComment() bool`

HasRequiresComment returns a boolean if a field has been set.

### SetRequiresCommentNil

`func (o *ApprovalConfig) SetRequiresCommentNil(b bool)`

 SetRequiresCommentNil sets the value for RequiresComment to be an explicit nil

### UnsetRequiresComment
`func (o *ApprovalConfig) UnsetRequiresComment()`

UnsetRequiresComment ensures that no value is present for RequiresComment, not even an explicit nil
### GetFallbackApprover

`func (o *ApprovalConfig) GetFallbackApprover() ApprovalConfigFallbackApprover`

GetFallbackApprover returns the FallbackApprover field if non-nil, zero value otherwise.

### GetFallbackApproverOk

`func (o *ApprovalConfig) GetFallbackApproverOk() (*ApprovalConfigFallbackApprover, bool)`

GetFallbackApproverOk returns a tuple with the FallbackApprover field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFallbackApprover

`func (o *ApprovalConfig) SetFallbackApprover(v ApprovalConfigFallbackApprover)`

SetFallbackApprover sets FallbackApprover field to given value.

### HasFallbackApprover

`func (o *ApprovalConfig) HasFallbackApprover() bool`

HasFallbackApprover returns a boolean if a field has been set.

### SetFallbackApproverNil

`func (o *ApprovalConfig) SetFallbackApproverNil(b bool)`

 SetFallbackApproverNil sets the value for FallbackApprover to be an explicit nil

### UnsetFallbackApprover
`func (o *ApprovalConfig) UnsetFallbackApprover()`

UnsetFallbackApprover ensures that no value is present for FallbackApprover, not even an explicit nil
### GetMachineIdentityManagerAssignment

`func (o *ApprovalConfig) GetMachineIdentityManagerAssignment() string`

GetMachineIdentityManagerAssignment returns the MachineIdentityManagerAssignment field if non-nil, zero value otherwise.

### GetMachineIdentityManagerAssignmentOk

`func (o *ApprovalConfig) GetMachineIdentityManagerAssignmentOk() (*string, bool)`

GetMachineIdentityManagerAssignmentOk returns a tuple with the MachineIdentityManagerAssignment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMachineIdentityManagerAssignment

`func (o *ApprovalConfig) SetMachineIdentityManagerAssignment(v string)`

SetMachineIdentityManagerAssignment sets MachineIdentityManagerAssignment field to given value.

### HasMachineIdentityManagerAssignment

`func (o *ApprovalConfig) HasMachineIdentityManagerAssignment() bool`

HasMachineIdentityManagerAssignment returns a boolean if a field has been set.

### SetMachineIdentityManagerAssignmentNil

`func (o *ApprovalConfig) SetMachineIdentityManagerAssignmentNil(b bool)`

 SetMachineIdentityManagerAssignmentNil sets the value for MachineIdentityManagerAssignment to be an explicit nil

### UnsetMachineIdentityManagerAssignment
`func (o *ApprovalConfig) UnsetMachineIdentityManagerAssignment()`

UnsetMachineIdentityManagerAssignment ensures that no value is present for MachineIdentityManagerAssignment, not even an explicit nil
### GetCircumventApprovalProcess

`func (o *ApprovalConfig) GetCircumventApprovalProcess() bool`

GetCircumventApprovalProcess returns the CircumventApprovalProcess field if non-nil, zero value otherwise.

### GetCircumventApprovalProcessOk

`func (o *ApprovalConfig) GetCircumventApprovalProcessOk() (*bool, bool)`

GetCircumventApprovalProcessOk returns a tuple with the CircumventApprovalProcess field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCircumventApprovalProcess

`func (o *ApprovalConfig) SetCircumventApprovalProcess(v bool)`

SetCircumventApprovalProcess sets CircumventApprovalProcess field to given value.

### HasCircumventApprovalProcess

`func (o *ApprovalConfig) HasCircumventApprovalProcess() bool`

HasCircumventApprovalProcess returns a boolean if a field has been set.

### SetCircumventApprovalProcessNil

`func (o *ApprovalConfig) SetCircumventApprovalProcessNil(b bool)`

 SetCircumventApprovalProcessNil sets the value for CircumventApprovalProcess to be an explicit nil

### UnsetCircumventApprovalProcess
`func (o *ApprovalConfig) UnsetCircumventApprovalProcess()`

UnsetCircumventApprovalProcess ensures that no value is present for CircumventApprovalProcess, not even an explicit nil
### GetAutoApprove

`func (o *ApprovalConfig) GetAutoApprove() string`

GetAutoApprove returns the AutoApprove field if non-nil, zero value otherwise.

### GetAutoApproveOk

`func (o *ApprovalConfig) GetAutoApproveOk() (*string, bool)`

GetAutoApproveOk returns a tuple with the AutoApprove field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAutoApprove

`func (o *ApprovalConfig) SetAutoApprove(v string)`

SetAutoApprove sets AutoApprove field to given value.

### HasAutoApprove

`func (o *ApprovalConfig) HasAutoApprove() bool`

HasAutoApprove returns a boolean if a field has been set.

### SetAutoApproveNil

`func (o *ApprovalConfig) SetAutoApproveNil(b bool)`

 SetAutoApproveNil sets the value for AutoApprove to be an explicit nil

### UnsetAutoApprove
`func (o *ApprovalConfig) UnsetAutoApprove()`

UnsetAutoApprove ensures that no value is present for AutoApprove, not even an explicit nil
### GetEmailConfig

`func (o *ApprovalConfig) GetEmailConfig() ApprovalConfigEmailConfig`

GetEmailConfig returns the EmailConfig field if non-nil, zero value otherwise.

### GetEmailConfigOk

`func (o *ApprovalConfig) GetEmailConfigOk() (*ApprovalConfigEmailConfig, bool)`

GetEmailConfigOk returns a tuple with the EmailConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmailConfig

`func (o *ApprovalConfig) SetEmailConfig(v ApprovalConfigEmailConfig)`

SetEmailConfig sets EmailConfig field to given value.

### HasEmailConfig

`func (o *ApprovalConfig) HasEmailConfig() bool`

HasEmailConfig returns a boolean if a field has been set.

### SetEmailConfigNil

`func (o *ApprovalConfig) SetEmailConfigNil(b bool)`

 SetEmailConfigNil sets the value for EmailConfig to be an explicit nil

### UnsetEmailConfig
`func (o *ApprovalConfig) UnsetEmailConfig()`

UnsetEmailConfig ensures that no value is present for EmailConfig, not even an explicit nil
### GetTeamsConfig

`func (o *ApprovalConfig) GetTeamsConfig() ApprovalConfigTeamsConfig`

GetTeamsConfig returns the TeamsConfig field if non-nil, zero value otherwise.

### GetTeamsConfigOk

`func (o *ApprovalConfig) GetTeamsConfigOk() (*ApprovalConfigTeamsConfig, bool)`

GetTeamsConfigOk returns a tuple with the TeamsConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTeamsConfig

`func (o *ApprovalConfig) SetTeamsConfig(v ApprovalConfigTeamsConfig)`

SetTeamsConfig sets TeamsConfig field to given value.

### HasTeamsConfig

`func (o *ApprovalConfig) HasTeamsConfig() bool`

HasTeamsConfig returns a boolean if a field has been set.

### SetTeamsConfigNil

`func (o *ApprovalConfig) SetTeamsConfigNil(b bool)`

 SetTeamsConfigNil sets the value for TeamsConfig to be an explicit nil

### UnsetTeamsConfig
`func (o *ApprovalConfig) UnsetTeamsConfig()`

UnsetTeamsConfig ensures that no value is present for TeamsConfig, not even an explicit nil
### GetSlackConfig

`func (o *ApprovalConfig) GetSlackConfig() ApprovalConfigSlackConfig`

GetSlackConfig returns the SlackConfig field if non-nil, zero value otherwise.

### GetSlackConfigOk

`func (o *ApprovalConfig) GetSlackConfigOk() (*ApprovalConfigSlackConfig, bool)`

GetSlackConfigOk returns a tuple with the SlackConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSlackConfig

`func (o *ApprovalConfig) SetSlackConfig(v ApprovalConfigSlackConfig)`

SetSlackConfig sets SlackConfig field to given value.

### HasSlackConfig

`func (o *ApprovalConfig) HasSlackConfig() bool`

HasSlackConfig returns a boolean if a field has been set.

### SetSlackConfigNil

`func (o *ApprovalConfig) SetSlackConfigNil(b bool)`

 SetSlackConfigNil sets the value for SlackConfig to be an explicit nil

### UnsetSlackConfig
`func (o *ApprovalConfig) UnsetSlackConfig()`

UnsetSlackConfig ensures that no value is present for SlackConfig, not even an explicit nil

