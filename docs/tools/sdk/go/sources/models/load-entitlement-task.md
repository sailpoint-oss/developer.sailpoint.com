# LoadEntitlementTask

# LoadEntitlementTask

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | System-generated unique ID of the task this taskStatus represents | [optional] 
**Type** | Pointer to **string** | Type of task this task represents | [optional] 
**Name** | Pointer to **string** | The name of the task | [optional] 
**Description** | Pointer to **string** | The description of the task | [optional] 
**Launcher** | Pointer to **string** | The user who initiated the task | [optional] 
**Created** | Pointer to **SailPointTime** | The creation date of the task | [optional] 
**Launched** | Pointer to **NullableTime** | The date when the task was started. This is null when the task has not started. | [optional] 
**Completed** | Pointer to **NullableTime** | The date when the task completed. This is null when the task has not completed. | [optional] 
**ParentName** | Pointer to **NullableString** | Name of the parent task. This is null when the task has no parent. | [optional] 
**Progress** | Pointer to **NullableString** | Current state of the task. This is null when no progress is reported. | [optional] 
**CompletionStatus** | Pointer to **NullableString** | Completion status of the task (for example SUCCESS or ERROR). This is null when the task has not completed. | [optional] 
**Messages** | Pointer to **[]map[string]interface\{\}** | Messages of the task, usually warnings or errors. | [optional] 
**Attributes** | Pointer to **map[string]interface\{\}** | Extra attributes of the task. | [optional] 
**Returns** | Pointer to [**[]LoadEntitlementTaskReturnsInner**](load-entitlement-task-returns-inner) | Return values from the task | [optional] 

## Methods

### NewLoadEntitlementTask

`func NewLoadEntitlementTask() *LoadEntitlementTask`

NewLoadEntitlementTask instantiates a new LoadEntitlementTask object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewLoadEntitlementTaskWithDefaults

`func NewLoadEntitlementTaskWithDefaults() *LoadEntitlementTask`

NewLoadEntitlementTaskWithDefaults instantiates a new LoadEntitlementTask object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *LoadEntitlementTask) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *LoadEntitlementTask) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *LoadEntitlementTask) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *LoadEntitlementTask) HasId() bool`

HasId returns a boolean if a field has been set.

### GetType

`func (o *LoadEntitlementTask) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *LoadEntitlementTask) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *LoadEntitlementTask) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *LoadEntitlementTask) HasType() bool`

HasType returns a boolean if a field has been set.

### GetName

`func (o *LoadEntitlementTask) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *LoadEntitlementTask) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *LoadEntitlementTask) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *LoadEntitlementTask) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDescription

`func (o *LoadEntitlementTask) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *LoadEntitlementTask) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *LoadEntitlementTask) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *LoadEntitlementTask) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### GetLauncher

`func (o *LoadEntitlementTask) GetLauncher() string`

GetLauncher returns the Launcher field if non-nil, zero value otherwise.

### GetLauncherOk

`func (o *LoadEntitlementTask) GetLauncherOk() (*string, bool)`

GetLauncherOk returns a tuple with the Launcher field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLauncher

`func (o *LoadEntitlementTask) SetLauncher(v string)`

SetLauncher sets Launcher field to given value.

### HasLauncher

`func (o *LoadEntitlementTask) HasLauncher() bool`

HasLauncher returns a boolean if a field has been set.

### GetCreated

`func (o *LoadEntitlementTask) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *LoadEntitlementTask) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *LoadEntitlementTask) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *LoadEntitlementTask) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### GetLaunched

`func (o *LoadEntitlementTask) GetLaunched() SailPointTime`

GetLaunched returns the Launched field if non-nil, zero value otherwise.

### GetLaunchedOk

`func (o *LoadEntitlementTask) GetLaunchedOk() (*SailPointTime, bool)`

GetLaunchedOk returns a tuple with the Launched field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLaunched

`func (o *LoadEntitlementTask) SetLaunched(v SailPointTime)`

SetLaunched sets Launched field to given value.

### HasLaunched

`func (o *LoadEntitlementTask) HasLaunched() bool`

HasLaunched returns a boolean if a field has been set.

### SetLaunchedNil

`func (o *LoadEntitlementTask) SetLaunchedNil(b bool)`

 SetLaunchedNil sets the value for Launched to be an explicit nil

### UnsetLaunched
`func (o *LoadEntitlementTask) UnsetLaunched()`

UnsetLaunched ensures that no value is present for Launched, not even an explicit nil
### GetCompleted

`func (o *LoadEntitlementTask) GetCompleted() SailPointTime`

GetCompleted returns the Completed field if non-nil, zero value otherwise.

### GetCompletedOk

`func (o *LoadEntitlementTask) GetCompletedOk() (*SailPointTime, bool)`

GetCompletedOk returns a tuple with the Completed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCompleted

`func (o *LoadEntitlementTask) SetCompleted(v SailPointTime)`

SetCompleted sets Completed field to given value.

### HasCompleted

`func (o *LoadEntitlementTask) HasCompleted() bool`

HasCompleted returns a boolean if a field has been set.

### SetCompletedNil

`func (o *LoadEntitlementTask) SetCompletedNil(b bool)`

 SetCompletedNil sets the value for Completed to be an explicit nil

