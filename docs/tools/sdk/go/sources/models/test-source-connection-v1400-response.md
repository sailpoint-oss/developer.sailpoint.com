# TestSourceConnectionV1400Response

# TestSourceConnectionV1400Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | Pointer to **string** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking ID of the error. | [optional] 
**Messages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**ErrorName** | Pointer to **string** | Name of the error. | [optional] 
**ErrorMessage** | Pointer to **string** | Description of the error. | [optional] 

## Methods

### NewTestSourceConnectionV1400Response

`func NewTestSourceConnectionV1400Response() *TestSourceConnectionV1400Response`

NewTestSourceConnectionV1400Response instantiates a new TestSourceConnectionV1400Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewTestSourceConnectionV1400ResponseWithDefaults

`func NewTestSourceConnectionV1400ResponseWithDefaults() *TestSourceConnectionV1400Response`

NewTestSourceConnectionV1400ResponseWithDefaults instantiates a new TestSourceConnectionV1400Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDetailCode

`func (o *TestSourceConnectionV1400Response) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *TestSourceConnectionV1400Response) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *TestSourceConnectionV1400Response) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *TestSourceConnectionV1400Response) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *TestSourceConnectionV1400Response) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *TestSourceConnectionV1400Response) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *TestSourceConnectionV1400Response) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *TestSourceConnectionV1400Response) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.

### GetMessages

`func (o *TestSourceConnectionV1400Response) GetMessages() []ErrorMessageDto`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *TestSourceConnectionV1400Response) GetMessagesOk() (*[]ErrorMessageDto, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *TestSourceConnectionV1400Response) SetMessages(v []ErrorMessageDto)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *TestSourceConnectionV1400Response) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### GetCauses

`func (o *TestSourceConnectionV1400Response) GetCauses() []ErrorMessageDto`

GetCauses returns the Causes field if non-nil, zero value otherwise.

### GetCausesOk

`func (o *TestSourceConnectionV1400Response) GetCausesOk() (*[]ErrorMessageDto, bool)`

GetCausesOk returns a tuple with the Causes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCauses

`func (o *TestSourceConnectionV1400Response) SetCauses(v []ErrorMessageDto)`

SetCauses sets Causes field to given value.

### HasCauses

`func (o *TestSourceConnectionV1400Response) HasCauses() bool`

HasCauses returns a boolean if a field has been set.

### GetErrorName

`func (o *TestSourceConnectionV1400Response) GetErrorName() string`

GetErrorName returns the ErrorName field if non-nil, zero value otherwise.

### GetErrorNameOk

`func (o *TestSourceConnectionV1400Response) GetErrorNameOk() (*string, bool)`

GetErrorNameOk returns a tuple with the ErrorName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorName

`func (o *TestSourceConnectionV1400Response) SetErrorName(v string)`

SetErrorName sets ErrorName field to given value.

### HasErrorName

`func (o *TestSourceConnectionV1400Response) HasErrorName() bool`

HasErrorName returns a boolean if a field has been set.

### GetErrorMessage

`func (o *TestSourceConnectionV1400Response) GetErrorMessage() string`

GetErrorMessage returns the ErrorMessage field if non-nil, zero value otherwise.

### GetErrorMessageOk

`func (o *TestSourceConnectionV1400Response) GetErrorMessageOk() (*string, bool)`

GetErrorMessageOk returns a tuple with the ErrorMessage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorMessage

`func (o *TestSourceConnectionV1400Response) SetErrorMessage(v string)`

SetErrorMessage sets ErrorMessage field to given value.

### HasErrorMessage

`func (o *TestSourceConnectionV1400Response) HasErrorMessage() bool`

HasErrorMessage returns a boolean if a field has been set.


