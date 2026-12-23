# AccessRequestConfig

# AccessRequestConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalsMustBeExternal** | Pointer to **bool** | If this is true, approvals must be processed by an external system. Also, if this is true, it blocks Request Center access requests and returns an error for any user who isn't an org admin. | [optional] [default to false]
**AutoApprovalEnabled** | Pointer to **bool** | If this is true and the requester and reviewer are the same, the request is automatically approved.  This field has been moved to the approval configurations. Please use the [Put approval config](https://developer.sailpoint.com/docs/api/put-approvals-config-v-1/) endpoint instead. | [optional] [default to false]
**ReauthorizationEnabled** | Pointer to **bool** | If this is true, reauthorization will be enforced for appropriately configured access items. Enablement of this feature is currently in a limited state. | [optional] [default to false]
**RequestOnBehalfOfConfig** | Pointer to [**RequestOnBehalfOfConfig**](request-on-behalf-of-config) |  | [optional] 
**ApprovalReminderAndEscalationConfig** | Pointer to [**ApprovalReminderAndEscalationConfig**](approval-reminder-and-escalation-config) |  | [optional] 
**EntitlementRequestConfig** | Pointer to [**EntitlementRequestConfig**](entitlement-request-config) |  | [optional] 
**GovGroupVisibilityEnabled** | Pointer to **bool** | If this is true, requesters and requested-for users will be able to see the names of governance group members when a request is awaiting the group's approval. Up to the first 10 members of the group will be listed. | [optional] [default to false]
**FallbackAccessDurationInDays** | Pointer to **NullableInt32** | Number of days after which access is removed when a requested item needs a remove date and the request does not give one. Null means that no fallback duration is set. | [optional] 

## Methods

### NewAccessRequestConfig

`func NewAccessRequestConfig() *AccessRequestConfig`

NewAccessRequestConfig instantiates a new AccessRequestConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAccessRequestConfigWithDefaults

`func NewAccessRequestConfigWithDefaults() *AccessRequestConfig`

NewAccessRequestConfigWithDefaults instantiates a new AccessRequestConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetApprovalsMustBeExternal

`func (o *AccessRequestConfig) GetApprovalsMustBeExternal() bool`

GetApprovalsMustBeExternal returns the ApprovalsMustBeExternal field if non-nil, zero value otherwise.

### GetApprovalsMustBeExternalOk

`func (o *AccessRequestConfig) GetApprovalsMustBeExternalOk() (*bool, bool)`

GetApprovalsMustBeExternalOk returns a tuple with the ApprovalsMustBeExternal field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalsMustBeExternal

`func (o *AccessRequestConfig) SetApprovalsMustBeExternal(v bool)`

SetApprovalsMustBeExternal sets ApprovalsMustBeExternal field to given value.

### HasApprovalsMustBeExternal

`func (o *AccessRequestConfig) HasApprovalsMustBeExternal() bool`

HasApprovalsMustBeExternal returns a boolean if a field has been set.

### GetAutoApprovalEnabled

`func (o *AccessRequestConfig) GetAutoApprovalEnabled() bool`

GetAutoApprovalEnabled returns the AutoApprovalEnabled field if non-nil, zero value otherwise.

### GetAutoApprovalEnabledOk

`func (o *AccessRequestConfig) GetAutoApprovalEnabledOk() (*bool, bool)`

GetAutoApprovalEnabledOk returns a tuple with the AutoApprovalEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAutoApprovalEnabled

`func (o *AccessRequestConfig) SetAutoApprovalEnabled(v bool)`

SetAutoApprovalEnabled sets AutoApprovalEnabled field to given value.

### HasAutoApprovalEnabled

`func (o *AccessRequestConfig) HasAutoApprovalEnabled() bool`

HasAutoApprovalEnabled returns a boolean if a field has been set.

### GetReauthorizationEnabled

`func (o *AccessRequestConfig) GetReauthorizationEnabled() bool`

GetReauthorizationEnabled returns the ReauthorizationEnabled field if non-nil, zero value otherwise.

### GetReauthorizationEnabledOk

`func (o *AccessRequestConfig) GetReauthorizationEnabledOk() (*bool, bool)`

GetReauthorizationEnabledOk returns a tuple with the ReauthorizationEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReauthorizationEnabled

`func (o *AccessRequestConfig) SetReauthorizationEnabled(v bool)`

SetReauthorizationEnabled sets ReauthorizationEnabled field to given value.

### HasReauthorizationEnabled

`func (o *AccessRequestConfig) HasReauthorizationEnabled() bool`

HasReauthorizationEnabled returns a boolean if a field has been set.

### GetRequestOnBehalfOfConfig

`func (o *AccessRequestConfig) GetRequestOnBehalfOfConfig() RequestOnBehalfOfConfig`

GetRequestOnBehalfOfConfig returns the RequestOnBehalfOfConfig field if non-nil, zero value otherwise.

### GetRequestOnBehalfOfConfigOk

`func (o *AccessRequestConfig) GetRequestOnBehalfOfConfigOk() (*RequestOnBehalfOfConfig, bool)`

GetRequestOnBehalfOfConfigOk returns a tuple with the RequestOnBehalfOfConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestOnBehalfOfConfig

`func (o *AccessRequestConfig) SetRequestOnBehalfOfConfig(v RequestOnBehalfOfConfig)`

SetRequestOnBehalfOfConfig sets RequestOnBehalfOfConfig field to given value.

### HasRequestOnBehalfOfConfig

`func (o *AccessRequestConfig) HasRequestOnBehalfOfConfig() bool`

HasRequestOnBehalfOfConfig returns a boolean if a field has been set.

### GetApprovalReminderAndEscalationConfig

`func (o *AccessRequestConfig) GetApprovalReminderAndEscalationConfig() ApprovalReminderAndEscalationConfig`

GetApprovalReminderAndEscalationConfig returns the ApprovalReminderAndEscalationConfig field if non-nil, zero value otherwise.

### GetApprovalReminderAndEscalationConfigOk

`func (o *AccessRequestConfig) GetApprovalReminderAndEscalationConfigOk() (*ApprovalReminderAndEscalationConfig, bool)`

GetApprovalReminderAndEscalationConfigOk returns a tuple with the ApprovalReminderAndEscalationConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApprovalReminderAndEscalationConfig

`func (o *AccessRequestConfig) SetApprovalReminderAndEscalationConfig(v ApprovalReminderAndEscalationConfig)`

SetApprovalReminderAndEscalationConfig sets ApprovalReminderAndEscalationConfig field to given value.

### HasApprovalReminderAndEscalationConfig

`func (o *AccessRequestConfig) HasApprovalReminderAndEscalationConfig() bool`

HasApprovalReminderAndEscalationConfig returns a boolean if a field has been set.

### GetEntitlementRequestConfig

`func (o *AccessRequestConfig) GetEntitlementRequestConfig() EntitlementRequestConfig`

GetEntitlementRequestConfig returns the EntitlementRequestConfig field if non-nil, zero value otherwise.

### GetEntitlementRequestConfigOk

`func (o *AccessRequestConfig) GetEntitlementRequestConfigOk() (*EntitlementRequestConfig, bool)`

GetEntitlementRequestConfigOk returns a tuple with the EntitlementRequestConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEntitlementRequestConfig

`func (o *AccessRequestConfig) SetEntitlementRequestConfig(v EntitlementRequestConfig)`

SetEntitlementRequestConfig sets EntitlementRequestConfig field to given value.

### HasEntitlementRequestConfig

`func (o *AccessRequestConfig) HasEntitlementRequestConfig() bool`

HasEntitlementRequestConfig returns a boolean if a field has been set.

### GetGovGroupVisibilityEnabled

`func (o *AccessRequestConfig) GetGovGroupVisibilityEnabled() bool`

GetGovGroupVisibilityEnabled returns the GovGroupVisibilityEnabled field if non-nil, zero value otherwise.

### GetGovGroupVisibilityEnabledOk

`func (o *AccessRequestConfig) GetGovGroupVisibilityEnabledOk() (*bool, bool)`

GetGovGroupVisibilityEnabledOk returns a tuple with the GovGroupVisibilityEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGovGroupVisibilityEnabled

`func (o *AccessRequestConfig) SetGovGroupVisibilityEnabled(v bool)`

SetGovGroupVisibilityEnabled sets GovGroupVisibilityEnabled field to given value.

### HasGovGroupVisibilityEnabled

`func (o *AccessRequestConfig) HasGovGroupVisibilityEnabled() bool`

HasGovGroupVisibilityEnabled returns a boolean if a field has been set.

### GetFallbackAccessDurationInDays

`func (o *AccessRequestConfig) GetFallbackAccessDurationInDays() int32`

GetFallbackAccessDurationInDays returns the FallbackAccessDurationInDays field if non-nil, zero value otherwise.

### GetFallbackAccessDurationInDaysOk

`func (o *AccessRequestConfig) GetFallbackAccessDurationInDaysOk() (*int32, bool)`

GetFallbackAccessDurationInDaysOk returns a tuple with the FallbackAccessDurationInDays field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFallbackAccessDurationInDays

`func (o *AccessRequestConfig) SetFallbackAccessDurationInDays(v int32)`

SetFallbackAccessDurationInDays sets FallbackAccessDurationInDays field to given value.

### HasFallbackAccessDurationInDays

`func (o *AccessRequestConfig) HasFallbackAccessDurationInDays() bool`

HasFallbackAccessDurationInDays returns a boolean if a field has been set.

### SetFallbackAccessDurationInDaysNil

`func (o *AccessRequestConfig) SetFallbackAccessDurationInDaysNil(b bool)`

 SetFallbackAccessDurationInDaysNil sets the value for FallbackAccessDurationInDays to be an explicit nil

### UnsetFallbackAccessDurationInDays
`func (o *AccessRequestConfig) UnsetFallbackAccessDurationInDays()`

UnsetFallbackAccessDurationInDays ensures that no value is present for FallbackAccessDurationInDays, not even an explicit nil

