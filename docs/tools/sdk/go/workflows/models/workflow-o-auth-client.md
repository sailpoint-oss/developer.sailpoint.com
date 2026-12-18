# WorkflowOAuthClient

# WorkflowOAuthClient

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | OAuth client ID for the trigger. This is a UUID generated upon creation. | [optional] 
**Secret** | Pointer to **string** | OAuthClient secret. | [optional] 
**IntegrationId** | Pointer to **NullableString** | Vendor integration ID of the OAuth client, or null for a personal client. | [optional] 
**Url** | Pointer to **string** | URL for the external trigger to invoke | [optional] 

## Methods

### NewWorkflowOAuthClient

`func NewWorkflowOAuthClient() *WorkflowOAuthClient`

NewWorkflowOAuthClient instantiates a new WorkflowOAuthClient object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWorkflowOAuthClientWithDefaults

`func NewWorkflowOAuthClientWithDefaults() *WorkflowOAuthClient`

NewWorkflowOAuthClientWithDefaults instantiates a new WorkflowOAuthClient object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *WorkflowOAuthClient) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *WorkflowOAuthClient) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *WorkflowOAuthClient) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *WorkflowOAuthClient) HasId() bool`

HasId returns a boolean if a field has been set.

### GetSecret

`func (o *WorkflowOAuthClient) GetSecret() string`

GetSecret returns the Secret field if non-nil, zero value otherwise.

### GetSecretOk

`func (o *WorkflowOAuthClient) GetSecretOk() (*string, bool)`

GetSecretOk returns a tuple with the Secret field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSecret

`func (o *WorkflowOAuthClient) SetSecret(v string)`

SetSecret sets Secret field to given value.

### HasSecret

`func (o *WorkflowOAuthClient) HasSecret() bool`

HasSecret returns a boolean if a field has been set.

### GetIntegrationId

`func (o *WorkflowOAuthClient) GetIntegrationId() string`

GetIntegrationId returns the IntegrationId field if non-nil, zero value otherwise.

### GetIntegrationIdOk

`func (o *WorkflowOAuthClient) GetIntegrationIdOk() (*string, bool)`

GetIntegrationIdOk returns a tuple with the IntegrationId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIntegrationId

`func (o *WorkflowOAuthClient) SetIntegrationId(v string)`

SetIntegrationId sets IntegrationId field to given value.

### HasIntegrationId

`func (o *WorkflowOAuthClient) HasIntegrationId() bool`

HasIntegrationId returns a boolean if a field has been set.

### SetIntegrationIdNil

`func (o *WorkflowOAuthClient) SetIntegrationIdNil(b bool)`

 SetIntegrationIdNil sets the value for IntegrationId to be an explicit nil

### UnsetIntegrationId
`func (o *WorkflowOAuthClient) UnsetIntegrationId()`

UnsetIntegrationId ensures that no value is present for IntegrationId, not even an explicit nil
### GetUrl

`func (o *WorkflowOAuthClient) GetUrl() string`

GetUrl returns the Url field if non-nil, zero value otherwise.

### GetUrlOk

`func (o *WorkflowOAuthClient) GetUrlOk() (*string, bool)`

GetUrlOk returns a tuple with the Url field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUrl

`func (o *WorkflowOAuthClient) SetUrl(v string)`

SetUrl sets Url field to given value.

### HasUrl

`func (o *WorkflowOAuthClient) HasUrl() bool`

HasUrl returns a boolean if a field has been set.


