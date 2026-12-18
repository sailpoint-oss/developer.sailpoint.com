# ConnectorErrorResponse

# ConnectorErrorResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ErrorName** | Pointer to **string** | Name of the error. | [optional] 
**ErrorMessage** | Pointer to **string** | Description of the error. | [optional] 
**TrackingId** | Pointer to **string** | Unique tracking ID of the error. | [optional] 

## Methods

### NewConnectorErrorResponse

`func NewConnectorErrorResponse() *ConnectorErrorResponse`

NewConnectorErrorResponse instantiates a new ConnectorErrorResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorErrorResponseWithDefaults

`func NewConnectorErrorResponseWithDefaults() *ConnectorErrorResponse`

NewConnectorErrorResponseWithDefaults instantiates a new ConnectorErrorResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetErrorName

`func (o *ConnectorErrorResponse) GetErrorName() string`

GetErrorName returns the ErrorName field if non-nil, zero value otherwise.

### GetErrorNameOk

`func (o *ConnectorErrorResponse) GetErrorNameOk() (*string, bool)`

GetErrorNameOk returns a tuple with the ErrorName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorName

`func (o *ConnectorErrorResponse) SetErrorName(v string)`

SetErrorName sets ErrorName field to given value.

### HasErrorName

`func (o *ConnectorErrorResponse) HasErrorName() bool`

HasErrorName returns a boolean if a field has been set.

### GetErrorMessage

`func (o *ConnectorErrorResponse) GetErrorMessage() string`

GetErrorMessage returns the ErrorMessage field if non-nil, zero value otherwise.

### GetErrorMessageOk

`func (o *ConnectorErrorResponse) GetErrorMessageOk() (*string, bool)`

GetErrorMessageOk returns a tuple with the ErrorMessage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorMessage

`func (o *ConnectorErrorResponse) SetErrorMessage(v string)`

SetErrorMessage sets ErrorMessage field to given value.

### HasErrorMessage

`func (o *ConnectorErrorResponse) HasErrorMessage() bool`

HasErrorMessage returns a boolean if a field has been set.

### GetTrackingId

`func (o *ConnectorErrorResponse) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *ConnectorErrorResponse) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *ConnectorErrorResponse) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *ConnectorErrorResponse) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.


