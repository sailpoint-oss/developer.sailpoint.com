# CreatePersonalAccessTokenResponse

# CreatePersonalAccessTokenResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | The ID of the personal access token (to be used as the username for Basic Auth). | 
**Secret** | **string** | **Secret.** The secret of the personal access token (to be used as the password for Basic Auth). The API returns it only in this response. Store it in a safe place. | 
**Scope** | **[]string** | Scopes of the personal  access token. | 
**Name** | **string** | The name of the personal access token. Cannot be the same as other personal access tokens owned by a user. | 
**Owner** | [**PatOwner**](pat-owner) |  | 
**Created** | **SailPointTime** | The date and time, down to the millisecond, when this personal access token was created. | 
**AccessTokenValiditySeconds** | **int32** | Number of seconds an access token is valid when generated using this Personal Access Token. If no value is specified, the token will be created with the default value of 43200. | 
**ExpirationDate** | **SailPointTime** | Date and time, down to the millisecond, when this personal access token will expire. If not provided, the token will expire 6 months after its creation date. The value must be a valid date-time string between the current date and 6 months from the creation date. | 
**UserAwareTokenNeverExpires** | Pointer to **bool** | Indicates that the user who created this personal access token acknowledged that the token never expires. `true` when the token was created without an `expirationDate`. | [optional] [default to false]
**IntegrationId** | Pointer to **NullableString** | ID of the vendor integration that the personal access token belongs to. Null when the token does not belong to a vendor integration. | [optional] 
**SendNotifications** | Pointer to **bool** | Indicates whether notifications are sent about this personal access token, for example before it expires. | [optional] [default to false]

## Methods

### NewCreatePersonalAccessTokenResponse

`func NewCreatePersonalAccessTokenResponse(id string, secret string, scope []string, name string, owner PatOwner, created SailPointTime, accessTokenValiditySeconds int32, expirationDate SailPointTime, ) *CreatePersonalAccessTokenResponse`

NewCreatePersonalAccessTokenResponse instantiates a new CreatePersonalAccessTokenResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreatePersonalAccessTokenResponseWithDefaults

`func NewCreatePersonalAccessTokenResponseWithDefaults() *CreatePersonalAccessTokenResponse`

NewCreatePersonalAccessTokenResponseWithDefaults instantiates a new CreatePersonalAccessTokenResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *CreatePersonalAccessTokenResponse) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *CreatePersonalAccessTokenResponse) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *CreatePersonalAccessTokenResponse) SetId(v string)`

SetId sets Id field to given value.


### GetSecret

`func (o *CreatePersonalAccessTokenResponse) GetSecret() string`

GetSecret returns the Secret field if non-nil, zero value otherwise.

### GetSecretOk

`func (o *CreatePersonalAccessTokenResponse) GetSecretOk() (*string, bool)`

GetSecretOk returns a tuple with the Secret field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSecret

`func (o *CreatePersonalAccessTokenResponse) SetSecret(v string)`

SetSecret sets Secret field to given value.


### GetScope

`func (o *CreatePersonalAccessTokenResponse) GetScope() []string`

GetScope returns the Scope field if non-nil, zero value otherwise.

### GetScopeOk

`func (o *CreatePersonalAccessTokenResponse) GetScopeOk() (*[]string, bool)`

GetScopeOk returns a tuple with the Scope field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScope

`func (o *CreatePersonalAccessTokenResponse) SetScope(v []string)`

SetScope sets Scope field to given value.


### SetScopeNil

`func (o *CreatePersonalAccessTokenResponse) SetScopeNil(b bool)`

 SetScopeNil sets the value for Scope to be an explicit nil

### UnsetScope
`func (o *CreatePersonalAccessTokenResponse) UnsetScope()`

UnsetScope ensures that no value is present for Scope, not even an explicit nil
### GetName

`func (o *CreatePersonalAccessTokenResponse) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *CreatePersonalAccessTokenResponse) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *CreatePersonalAccessTokenResponse) SetName(v string)`

SetName sets Name field to given value.


### GetOwner

`func (o *CreatePersonalAccessTokenResponse) GetOwner() PatOwner`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *CreatePersonalAccessTokenResponse) GetOwnerOk() (*PatOwner, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *CreatePersonalAccessTokenResponse) SetOwner(v PatOwner)`

SetOwner sets Owner field to given value.


### GetCreated

