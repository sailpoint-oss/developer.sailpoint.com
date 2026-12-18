# ProcessingDetails

# ProcessingDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Date** | Pointer to **NullableTime** | When the processing failed. | [optional] 
**Stage** | Pointer to **NullableString** | The processing stage in which the failure happened. | [optional] 
**RetryCount** | Pointer to **int32** | How many times processing was retried. | [optional] 
**StackTrace** | Pointer to **NullableString** | Stack trace of the processing error. | [optional] 
**Message** | Pointer to **NullableString** | Message of the processing error. | [optional] 

## Methods

### NewProcessingDetails

`func NewProcessingDetails() *ProcessingDetails`

NewProcessingDetails instantiates a new ProcessingDetails object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewProcessingDetailsWithDefaults

`func NewProcessingDetailsWithDefaults() *ProcessingDetails`

NewProcessingDetailsWithDefaults instantiates a new ProcessingDetails object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDate

`func (o *ProcessingDetails) GetDate() SailPointTime`

GetDate returns the Date field if non-nil, zero value otherwise.

### GetDateOk

`func (o *ProcessingDetails) GetDateOk() (*SailPointTime, bool)`

GetDateOk returns a tuple with the Date field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDate

`func (o *ProcessingDetails) SetDate(v SailPointTime)`

SetDate sets Date field to given value.

### HasDate

`func (o *ProcessingDetails) HasDate() bool`

HasDate returns a boolean if a field has been set.

### SetDateNil

`func (o *ProcessingDetails) SetDateNil(b bool)`

 SetDateNil sets the value for Date to be an explicit nil

### UnsetDate
`func (o *ProcessingDetails) UnsetDate()`

UnsetDate ensures that no value is present for Date, not even an explicit nil
### GetStage

`func (o *ProcessingDetails) GetStage() string`

GetStage returns the Stage field if non-nil, zero value otherwise.

### GetStageOk

`func (o *ProcessingDetails) GetStageOk() (*string, bool)`

GetStageOk returns a tuple with the Stage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStage

`func (o *ProcessingDetails) SetStage(v string)`

SetStage sets Stage field to given value.

### HasStage

`func (o *ProcessingDetails) HasStage() bool`

HasStage returns a boolean if a field has been set.

### SetStageNil

`func (o *ProcessingDetails) SetStageNil(b bool)`

 SetStageNil sets the value for Stage to be an explicit nil

### UnsetStage
`func (o *ProcessingDetails) UnsetStage()`

UnsetStage ensures that no value is present for Stage, not even an explicit nil
### GetRetryCount

`func (o *ProcessingDetails) GetRetryCount() int32`

GetRetryCount returns the RetryCount field if non-nil, zero value otherwise.

### GetRetryCountOk

`func (o *ProcessingDetails) GetRetryCountOk() (*int32, bool)`

GetRetryCountOk returns a tuple with the RetryCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRetryCount

`func (o *ProcessingDetails) SetRetryCount(v int32)`

SetRetryCount sets RetryCount field to given value.

### HasRetryCount

`func (o *ProcessingDetails) HasRetryCount() bool`

HasRetryCount returns a boolean if a field has been set.

### GetStackTrace

`func (o *ProcessingDetails) GetStackTrace() string`

GetStackTrace returns the StackTrace field if non-nil, zero value otherwise.

### GetStackTraceOk

`func (o *ProcessingDetails) GetStackTraceOk() (*string, bool)`

GetStackTraceOk returns a tuple with the StackTrace field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStackTrace

`func (o *ProcessingDetails) SetStackTrace(v string)`

SetStackTrace sets StackTrace field to given value.

### HasStackTrace

`func (o *ProcessingDetails) HasStackTrace() bool`

HasStackTrace returns a boolean if a field has been set.

### SetStackTraceNil

`func (o *ProcessingDetails) SetStackTraceNil(b bool)`

 SetStackTraceNil sets the value for StackTrace to be an explicit nil

### UnsetStackTrace
`func (o *ProcessingDetails) UnsetStackTrace()`

UnsetStackTrace ensures that no value is present for StackTrace, not even an explicit nil
### GetMessage

`func (o *ProcessingDetails) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *ProcessingDetails) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *ProcessingDetails) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *ProcessingDetails) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### SetMessageNil

`func (o *ProcessingDetails) SetMessageNil(b bool)`

 SetMessageNil sets the value for Message to be an explicit nil

### UnsetMessage
`func (o *ProcessingDetails) UnsetMessage()`

UnsetMessage ensures that no value is present for Message, not even an explicit nil

