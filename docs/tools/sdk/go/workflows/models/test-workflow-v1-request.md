# TestWorkflowV1Request

# TestWorkflowV1Request

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Input** | Pointer to **map[string]interface\{\}** | The test input for the workflow. It should resemble the payload that the trigger sends. It is optional; without it, the workflow runs with no trigger input. | [optional] 
**Options** | Pointer to [**TestWorkflowV1RequestOptions**](test-workflow-v1-request-options) |  | [optional] 

## Methods

### NewTestWorkflowV1Request

`func NewTestWorkflowV1Request() *TestWorkflowV1Request`

NewTestWorkflowV1Request instantiates a new TestWorkflowV1Request object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewTestWorkflowV1RequestWithDefaults

`func NewTestWorkflowV1RequestWithDefaults() *TestWorkflowV1Request`

NewTestWorkflowV1RequestWithDefaults instantiates a new TestWorkflowV1Request object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetInput

`func (o *TestWorkflowV1Request) GetInput() map[string]interface{}`

GetInput returns the Input field if non-nil, zero value otherwise.

### GetInputOk

`func (o *TestWorkflowV1Request) GetInputOk() (*map[string]interface{}, bool)`

GetInputOk returns a tuple with the Input field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInput

`func (o *TestWorkflowV1Request) SetInput(v map[string]interface{})`

SetInput sets Input field to given value.

### HasInput

`func (o *TestWorkflowV1Request) HasInput() bool`

HasInput returns a boolean if a field has been set.

### GetOptions

`func (o *TestWorkflowV1Request) GetOptions() TestWorkflowV1RequestOptions`

GetOptions returns the Options field if non-nil, zero value otherwise.

### GetOptionsOk

`func (o *TestWorkflowV1Request) GetOptionsOk() (*TestWorkflowV1RequestOptions, bool)`

GetOptionsOk returns a tuple with the Options field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOptions

`func (o *TestWorkflowV1Request) SetOptions(v TestWorkflowV1RequestOptions)`

SetOptions sets Options field to given value.

### HasOptions

`func (o *TestWorkflowV1Request) HasOptions() bool`

HasOptions returns a boolean if a field has been set.


