# JITTicketValidateReferenceResponse

# JITTicketValidateReferenceResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Valid** | **bool** | True when the parameter or reference can be used. | 
**Message** | Pointer to **NullableString** | Reason the reference was rejected. Null when valid is true. | [optional] 

## Methods

### NewJITTicketValidateReferenceResponse

`func NewJITTicketValidateReferenceResponse(valid bool, ) *JITTicketValidateReferenceResponse`

NewJITTicketValidateReferenceResponse instantiates a new JITTicketValidateReferenceResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITTicketValidateReferenceResponseWithDefaults

`func NewJITTicketValidateReferenceResponseWithDefaults() *JITTicketValidateReferenceResponse`

NewJITTicketValidateReferenceResponseWithDefaults instantiates a new JITTicketValidateReferenceResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetValid

`func (o *JITTicketValidateReferenceResponse) GetValid() bool`

GetValid returns the Valid field if non-nil, zero value otherwise.

### GetValidOk

`func (o *JITTicketValidateReferenceResponse) GetValidOk() (*bool, bool)`

GetValidOk returns a tuple with the Valid field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValid

`func (o *JITTicketValidateReferenceResponse) SetValid(v bool)`

SetValid sets Valid field to given value.


### GetMessage

`func (o *JITTicketValidateReferenceResponse) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *JITTicketValidateReferenceResponse) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *JITTicketValidateReferenceResponse) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *JITTicketValidateReferenceResponse) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### SetMessageNil

`func (o *JITTicketValidateReferenceResponse) SetMessageNil(b bool)`

 SetMessageNil sets the value for Message to be an explicit nil

### UnsetMessage
`func (o *JITTicketValidateReferenceResponse) UnsetMessage()`

UnsetMessage ensures that no value is present for Message, not even an explicit nil