### UnsetCompleted
`func (o *LoadEntitlementTask) UnsetCompleted()`

UnsetCompleted ensures that no value is present for Completed, not even an explicit nil
### GetParentName

`func (o *LoadEntitlementTask) GetParentName() string`

GetParentName returns the ParentName field if non-nil, zero value otherwise.

### GetParentNameOk

`func (o *LoadEntitlementTask) GetParentNameOk() (*string, bool)`

GetParentNameOk returns a tuple with the ParentName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetParentName

`func (o *LoadEntitlementTask) SetParentName(v string)`

SetParentName sets ParentName field to given value.

### HasParentName

`func (o *LoadEntitlementTask) HasParentName() bool`

HasParentName returns a boolean if a field has been set.

### SetParentNameNil

`func (o *LoadEntitlementTask) SetParentNameNil(b bool)`

 SetParentNameNil sets the value for ParentName to be an explicit nil

### UnsetParentName
`func (o *LoadEntitlementTask) UnsetParentName()`

UnsetParentName ensures that no value is present for ParentName, not even an explicit nil
### GetProgress

`func (o *LoadEntitlementTask) GetProgress() string`

GetProgress returns the Progress field if non-nil, zero value otherwise.

### GetProgressOk

`func (o *LoadEntitlementTask) GetProgressOk() (*string, bool)`

GetProgressOk returns a tuple with the Progress field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProgress

`func (o *LoadEntitlementTask) SetProgress(v string)`

SetProgress sets Progress field to given value.

### HasProgress

`func (o *LoadEntitlementTask) HasProgress() bool`

HasProgress returns a boolean if a field has been set.

### SetProgressNil

`func (o *LoadEntitlementTask) SetProgressNil(b bool)`

 SetProgressNil sets the value for Progress to be an explicit nil

### UnsetProgress
`func (o *LoadEntitlementTask) UnsetProgress()`

UnsetProgress ensures that no value is present for Progress, not even an explicit nil
### GetCompletionStatus

`func (o *LoadEntitlementTask) GetCompletionStatus() string`

GetCompletionStatus returns the CompletionStatus field if non-nil, zero value otherwise.

### GetCompletionStatusOk

`func (o *LoadEntitlementTask) GetCompletionStatusOk() (*string, bool)`

GetCompletionStatusOk returns a tuple with the CompletionStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCompletionStatus

`func (o *LoadEntitlementTask) SetCompletionStatus(v string)`

SetCompletionStatus sets CompletionStatus field to given value.

### HasCompletionStatus

`func (o *LoadEntitlementTask) HasCompletionStatus() bool`

HasCompletionStatus returns a boolean if a field has been set.

### SetCompletionStatusNil

`func (o *LoadEntitlementTask) SetCompletionStatusNil(b bool)`

 SetCompletionStatusNil sets the value for CompletionStatus to be an explicit nil

### UnsetCompletionStatus
`func (o *LoadEntitlementTask) UnsetCompletionStatus()`

UnsetCompletionStatus ensures that no value is present for CompletionStatus, not even an explicit nil
### GetMessages

`func (o *LoadEntitlementTask) GetMessages() []map[string]interface{}`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *LoadEntitlementTask) GetMessagesOk() (*[]map[string]interface{}, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *LoadEntitlementTask) SetMessages(v []map[string]interface{})`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *LoadEntitlementTask) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### SetMessagesNil

`func (o *LoadEntitlementTask) SetMessagesNil(b bool)`

 SetMessagesNil sets the value for Messages to be an explicit nil

### UnsetMessages
`func (o *LoadEntitlementTask) UnsetMessages()`

UnsetMessages ensures that no value is present for Messages, not even an explicit nil
### GetAttributes

`func (o *LoadEntitlementTask) GetAttributes() map[string]interface{}`

GetAttributes returns the Attributes field if non-nil, zero value otherwise.

### GetAttributesOk

`func (o *LoadEntitlementTask) GetAttributesOk() (*map[string]interface{}, bool)`

GetAttributesOk returns a tuple with the Attributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributes

`func (o *LoadEntitlementTask) SetAttributes(v map[string]interface{})`

SetAttributes sets Attributes field to given value.

### HasAttributes

`func (o *LoadEntitlementTask) HasAttributes() bool`

HasAttributes returns a boolean if a field has been set.

### SetAttributesNil

`func (o *LoadEntitlementTask) SetAttributesNil(b bool)`

 SetAttributesNil sets the value for Attributes to be an explicit nil

### UnsetAttributes
`func (o *LoadEntitlementTask) UnsetAttributes()`

UnsetAttributes ensures that no value is present for Attributes, not even an explicit nil
### GetReturns

`func (o *LoadEntitlementTask) GetReturns() []LoadEntitlementTaskReturnsInner`

GetReturns returns the Returns field if non-nil, zero value otherwise.

### GetReturnsOk

`func (o *LoadEntitlementTask) GetReturnsOk() (*[]LoadEntitlementTaskReturnsInner, bool)`

GetReturnsOk returns a tuple with the Returns field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReturns

`func (o *LoadEntitlementTask) SetReturns(v []LoadEntitlementTaskReturnsInner)`

SetReturns sets Returns field to given value.

### HasReturns

`func (o *LoadEntitlementTask) HasReturns() bool`

HasReturns returns a boolean if a field has been set.


