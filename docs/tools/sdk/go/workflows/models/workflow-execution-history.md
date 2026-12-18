# WorkflowExecutionHistory

# WorkflowExecutionHistory

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Definition** | Pointer to [**NullableWorkflowDefinition**](workflow-definition) |  | [optional] 
**History** | Pointer to [**[]WorkflowExecutionEvent**](workflow-execution-event) | List of workflow execution events for the given workflow execution | [optional] 
**Trigger** | Pointer to [**NullableWorkflowTrigger**](workflow-trigger) |  | [optional] 

## Methods

### NewWorkflowExecutionHistory

`func NewWorkflowExecutionHistory() *WorkflowExecutionHistory`

NewWorkflowExecutionHistory instantiates a new WorkflowExecutionHistory object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWorkflowExecutionHistoryWithDefaults

`func NewWorkflowExecutionHistoryWithDefaults() *WorkflowExecutionHistory`

NewWorkflowExecutionHistoryWithDefaults instantiates a new WorkflowExecutionHistory object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDefinition

`func (o *WorkflowExecutionHistory) GetDefinition() WorkflowDefinition`

GetDefinition returns the Definition field if non-nil, zero value otherwise.

### GetDefinitionOk

`func (o *WorkflowExecutionHistory) GetDefinitionOk() (*WorkflowDefinition, bool)`

GetDefinitionOk returns a tuple with the Definition field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDefinition

`func (o *WorkflowExecutionHistory) SetDefinition(v WorkflowDefinition)`

SetDefinition sets Definition field to given value.

### HasDefinition

`func (o *WorkflowExecutionHistory) HasDefinition() bool`

HasDefinition returns a boolean if a field has been set.

### SetDefinitionNil

`func (o *WorkflowExecutionHistory) SetDefinitionNil(b bool)`

 SetDefinitionNil sets the value for Definition to be an explicit nil

### UnsetDefinition
`func (o *WorkflowExecutionHistory) UnsetDefinition()`

UnsetDefinition ensures that no value is present for Definition, not even an explicit nil
### GetHistory

`func (o *WorkflowExecutionHistory) GetHistory() []WorkflowExecutionEvent`

GetHistory returns the History field if non-nil, zero value otherwise.

### GetHistoryOk

`func (o *WorkflowExecutionHistory) GetHistoryOk() (*[]WorkflowExecutionEvent, bool)`

GetHistoryOk returns a tuple with the History field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHistory

`func (o *WorkflowExecutionHistory) SetHistory(v []WorkflowExecutionEvent)`

SetHistory sets History field to given value.

### HasHistory

`func (o *WorkflowExecutionHistory) HasHistory() bool`

HasHistory returns a boolean if a field has been set.

### GetTrigger

`func (o *WorkflowExecutionHistory) GetTrigger() WorkflowTrigger`

GetTrigger returns the Trigger field if non-nil, zero value otherwise.

### GetTriggerOk

`func (o *WorkflowExecutionHistory) GetTriggerOk() (*WorkflowTrigger, bool)`

GetTriggerOk returns a tuple with the Trigger field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrigger

`func (o *WorkflowExecutionHistory) SetTrigger(v WorkflowTrigger)`

SetTrigger sets Trigger field to given value.

### HasTrigger

`func (o *WorkflowExecutionHistory) HasTrigger() bool`

HasTrigger returns a boolean if a field has been set.

### SetTriggerNil

`func (o *WorkflowExecutionHistory) SetTriggerNil(b bool)`

 SetTriggerNil sets the value for Trigger to be an explicit nil

### UnsetTrigger
`func (o *WorkflowExecutionHistory) UnsetTrigger()`

UnsetTrigger ensures that no value is present for Trigger, not even an explicit nil

