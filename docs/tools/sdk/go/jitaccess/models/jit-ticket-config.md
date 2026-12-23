# JITTicketConfig

# JITTicketConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Ticket configuration id. | 
**Type** | **string** | Record type stored on the ticket config. New rows use TICKET. | 
**AuthenticationType** | Pointer to **NullableString** | ServiceNow authentication type. Create and update accept BASIC or OAUTH. | [optional] 
**Name** | Pointer to **NullableString** | Display name of the ticket integration. | [optional] 
**IntegrationType** | Pointer to **NullableString** | Integration kind. Create and update accept SERVICE_NOW_TICKET_LOOKUP. | [optional] 
**TicketType** | Pointer to **NullableString** | ServiceNow ticket type key, such as incident. One row per ticket type is kept for the tenant. | [optional] 
**ConnectionType** | Pointer to **NullableString** | Where the ServiceNow connection runs. Create and update accept SAAS or ON_PREM. | [optional] 
**ServiceNowUrl** | Pointer to **NullableString** | Absolute http or https ServiceNow instance URL, including a host. | [optional] 
**SpsParameterId** | Pointer to **NullableString** | Parameter Storage parameter id that holds the ServiceNow credentials. | [optional] 
**SpsParameterType** | Pointer to **NullableString** | Parameter Storage parameter type supplied at create. Patch cannot change this field. | [optional] 
**SpsReferenceId** | Pointer to **NullableString** | Parameter Storage reference id created for this ticket config. Not accepted on create. | [optional] 
**Enabled** | Pointer to **bool** | Integration toggle. Explicit false disables remote ticket lookup. True leaves the integration active. A stored row with no value is returned as true.  | [optional] [default to true]
**CreatedAt** | Pointer to **NullableTime** | Time the row was created (ISO-8601). | [optional] 
**UpdatedAt** | Pointer to **NullableTime** | Time the row was last updated (ISO-8601). | [optional] 

## Methods

### NewJITTicketConfig

`func NewJITTicketConfig(id string, type_ string, ) *JITTicketConfig`

NewJITTicketConfig instantiates a new JITTicketConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITTicketConfigWithDefaults

`func NewJITTicketConfigWithDefaults() *JITTicketConfig`

NewJITTicketConfigWithDefaults instantiates a new JITTicketConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *JITTicketConfig) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *JITTicketConfig) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *JITTicketConfig) SetId(v string)`

SetId sets Id field to given value.


### GetType

`func (o *JITTicketConfig) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *JITTicketConfig) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *JITTicketConfig) SetType(v string)`

SetType sets Type field to given value.


### GetAuthenticationType

`func (o *JITTicketConfig) GetAuthenticationType() string`

GetAuthenticationType returns the AuthenticationType field if non-nil, zero value otherwise.

### GetAuthenticationTypeOk

`func (o *JITTicketConfig) GetAuthenticationTypeOk() (*string, bool)`

GetAuthenticationTypeOk returns a tuple with the AuthenticationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthenticationType

`func (o *JITTicketConfig) SetAuthenticationType(v string)`

SetAuthenticationType sets AuthenticationType field to given value.

### HasAuthenticationType

`func (o *JITTicketConfig) HasAuthenticationType() bool`

HasAuthenticationType returns a boolean if a field has been set.

### SetAuthenticationTypeNil

`func (o *JITTicketConfig) SetAuthenticationTypeNil(b bool)`

 SetAuthenticationTypeNil sets the value for AuthenticationType to be an explicit nil

### UnsetAuthenticationType
`func (o *JITTicketConfig) UnsetAuthenticationType()`

UnsetAuthenticationType ensures that no value is present for AuthenticationType, not even an explicit nil
### GetName

`func (o *JITTicketConfig) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *JITTicketConfig) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *JITTicketConfig) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *JITTicketConfig) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *JITTicketConfig) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *JITTicketConfig) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetIntegrationType

`func (o *JITTicketConfig) GetIntegrationType() string`

GetIntegrationType returns the IntegrationType field if non-nil, zero value otherwise.

### GetIntegrationTypeOk

`func (o *JITTicketConfig) GetIntegrationTypeOk() (*string, bool)`

GetIntegrationTypeOk returns a tuple with the IntegrationType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIntegrationType

`func (o *JITTicketConfig) SetIntegrationType(v string)`

SetIntegrationType sets IntegrationType field to given value.

### HasIntegrationType

`func (o *JITTicketConfig) HasIntegrationType() bool`

HasIntegrationType returns a boolean if a field has been set.