`func (o *CreatePersonalAccessTokenResponse) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *CreatePersonalAccessTokenResponse) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *CreatePersonalAccessTokenResponse) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.


### GetAccessTokenValiditySeconds

`func (o *CreatePersonalAccessTokenResponse) GetAccessTokenValiditySeconds() int32`

GetAccessTokenValiditySeconds returns the AccessTokenValiditySeconds field if non-nil, zero value otherwise.

### GetAccessTokenValiditySecondsOk

`func (o *CreatePersonalAccessTokenResponse) GetAccessTokenValiditySecondsOk() (*int32, bool)`

GetAccessTokenValiditySecondsOk returns a tuple with the AccessTokenValiditySeconds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessTokenValiditySeconds

`func (o *CreatePersonalAccessTokenResponse) SetAccessTokenValiditySeconds(v int32)`

SetAccessTokenValiditySeconds sets AccessTokenValiditySeconds field to given value.


### GetExpirationDate

`func (o *CreatePersonalAccessTokenResponse) GetExpirationDate() SailPointTime`

GetExpirationDate returns the ExpirationDate field if non-nil, zero value otherwise.

### GetExpirationDateOk

`func (o *CreatePersonalAccessTokenResponse) GetExpirationDateOk() (*SailPointTime, bool)`

GetExpirationDateOk returns a tuple with the ExpirationDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExpirationDate

`func (o *CreatePersonalAccessTokenResponse) SetExpirationDate(v SailPointTime)`

SetExpirationDate sets ExpirationDate field to given value.


### GetUserAwareTokenNeverExpires

`func (o *CreatePersonalAccessTokenResponse) GetUserAwareTokenNeverExpires() bool`

GetUserAwareTokenNeverExpires returns the UserAwareTokenNeverExpires field if non-nil, zero value otherwise.

### GetUserAwareTokenNeverExpiresOk

`func (o *CreatePersonalAccessTokenResponse) GetUserAwareTokenNeverExpiresOk() (*bool, bool)`

GetUserAwareTokenNeverExpiresOk returns a tuple with the UserAwareTokenNeverExpires field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUserAwareTokenNeverExpires

`func (o *CreatePersonalAccessTokenResponse) SetUserAwareTokenNeverExpires(v bool)`

SetUserAwareTokenNeverExpires sets UserAwareTokenNeverExpires field to given value.

### HasUserAwareTokenNeverExpires

`func (o *CreatePersonalAccessTokenResponse) HasUserAwareTokenNeverExpires() bool`

HasUserAwareTokenNeverExpires returns a boolean if a field has been set.

### GetIntegrationId

`func (o *CreatePersonalAccessTokenResponse) GetIntegrationId() string`

GetIntegrationId returns the IntegrationId field if non-nil, zero value otherwise.

### GetIntegrationIdOk

`func (o *CreatePersonalAccessTokenResponse) GetIntegrationIdOk() (*string, bool)`

GetIntegrationIdOk returns a tuple with the IntegrationId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIntegrationId

`func (o *CreatePersonalAccessTokenResponse) SetIntegrationId(v string)`

SetIntegrationId sets IntegrationId field to given value.

### HasIntegrationId

`func (o *CreatePersonalAccessTokenResponse) HasIntegrationId() bool`

HasIntegrationId returns a boolean if a field has been set.

### SetIntegrationIdNil

`func (o *CreatePersonalAccessTokenResponse) SetIntegrationIdNil(b bool)`

 SetIntegrationIdNil sets the value for IntegrationId to be an explicit nil

### UnsetIntegrationId
`func (o *CreatePersonalAccessTokenResponse) UnsetIntegrationId()`

UnsetIntegrationId ensures that no value is present for IntegrationId, not even an explicit nil
### GetSendNotifications

`func (o *CreatePersonalAccessTokenResponse) GetSendNotifications() bool`

GetSendNotifications returns the SendNotifications field if non-nil, zero value otherwise.

### GetSendNotificationsOk

`func (o *CreatePersonalAccessTokenResponse) GetSendNotificationsOk() (*bool, bool)`

GetSendNotificationsOk returns a tuple with the SendNotifications field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSendNotifications

`func (o *CreatePersonalAccessTokenResponse) SetSendNotifications(v bool)`

SetSendNotifications sets SendNotifications field to given value.

### HasSendNotifications

`func (o *CreatePersonalAccessTokenResponse) HasSendNotifications() bool`

HasSendNotifications returns a boolean if a field has been set.


