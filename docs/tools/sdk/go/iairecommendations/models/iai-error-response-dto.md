# IAIErrorResponseDto

# IAIErrorResponseDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DetailCode** | Pointer to **string** | Fine-grained error code providing more detail of the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking id for the error. | [optional] 
**Messages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for error | [optional] 
**Causes** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Plain-text descriptive reasons to provide additional detail to the text provided in the messages field | [optional] 
**Message** | Pointer to [**ErrorMessageDto**](error-message-dto) | The localized message that describes the error. | [optional] 

## Methods

### NewIAIErrorResponseDto

`func NewIAIErrorResponseDto() *IAIErrorResponseDto`

NewIAIErrorResponseDto instantiates a new IAIErrorResponseDto object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIAIErrorResponseDtoWithDefaults

`func NewIAIErrorResponseDtoWithDefaults() *IAIErrorResponseDto`

NewIAIErrorResponseDtoWithDefaults instantiates a new IAIErrorResponseDto object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDetailCode

`func (o *IAIErrorResponseDto) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *IAIErrorResponseDto) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *IAIErrorResponseDto) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *IAIErrorResponseDto) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *IAIErrorResponseDto) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *IAIErrorResponseDto) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *IAIErrorResponseDto) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *IAIErrorResponseDto) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.

### GetMessages

`func (o *IAIErrorResponseDto) GetMessages() []ErrorMessageDto`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *IAIErrorResponseDto) GetMessagesOk() (*[]ErrorMessageDto, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *IAIErrorResponseDto) SetMessages(v []ErrorMessageDto)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *IAIErrorResponseDto) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### GetCauses

`func (o *IAIErrorResponseDto) GetCauses() []ErrorMessageDto`

GetCauses returns the Causes field if non-nil, zero value otherwise.

### GetCausesOk

`func (o *IAIErrorResponseDto) GetCausesOk() (*[]ErrorMessageDto, bool)`

GetCausesOk returns a tuple with the Causes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCauses

`func (o *IAIErrorResponseDto) SetCauses(v []ErrorMessageDto)`

SetCauses sets Causes field to given value.

### HasCauses

`func (o *IAIErrorResponseDto) HasCauses() bool`

HasCauses returns a boolean if a field has been set.

### GetMessage

`func (o *IAIErrorResponseDto) GetMessage() ErrorMessageDto`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *IAIErrorResponseDto) GetMessageOk() (*ErrorMessageDto, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *IAIErrorResponseDto) SetMessage(v ErrorMessageDto)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *IAIErrorResponseDto) HasMessage() bool`

HasMessage returns a boolean if a field has been set.


