# Intelnonhumanidentityownership

# Intelnonhumanidentityownership

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Agents** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype AI Agent. | 
**Applications** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Application. | 
**McpServers** | Pointer to [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype MCP Server. | [optional] 
**Credentials** | Pointer to [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Credential. | [optional] 
**MachineAccounts** | Pointer to [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Machine Account. | [optional] 
**Endpoints** | Pointer to [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Endpoint. | [optional] 

## Methods

### NewIntelnonhumanidentityownership

`func NewIntelnonhumanidentityownership(agents Intelnonhumanidentityownershipcategory, applications Intelnonhumanidentityownershipcategory, ) *Intelnonhumanidentityownership`

NewIntelnonhumanidentityownership instantiates a new Intelnonhumanidentityownership object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIntelnonhumanidentityownershipWithDefaults

`func NewIntelnonhumanidentityownershipWithDefaults() *Intelnonhumanidentityownership`

NewIntelnonhumanidentityownershipWithDefaults instantiates a new Intelnonhumanidentityownership object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAgents

`func (o *Intelnonhumanidentityownership) GetAgents() Intelnonhumanidentityownershipcategory`

GetAgents returns the Agents field if non-nil, zero value otherwise.

### GetAgentsOk

`func (o *Intelnonhumanidentityownership) GetAgentsOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetAgentsOk returns a tuple with the Agents field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAgents

`func (o *Intelnonhumanidentityownership) SetAgents(v Intelnonhumanidentityownershipcategory)`

SetAgents sets Agents field to given value.


### GetApplications

`func (o *Intelnonhumanidentityownership) GetApplications() Intelnonhumanidentityownershipcategory`

GetApplications returns the Applications field if non-nil, zero value otherwise.

### GetApplicationsOk

`func (o *Intelnonhumanidentityownership) GetApplicationsOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetApplicationsOk returns a tuple with the Applications field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApplications

`func (o *Intelnonhumanidentityownership) SetApplications(v Intelnonhumanidentityownershipcategory)`

SetApplications sets Applications field to given value.


### GetMcpServers

`func (o *Intelnonhumanidentityownership) GetMcpServers() Intelnonhumanidentityownershipcategory`

GetMcpServers returns the McpServers field if non-nil, zero value otherwise.

### GetMcpServersOk

`func (o *Intelnonhumanidentityownership) GetMcpServersOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetMcpServersOk returns a tuple with the McpServers field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMcpServers

`func (o *Intelnonhumanidentityownership) SetMcpServers(v Intelnonhumanidentityownershipcategory)`

SetMcpServers sets McpServers field to given value.

### HasMcpServers

`func (o *Intelnonhumanidentityownership) HasMcpServers() bool`

HasMcpServers returns a boolean if a field has been set.

### GetCredentials

`func (o *Intelnonhumanidentityownership) GetCredentials() Intelnonhumanidentityownershipcategory`

GetCredentials returns the Credentials field if non-nil, zero value otherwise.

### GetCredentialsOk

`func (o *Intelnonhumanidentityownership) GetCredentialsOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetCredentialsOk returns a tuple with the Credentials field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCredentials

`func (o *Intelnonhumanidentityownership) SetCredentials(v Intelnonhumanidentityownershipcategory)`

SetCredentials sets Credentials field to given value.

### HasCredentials

`func (o *Intelnonhumanidentityownership) HasCredentials() bool`

HasCredentials returns a boolean if a field has been set.

### GetMachineAccounts

`func (o *Intelnonhumanidentityownership) GetMachineAccounts() Intelnonhumanidentityownershipcategory`

GetMachineAccounts returns the MachineAccounts field if non-nil, zero value otherwise.

### GetMachineAccountsOk

`func (o *Intelnonhumanidentityownership) GetMachineAccountsOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetMachineAccountsOk returns a tuple with the MachineAccounts field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMachineAccounts

`func (o *Intelnonhumanidentityownership) SetMachineAccounts(v Intelnonhumanidentityownershipcategory)`

SetMachineAccounts sets MachineAccounts field to given value.

### HasMachineAccounts

`func (o *Intelnonhumanidentityownership) HasMachineAccounts() bool`

HasMachineAccounts returns a boolean if a field has been set.

### GetEndpoints

`func (o *Intelnonhumanidentityownership) GetEndpoints() Intelnonhumanidentityownershipcategory`

GetEndpoints returns the Endpoints field if non-nil, zero value otherwise.

### GetEndpointsOk

`func (o *Intelnonhumanidentityownership) GetEndpointsOk() (*Intelnonhumanidentityownershipcategory, bool)`

GetEndpointsOk returns a tuple with the Endpoints field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEndpoints

`func (o *Intelnonhumanidentityownership) SetEndpoints(v Intelnonhumanidentityownershipcategory)`

SetEndpoints sets Endpoints field to given value.

### HasEndpoints

`func (o *Intelnonhumanidentityownership) HasEndpoints() bool`

HasEndpoints returns a boolean if a field has been set.


