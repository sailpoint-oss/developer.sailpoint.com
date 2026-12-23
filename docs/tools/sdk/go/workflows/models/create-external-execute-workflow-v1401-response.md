# CreateExternalExecuteWorkflowV1401Response

# CreateExternalExecuteWorkflowV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **interface\{\}** | A message describing the error | [optional] 
**DetailCode** | Pointer to **string** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking id for the error. | [optional] 
**Messages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 

## Methods

### NewCreateExternalExecuteWorkflowV1401Response

`func NewCreateExternalExecuteWorkflowV1401Response() *CreateExternalExecuteWorkflowV1401Response`

NewCreateExternalExecuteWorkflowV1401Response instantiates a new CreateExternalExecuteWorkflowV1401Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreateExternalExecuteWorkflowV1401ResponseWithDefaults

`func NewCreateExternalExecuteWorkflowV1401ResponseWithDefaults() *CreateExternalExecuteWorkflowV1401Response`

NewCreateExternalExecuteWorkflowV1401ResponseWithDefaults instantiates a new CreateExternalExecuteWorkflowV1401Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *CreateExternalExecuteWorkflowV1401Response) GetError() interface{}`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *CreateExternalExecuteWorkflowV1401Response) GetErrorOk() (*interface{}, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *CreateExternalExecuteWorkflowV1401Response) SetError(v interface{})`

SetError sets Error field to given value.

### HasError

`func (o *CreateExternalExecuteWorkflowV1401Response) HasError() bool`

HasError returns a boolean if a field has been set.

### SetErrorNil

`func (o *CreateExternalExecuteWorkflowV1401Response) SetErrorNil(b bool)`

 SetErrorNil sets the value for Error to be an explicit nil

### UnsetError
`func (o *CreateExternalExecuteWorkflowV1401Response) UnsetError()`

UnsetError ensures that no value is present for Error, not even an explicit nil
### GetDetailCode

`func (o *CreateExternalExecuteWorkflowV1401Response) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *CreateExternalExecuteWorkflowV1401Response) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *CreateExternalExecuteWorkflowV1401Response) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *CreateExternalExecuteWorkflowV1401Response) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *CreateExternalExecuteWorkflowV1401Response) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *CreateExternalExecuteWorkflowV1401Response) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *CreateExternalExecuteWorkflowV1401Response) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *CreateExternalExecuteWorkflowV1401Response) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.

### GetMessages

`func (o *CreateExternalExecuteWorkflowV1401Response) GetMessages() []ErrorMessageDto`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *CreateExternalExecuteWorkflowV1401Response) GetMessagesOk() (*[]ErrorMessageDto, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *CreateExternalExecuteWorkflowV1401Response) SetMessages(v []ErrorMessageDto)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *CreateExternalExecuteWorkflowV1401Response) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### GetCauses

`func (o *CreateExternalExecuteWorkflowV1401Response) GetCauses() []ErrorMessageDto`

GetCauses returns the Causes field if non-nil, zero value otherwise.

### GetCausesOk

`func (o *CreateExternalExecuteWorkflowV1401Response) GetCausesOk() (*[]ErrorMessageDto, bool)`

GetCausesOk returns a tuple with the Causes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCauses

`func (o *CreateExternalExecuteWorkflowV1401Response) SetCauses(v []ErrorMessageDto)`

SetCauses sets Causes field to given value.

### HasCauses

`func (o *CreateExternalExecuteWorkflowV1401Response) HasCauses() bool`

HasCauses returns a boolean if a field has been set.