### SetIntegrationTypeNil

`func (o *JITTicketConfig) SetIntegrationTypeNil(b bool)`

 SetIntegrationTypeNil sets the value for IntegrationType to be an explicit nil

### UnsetIntegrationType
`func (o *JITTicketConfig) UnsetIntegrationType()`

UnsetIntegrationType ensures that no value is present for IntegrationType, not even an explicit nil
### GetTicketType

`func (o *JITTicketConfig) GetTicketType() string`

GetTicketType returns the TicketType field if non-nil, zero value otherwise.

### GetTicketTypeOk

`func (o *JITTicketConfig) GetTicketTypeOk() (*string, bool)`

GetTicketTypeOk returns a tuple with the TicketType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTicketType

`func (o *JITTicketConfig) SetTicketType(v string)`

SetTicketType sets TicketType field to given value.

### HasTicketType

`func (o *JITTicketConfig) HasTicketType() bool`

HasTicketType returns a boolean if a field has been set.

### SetTicketTypeNil

`func (o *JITTicketConfig) SetTicketTypeNil(b bool)`

 SetTicketTypeNil sets the value for TicketType to be an explicit nil

### UnsetTicketType
`func (o *JITTicketConfig) UnsetTicketType()`

UnsetTicketType ensures that no value is present for TicketType, not even an explicit nil
### GetConnectionType

`func (o *JITTicketConfig) GetConnectionType() string`

GetConnectionType returns the ConnectionType field if non-nil, zero value otherwise.

### GetConnectionTypeOk

`func (o *JITTicketConfig) GetConnectionTypeOk() (*string, bool)`

GetConnectionTypeOk returns a tuple with the ConnectionType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectionType

`func (o *JITTicketConfig) SetConnectionType(v string)`

SetConnectionType sets ConnectionType field to given value.

### HasConnectionType

`func (o *JITTicketConfig) HasConnectionType() bool`

HasConnectionType returns a boolean if a field has been set.

### SetConnectionTypeNil

`func (o *JITTicketConfig) SetConnectionTypeNil(b bool)`

 SetConnectionTypeNil sets the value for ConnectionType to be an explicit nil

### UnsetConnectionType
`func (o *JITTicketConfig) UnsetConnectionType()`

UnsetConnectionType ensures that no value is present for ConnectionType, not even an explicit nil
### GetServiceNowUrl

`func (o *JITTicketConfig) GetServiceNowUrl() string`

GetServiceNowUrl returns the ServiceNowUrl field if non-nil, zero value otherwise.

### GetServiceNowUrlOk

`func (o *JITTicketConfig) GetServiceNowUrlOk() (*string, bool)`

GetServiceNowUrlOk returns a tuple with the ServiceNowUrl field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetServiceNowUrl

`func (o *JITTicketConfig) SetServiceNowUrl(v string)`

SetServiceNowUrl sets ServiceNowUrl field to given value.

### HasServiceNowUrl

`func (o *JITTicketConfig) HasServiceNowUrl() bool`

HasServiceNowUrl returns a boolean if a field has been set.

### SetServiceNowUrlNil

`func (o *JITTicketConfig) SetServiceNowUrlNil(b bool)`

 SetServiceNowUrlNil sets the value for ServiceNowUrl to be an explicit nil

### UnsetServiceNowUrl
`func (o *JITTicketConfig) UnsetServiceNowUrl()`

UnsetServiceNowUrl ensures that no value is present for ServiceNowUrl, not even an explicit nil
### GetSpsParameterId

`func (o *JITTicketConfig) GetSpsParameterId() string`

GetSpsParameterId returns the SpsParameterId field if non-nil, zero value otherwise.

### GetSpsParameterIdOk

`func (o *JITTicketConfig) GetSpsParameterIdOk() (*string, bool)`

GetSpsParameterIdOk returns a tuple with the SpsParameterId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsParameterId

`func (o *JITTicketConfig) SetSpsParameterId(v string)`

SetSpsParameterId sets SpsParameterId field to given value.

### HasSpsParameterId

`func (o *JITTicketConfig) HasSpsParameterId() bool`

HasSpsParameterId returns a boolean if a field has been set.

### SetSpsParameterIdNil

`func (o *JITTicketConfig) SetSpsParameterIdNil(b bool)`

 SetSpsParameterIdNil sets the value for SpsParameterId to be an explicit nil

### UnsetSpsParameterId
`func (o *JITTicketConfig) UnsetSpsParameterId()`

UnsetSpsParameterId ensures that no value is present for SpsParameterId, not even an explicit nil
### GetSpsParameterType

