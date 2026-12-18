# WorkflowValidationError

# WorkflowValidationError

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Message** | Pointer to **string** | Summary of the validation error. | [optional] 
**Details** | Pointer to **map[string]interface\{\}** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**Step** | Pointer to **string** | Name of the workflow step that has the error, if the error is about one step. | [optional] 

## Methods

### NewWorkflowValidationError

`func NewWorkflowValidationError() *WorkflowValidationError`

NewWorkflowValidationError instantiates a new WorkflowValidationError object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWorkflowValidationErrorWithDefaults

`func NewWorkflowValidationErrorWithDefaults() *WorkflowValidationError`

NewWorkflowValidationErrorWithDefaults instantiates a new WorkflowValidationError object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetMessage

`func (o *WorkflowValidationError) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *WorkflowValidationError) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *WorkflowValidationError) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *WorkflowValidationError) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### GetDetails

`func (o *WorkflowValidationError) GetDetails() map[string]interface{}`

GetDetails returns the Details field if non-nil, zero value otherwise.

### GetDetailsOk

`func (o *WorkflowValidationError) GetDetailsOk() (*map[string]interface{}, bool)`

GetDetailsOk returns a tuple with the Details field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetails

`func (o *WorkflowValidationError) SetDetails(v map[string]interface{})`

SetDetails sets Details field to given value.

### HasDetails

`func (o *WorkflowValidationError) HasDetails() bool`

HasDetails returns a boolean if a field has been set.

### GetStep

`func (o *WorkflowValidationError) GetStep() string`

GetStep returns the Step field if non-nil, zero value otherwise.

### GetStepOk

`func (o *WorkflowValidationError) GetStepOk() (*string, bool)`

GetStepOk returns a tuple with the Step field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStep

`func (o *WorkflowValidationError) SetStep(v string)`

SetStep sets Step field to given value.

### HasStep

`func (o *WorkflowValidationError) HasStep() bool`

HasStep returns a boolean if a field has been set.


