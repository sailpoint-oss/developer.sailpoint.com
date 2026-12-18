# CreateWorkflowV1400Response

# CreateWorkflowV1400Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | Pointer to **string** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking id for the error. | [optional] 
**Messages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**Message** | Pointer to **string** | Summary of the validation error. | [optional] 
**Details** | Pointer to **map[string]interface\{\}** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**Step** | Pointer to **string** | Name of the workflow step that has the error, if the error is about one step. | [optional] 

## Methods

### NewCreateWorkflowV1400Response

`func NewCreateWorkflowV1400Response() *CreateWorkflowV1400Response`

NewCreateWorkflowV1400Response instantiates a new CreateWorkflowV1400Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreateWorkflowV1400ResponseWithDefaults

`func NewCreateWorkflowV1400ResponseWithDefaults() *CreateWorkflowV1400Response`

NewCreateWorkflowV1400ResponseWithDefaults instantiates a new CreateWorkflowV1400Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDetailCode

`func (o *CreateWorkflowV1400Response) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *CreateWorkflowV1400Response) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *CreateWorkflowV1400Response) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *CreateWorkflowV1400Response) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *CreateWorkflowV1400Response) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *CreateWorkflowV1400Response) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *CreateWorkflowV1400Response) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *CreateWorkflowV1400Response) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.

### GetMessages

`func (o *CreateWorkflowV1400Response) GetMessages() []ErrorMessageDto`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *CreateWorkflowV1400Response) GetMessagesOk() (*[]ErrorMessageDto, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *CreateWorkflowV1400Response) SetMessages(v []ErrorMessageDto)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *CreateWorkflowV1400Response) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### GetCauses

`func (o *CreateWorkflowV1400Response) GetCauses() []ErrorMessageDto`

GetCauses returns the Causes field if non-nil, zero value otherwise.

### GetCausesOk

`func (o *CreateWorkflowV1400Response) GetCausesOk() (*[]ErrorMessageDto, bool)`

GetCausesOk returns a tuple with the Causes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCauses

`func (o *CreateWorkflowV1400Response) SetCauses(v []ErrorMessageDto)`

SetCauses sets Causes field to given value.

### HasCauses

`func (o *CreateWorkflowV1400Response) HasCauses() bool`

HasCauses returns a boolean if a field has been set.

### GetMessage

`func (o *CreateWorkflowV1400Response) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *CreateWorkflowV1400Response) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *CreateWorkflowV1400Response) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *CreateWorkflowV1400Response) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### GetDetails

`func (o *CreateWorkflowV1400Response) GetDetails() map[string]interface{}`

GetDetails returns the Details field if non-nil, zero value otherwise.

### GetDetailsOk

`func (o *CreateWorkflowV1400Response) GetDetailsOk() (*map[string]interface{}, bool)`

GetDetailsOk returns a tuple with the Details field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetails

`func (o *CreateWorkflowV1400Response) SetDetails(v map[string]interface{})`

SetDetails sets Details field to given value.

### HasDetails

`func (o *CreateWorkflowV1400Response) HasDetails() bool`

HasDetails returns a boolean if a field has been set.

### GetStep

`func (o *CreateWorkflowV1400Response) GetStep() string`

GetStep returns the Step field if non-nil, zero value otherwise.

### GetStepOk

`func (o *CreateWorkflowV1400Response) GetStepOk() (*string, bool)`

GetStepOk returns a tuple with the Step field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStep

`func (o *CreateWorkflowV1400Response) SetStep(v string)`

SetStep sets Step field to given value.

### HasStep

`func (o *CreateWorkflowV1400Response) HasStep() bool`

HasStep returns a boolean if a field has been set.


