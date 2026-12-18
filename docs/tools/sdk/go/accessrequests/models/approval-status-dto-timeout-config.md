# ApprovalStatusDtoTimeoutConfig

# ApprovalStatusDtoTimeoutConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Enabled** | Pointer to **bool** | Indicates if timeout is enabled. | [optional] [default to false]
**DaysUntilTimeout** | Pointer to **int64** | Number of days until the approval request times out. | [optional] 
**TimeoutResult** | Pointer to **string** | Result of the approval when it times out. | [optional] 

## Methods

### NewApprovalStatusDtoTimeoutConfig

`func NewApprovalStatusDtoTimeoutConfig() *ApprovalStatusDtoTimeoutConfig`

NewApprovalStatusDtoTimeoutConfig instantiates a new ApprovalStatusDtoTimeoutConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewApprovalStatusDtoTimeoutConfigWithDefaults

`func NewApprovalStatusDtoTimeoutConfigWithDefaults() *ApprovalStatusDtoTimeoutConfig`

NewApprovalStatusDtoTimeoutConfigWithDefaults instantiates a new ApprovalStatusDtoTimeoutConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetEnabled

`func (o *ApprovalStatusDtoTimeoutConfig) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *ApprovalStatusDtoTimeoutConfig) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *ApprovalStatusDtoTimeoutConfig) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *ApprovalStatusDtoTimeoutConfig) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.

### GetDaysUntilTimeout

`func (o *ApprovalStatusDtoTimeoutConfig) GetDaysUntilTimeout() int64`

GetDaysUntilTimeout returns the DaysUntilTimeout field if non-nil, zero value otherwise.

### GetDaysUntilTimeoutOk

`func (o *ApprovalStatusDtoTimeoutConfig) GetDaysUntilTimeoutOk() (*int64, bool)`

GetDaysUntilTimeoutOk returns a tuple with the DaysUntilTimeout field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDaysUntilTimeout

`func (o *ApprovalStatusDtoTimeoutConfig) SetDaysUntilTimeout(v int64)`

SetDaysUntilTimeout sets DaysUntilTimeout field to given value.

### HasDaysUntilTimeout

`func (o *ApprovalStatusDtoTimeoutConfig) HasDaysUntilTimeout() bool`

HasDaysUntilTimeout returns a boolean if a field has been set.

### GetTimeoutResult

`func (o *ApprovalStatusDtoTimeoutConfig) GetTimeoutResult() string`

GetTimeoutResult returns the TimeoutResult field if non-nil, zero value otherwise.

### GetTimeoutResultOk

`func (o *ApprovalStatusDtoTimeoutConfig) GetTimeoutResultOk() (*string, bool)`

GetTimeoutResultOk returns a tuple with the TimeoutResult field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimeoutResult

`func (o *ApprovalStatusDtoTimeoutConfig) SetTimeoutResult(v string)`

SetTimeoutResult sets TimeoutResult field to given value.

### HasTimeoutResult

`func (o *ApprovalStatusDtoTimeoutConfig) HasTimeoutResult() bool`

HasTimeoutResult returns a boolean if a field has been set.


