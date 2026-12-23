# JITTicketConfigCreateRequest

# JITTicketConfigCreateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **string** | Display name of the ticket integration. | 
**AuthenticationType** | **string** | ServiceNow authentication type. | 
**IntegrationType** | **string** | Integration kind. | 
**TicketType** | **string** | ServiceNow ticket type key. The tenant keeps one config per ticket type. | 
**ConnectionType** | **string** | Where the ServiceNow connection runs. | 
**ServiceNowUrl** | **string** | Absolute http or https ServiceNow instance URL, including a host. | 
**SpsParameterId** | **string** | Parameter Storage parameter id that holds the ServiceNow credentials. | 
**SpsParameterType** | Pointer to **NullableString** | Parameter Storage parameter type. Stored on create and preserved by later patches. | [optional] 
**Enabled** | Pointer to **bool** | Integration toggle. Explicit false disables remote ticket lookup. Omit the field to leave the integration active. The service stores true when the field is omitted.  | [optional] [default to true]

## Methods

### NewJITTicketConfigCreateRequest

`func NewJITTicketConfigCreateRequest(name string, authenticationType string, integrationType string, ticketType string, connectionType string, serviceNowUrl string, spsParameterId string, ) *JITTicketConfigCreateRequest`

NewJITTicketConfigCreateRequest instantiates a new JITTicketConfigCreateRequest object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITTicketConfigCreateRequestWithDefaults

`func NewJITTicketConfigCreateRequestWithDefaults() *JITTicketConfigCreateRequest`

NewJITTicketConfigCreateRequestWithDefaults instantiates a new JITTicketConfigCreateRequest object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *JITTicketConfigCreateRequest) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *JITTicketConfigCreateRequest) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *JITTicketConfigCreateRequest) SetName(v string)`

SetName sets Name field to given value.


### GetAuthenticationType

`func (o *JITTicketConfigCreateRequest) GetAuthenticationType() string`

GetAuthenticationType returns the AuthenticationType field if non-nil, zero value otherwise.

### GetAuthenticationTypeOk

`func (o *JITTicketConfigCreateRequest) GetAuthenticationTypeOk() (*string, bool)`

GetAuthenticationTypeOk returns a tuple with the AuthenticationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthenticationType

`func (o *JITTicketConfigCreateRequest) SetAuthenticationType(v string)`

SetAuthenticationType sets AuthenticationType field to given value.


### GetIntegrationType

`func (o *JITTicketConfigCreateRequest) GetIntegrationType() string`

GetIntegrationType returns the IntegrationType field if non-nil, zero value otherwise.

### GetIntegrationTypeOk

`func (o *JITTicketConfigCreateRequest) GetIntegrationTypeOk() (*string, bool)`

GetIntegrationTypeOk returns a tuple with the IntegrationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIntegrationType

`func (o *JITTicketConfigCreateRequest) SetIntegrationType(v string)`

SetIntegrationType sets IntegrationType field to given value.


### GetTicketType

`func (o *JITTicketConfigCreateRequest) GetTicketType() string`

GetTicketType returns the TicketType field if non-nil, zero value otherwise.

### GetTicketTypeOk

`func (o *JITTicketConfigCreateRequest) GetTicketTypeOk() (*string, bool)`

GetTicketTypeOk returns a tuple with the TicketType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTicketType

`func (o *JITTicketConfigCreateRequest) SetTicketType(v string)`

SetTicketType sets TicketType field to given value.


### GetConnectionType

`func (o *JITTicketConfigCreateRequest) GetConnectionType() string`

GetConnectionType returns the ConnectionType field if non-nil, zero value otherwise.

### GetConnectionTypeOk

`func (o *JITTicketConfigCreateRequest) GetConnectionTypeOk() (*string, bool)`

GetConnectionTypeOk returns a tuple with the ConnectionType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectionType

`func (o *JITTicketConfigCreateRequest) SetConnectionType(v string)`

SetConnectionType sets ConnectionType field to given value.


### GetServiceNowUrl

`func (o *JITTicketConfigCreateRequest) GetServiceNowUrl() string`

GetServiceNowUrl returns the ServiceNowUrl field if non-nil, zero value otherwise.

### GetServiceNowUrlOk

`func (o *JITTicketConfigCreateRequest) GetServiceNowUrlOk() (*string, bool)`

GetServiceNowUrlOk returns a tuple with the ServiceNowUrl field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetServiceNowUrl

`func (o *JITTicketConfigCreateRequest) SetServiceNowUrl(v string)`

SetServiceNowUrl sets ServiceNowUrl field to given value.


### GetSpsParameterId

`func (o *JITTicketConfigCreateRequest) GetSpsParameterId() string`

GetSpsParameterId returns the SpsParameterId field if non-nil, zero value otherwise.

### GetSpsParameterIdOk

`func (o *JITTicketConfigCreateRequest) GetSpsParameterIdOk() (*string, bool)`

GetSpsParameterIdOk returns a tuple with the SpsParameterId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsParameterId

`func (o *JITTicketConfigCreateRequest) SetSpsParameterId(v string)`

SetSpsParameterId sets SpsParameterId field to given value.


### GetSpsParameterType

`func (o *JITTicketConfigCreateRequest) GetSpsParameterType() string`

GetSpsParameterType returns the SpsParameterType field if non-nil, zero value otherwise.

### GetSpsParameterTypeOk

`func (o *JITTicketConfigCreateRequest) GetSpsParameterTypeOk() (*string, bool)`

GetSpsParameterTypeOk returns a tuple with the SpsParameterType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsParameterType

`func (o *JITTicketConfigCreateRequest) SetSpsParameterType(v string)`

SetSpsParameterType sets SpsParameterType field to given value.

### HasSpsParameterType

`func (o *JITTicketConfigCreateRequest) HasSpsParameterType() bool`

HasSpsParameterType returns a boolean if a field has been set.

### SetSpsParameterTypeNil

`func (o *JITTicketConfigCreateRequest) SetSpsParameterTypeNil(b bool)`

 SetSpsParameterTypeNil sets the value for SpsParameterType to be an explicit nil

### UnsetSpsParameterType
`func (o *JITTicketConfigCreateRequest) UnsetSpsParameterType()`

UnsetSpsParameterType ensures that no value is present for SpsParameterType, not even an explicit nil
### GetEnabled

`func (o *JITTicketConfigCreateRequest) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *JITTicketConfigCreateRequest) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *JITTicketConfigCreateRequest) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *JITTicketConfigCreateRequest) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.