`func (o *JITTicketConfig) GetSpsParameterType() string`

GetSpsParameterType returns the SpsParameterType field if non-nil, zero value otherwise.

### GetSpsParameterTypeOk

`func (o *JITTicketConfig) GetSpsParameterTypeOk() (*string, bool)`

GetSpsParameterTypeOk returns a tuple with the SpsParameterType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsParameterType

`func (o *JITTicketConfig) SetSpsParameterType(v string)`

SetSpsParameterType sets SpsParameterType field to given value.

### HasSpsParameterType

`func (o *JITTicketConfig) HasSpsParameterType() bool`

HasSpsParameterType returns a boolean if a field has been set.

### SetSpsParameterTypeNil

`func (o *JITTicketConfig) SetSpsParameterTypeNil(b bool)`

 SetSpsParameterTypeNil sets the value for SpsParameterType to be an explicit nil

### UnsetSpsParameterType
`func (o *JITTicketConfig) UnsetSpsParameterType()`

UnsetSpsParameterType ensures that no value is present for SpsParameterType, not even an explicit nil
### GetSpsReferenceId

`func (o *JITTicketConfig) GetSpsReferenceId() string`

GetSpsReferenceId returns the SpsReferenceId field if non-nil, zero value otherwise.

### GetSpsReferenceIdOk

`func (o *JITTicketConfig) GetSpsReferenceIdOk() (*string, bool)`

GetSpsReferenceIdOk returns a tuple with the SpsReferenceId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSpsReferenceId

`func (o *JITTicketConfig) SetSpsReferenceId(v string)`

SetSpsReferenceId sets SpsReferenceId field to given value.

### HasSpsReferenceId

`func (o *JITTicketConfig) HasSpsReferenceId() bool`

HasSpsReferenceId returns a boolean if a field has been set.

### SetSpsReferenceIdNil

`func (o *JITTicketConfig) SetSpsReferenceIdNil(b bool)`

 SetSpsReferenceIdNil sets the value for SpsReferenceId to be an explicit nil

### UnsetSpsReferenceId
`func (o *JITTicketConfig) UnsetSpsReferenceId()`

UnsetSpsReferenceId ensures that no value is present for SpsReferenceId, not even an explicit nil
### GetEnabled

`func (o *JITTicketConfig) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *JITTicketConfig) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *JITTicketConfig) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *JITTicketConfig) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.

### GetCreatedAt

`func (o *JITTicketConfig) GetCreatedAt() SailPointTime`

GetCreatedAt returns the CreatedAt field if non-nil, zero value otherwise.

### GetCreatedAtOk

`func (o *JITTicketConfig) GetCreatedAtOk() (*SailPointTime, bool)`

GetCreatedAtOk returns a tuple with the CreatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedAt

`func (o *JITTicketConfig) SetCreatedAt(v SailPointTime)`

SetCreatedAt sets CreatedAt field to given value.

### HasCreatedAt

`func (o *JITTicketConfig) HasCreatedAt() bool`

HasCreatedAt returns a boolean if a field has been set.

### SetCreatedAtNil

`func (o *JITTicketConfig) SetCreatedAtNil(b bool)`

 SetCreatedAtNil sets the value for CreatedAt to be an explicit nil

### UnsetCreatedAt
`func (o *JITTicketConfig) UnsetCreatedAt()`

UnsetCreatedAt ensures that no value is present for CreatedAt, not even an explicit nil
### GetUpdatedAt

`func (o *JITTicketConfig) GetUpdatedAt() SailPointTime`

GetUpdatedAt returns the UpdatedAt field if non-nil, zero value otherwise.

### GetUpdatedAtOk

`func (o *JITTicketConfig) GetUpdatedAtOk() (*SailPointTime, bool)`

GetUpdatedAtOk returns a tuple with the UpdatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdatedAt

`func (o *JITTicketConfig) SetUpdatedAt(v SailPointTime)`

SetUpdatedAt sets UpdatedAt field to given value.

### HasUpdatedAt

`func (o *JITTicketConfig) HasUpdatedAt() bool`

HasUpdatedAt returns a boolean if a field has been set.

### SetUpdatedAtNil

`func (o *JITTicketConfig) SetUpdatedAtNil(b bool)`

 SetUpdatedAtNil sets the value for UpdatedAt to be an explicit nil

### UnsetUpdatedAt
`func (o *JITTicketConfig) UnsetUpdatedAt()`

UnsetUpdatedAt ensures that no value is present for UpdatedAt, not even an explicit nil

