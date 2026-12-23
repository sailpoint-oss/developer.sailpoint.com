# JITTicketValidateReferenceRequest

# JITTicketValidateReferenceRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SpsParameterId** | Pointer to **NullableString** | Parameter Storage parameter id to check. Blank or omitted makes the result invalid. | [optional] 
**SpsReferenceId** | Pointer to **NullableString** | Existing Parameter Storage reference id. When set, the service rejects a reference already linked to a ticket config for this tenant. When both this and certificate are set, the service also reads the parameter from Parameter Storage.  | [optional] 
**Certificate** | Pointer to **NullableString** | Certificate used to read the Parameter Storage reference. Used together with spsReferenceId. | [optional] 

## Methods

### NewJITTicketValidateReferenceRequest

`func NewJITTicketValidateReferenceRequest() *JITTicketValidateReferenceRequest`

NewJITTicketValidateReferenceRequest instantiates a new JITTicketValidateReferenceRequest object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITTicketValidateReferenceRequestWithDefaults

`func NewJITTicketValidateReferenceRequestWithDefaults() *JITTicketValidateReferenceRequest`

NewJITTicketValidateReferenceRequestWithDefaults instantiates a new JITTicketValidateReferenceRequest object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetSpsParameterId

`func (o *JITTicketValidateReferenceRequest) GetSpsParameterId() string`

GetSpsParameterId returns the SpsParameterId field if non-nil, zero value otherwise.

### GetSpsParameterIdOk

`func (o *JITTicketValidateReferenceRequest) GetSpsParameterIdOk() (*string, bool)`

GetSpsParameterIdOk returns a tuple with the SpsParameterId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsParameterId

`func (o *JITTicketValidateReferenceRequest) SetSpsParameterId(v string)`

SetSpsParameterId sets SpsParameterId field to given value.

### HasSpsParameterId

`func (o *JITTicketValidateReferenceRequest) HasSpsParameterId() bool`

HasSpsParameterId returns a boolean if a field has been set.

### SetSpsParameterIdNil

`func (o *JITTicketValidateReferenceRequest) SetSpsParameterIdNil(b bool)`

 SetSpsParameterIdNil sets the value for SpsParameterId to be an explicit nil

### UnsetSpsParameterId
`func (o *JITTicketValidateReferenceRequest) UnsetSpsParameterId()`

UnsetSpsParameterId ensures that no value is present for SpsParameterId, not even an explicit nil
### GetSpsReferenceId

`func (o *JITTicketValidateReferenceRequest) GetSpsReferenceId() string`

GetSpsReferenceId returns the SpsReferenceId field if non-nil, zero value otherwise.

### GetSpsReferenceIdOk

`func (o *JITTicketValidateReferenceRequest) GetSpsReferenceIdOk() (*string, bool)`

GetSpsReferenceIdOk returns a tuple with the SpsReferenceId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsReferenceId

`func (o *JITTicketValidateReferenceRequest) SetSpsReferenceId(v string)`

SetSpsReferenceId sets SpsReferenceId field to given value.

### HasSpsReferenceId

`func (o *JITTicketValidateReferenceRequest) HasSpsReferenceId() bool`

HasSpsReferenceId returns a boolean if a field has been set.

### SetSpsReferenceIdNil

`func (o *JITTicketValidateReferenceRequest) SetSpsReferenceIdNil(b bool)`

 SetSpsReferenceIdNil sets the value for SpsReferenceId to be an explicit nil

### UnsetSpsReferenceId
`func (o *JITTicketValidateReferenceRequest) UnsetSpsReferenceId()`

UnsetSpsReferenceId ensures that no value is present for SpsReferenceId, not even an explicit nil
### GetCertificate

`func (o *JITTicketValidateReferenceRequest) GetCertificate() string`

GetCertificate returns the Certificate field if non-nil, zero value otherwise.

### GetCertificateOk

`func (o *JITTicketValidateReferenceRequest) GetCertificateOk() (*string, bool)`

GetCertificateOk returns a tuple with the Certificate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCertificate

`func (o *JITTicketValidateReferenceRequest) SetCertificate(v string)`

SetCertificate sets Certificate field to given value.

### HasCertificate

`func (o *JITTicketValidateReferenceRequest) HasCertificate() bool`

HasCertificate returns a boolean if a field has been set.

### SetCertificateNil

`func (o *JITTicketValidateReferenceRequest) SetCertificateNil(b bool)`

 SetCertificateNil sets the value for Certificate to be an explicit nil

### UnsetCertificate
`func (o *JITTicketValidateReferenceRequest) UnsetCertificate()`

UnsetCertificate ensures that no value is present for Certificate, not even an explicit nil

