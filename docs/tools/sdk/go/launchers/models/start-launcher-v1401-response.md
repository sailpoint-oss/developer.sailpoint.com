# StartLauncherV1401Response

# StartLauncherV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **string** | A message describing the error. Returned when the token is missing or not valid. | [optional] 
**DetailCode** | Pointer to **string** | Fine-grained error code that gives more detail about the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking id for the error. | [optional] 
**StatusCode** | Pointer to **int32** | The HTTP status code of the response. | [optional] 
**Messages** | Pointer to [**[]ErrorMessageDto**](error-message-dto) | Generic localized reason for the error. | [optional] 

## Methods

### NewStartLauncherV1401Response

`func NewStartLauncherV1401Response() *StartLauncherV1401Response`

NewStartLauncherV1401Response instantiates a new StartLauncherV1401Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewStartLauncherV1401ResponseWithDefaults

`func NewStartLauncherV1401ResponseWithDefaults() *StartLauncherV1401Response`

NewStartLauncherV1401ResponseWithDefaults instantiates a new StartLauncherV1401Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *StartLauncherV1401Response) GetError() string`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *StartLauncherV1401Response) GetErrorOk() (*string, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *StartLauncherV1401Response) SetError(v string)`

SetError sets Error field to given value.

### HasError

`func (o *StartLauncherV1401Response) HasError() bool`

HasError returns a boolean if a field has been set.

### GetDetailCode

`func (o *StartLauncherV1401Response) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *StartLauncherV1401Response) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *StartLauncherV1401Response) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *StartLauncherV1401Response) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *StartLauncherV1401Response) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *StartLauncherV1401Response) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *StartLauncherV1401Response) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *StartLauncherV1401Response) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.

### GetStatusCode

`func (o *StartLauncherV1401Response) GetStatusCode() int32`

GetStatusCode returns the StatusCode field if non-nil, zero value otherwise.

### GetStatusCodeOk

`func (o *StartLauncherV1401Response) GetStatusCodeOk() (*int32, bool)`

GetStatusCodeOk returns a tuple with the StatusCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatusCode

`func (o *StartLauncherV1401Response) SetStatusCode(v int32)`

SetStatusCode sets StatusCode field to given value.

### HasStatusCode

`func (o *StartLauncherV1401Response) HasStatusCode() bool`

HasStatusCode returns a boolean if a field has been set.

### GetMessages

`func (o *StartLauncherV1401Response) GetMessages() []ErrorMessageDto`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *StartLauncherV1401Response) GetMessagesOk() (*[]ErrorMessageDto, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *StartLauncherV1401Response) SetMessages(v []ErrorMessageDto)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *StartLauncherV1401Response) HasMessages() bool`

HasMessages returns a boolean if a field has been set.


