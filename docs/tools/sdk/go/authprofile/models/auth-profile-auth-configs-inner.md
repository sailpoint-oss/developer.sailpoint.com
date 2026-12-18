# AuthProfileAuthConfigsInner

# AuthProfileAuthConfigsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of the authentication configuration. | [optional] [readonly] 
**OffNetwork** | Pointer to **bool** | Only for type `BLOCK`. Blocks access from off network. | [optional] [default to false]
**UntrustedGeography** | Pointer to **bool** | Only for type `BLOCK`. Blocks access from untrusted geographies. | [optional] [default to false]
**StrongAuthLogin** | Pointer to **bool** | Only for type `MFA`. Enables strong authentication. | [optional] [default to false]
**ApplicationId** | Pointer to **NullableString** | Only for type `PTA`. ID of the source that is used for pass-through authentication. | [optional] 
**ApplicationName** | Pointer to **NullableString** | Only for type `PTA`. Name of the source that is used for pass-through authentication. | [optional] 
**PublicKey** | Pointer to **string** | Only for type `PTA`. The public key of the pass-through authentication source, in PEM format. Present only when the source has a public key. | [optional] 

## Methods

### NewAuthProfileAuthConfigsInner

`func NewAuthProfileAuthConfigsInner() *AuthProfileAuthConfigsInner`

NewAuthProfileAuthConfigsInner instantiates a new AuthProfileAuthConfigsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAuthProfileAuthConfigsInnerWithDefaults

`func NewAuthProfileAuthConfigsInnerWithDefaults() *AuthProfileAuthConfigsInner`

NewAuthProfileAuthConfigsInnerWithDefaults instantiates a new AuthProfileAuthConfigsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *AuthProfileAuthConfigsInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *AuthProfileAuthConfigsInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *AuthProfileAuthConfigsInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *AuthProfileAuthConfigsInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetOffNetwork

`func (o *AuthProfileAuthConfigsInner) GetOffNetwork() bool`

GetOffNetwork returns the OffNetwork field if non-nil, zero value otherwise.

### GetOffNetworkOk

`func (o *AuthProfileAuthConfigsInner) GetOffNetworkOk() (*bool, bool)`

GetOffNetworkOk returns a tuple with the OffNetwork field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOffNetwork

`func (o *AuthProfileAuthConfigsInner) SetOffNetwork(v bool)`

SetOffNetwork sets OffNetwork field to given value.

### HasOffNetwork

`func (o *AuthProfileAuthConfigsInner) HasOffNetwork() bool`

HasOffNetwork returns a boolean if a field has been set.

### GetUntrustedGeography

`func (o *AuthProfileAuthConfigsInner) GetUntrustedGeography() bool`

GetUntrustedGeography returns the UntrustedGeography field if non-nil, zero value otherwise.

### GetUntrustedGeographyOk

`func (o *AuthProfileAuthConfigsInner) GetUntrustedGeographyOk() (*bool, bool)`

GetUntrustedGeographyOk returns a tuple with the UntrustedGeography field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUntrustedGeography

`func (o *AuthProfileAuthConfigsInner) SetUntrustedGeography(v bool)`

SetUntrustedGeography sets UntrustedGeography field to given value.

### HasUntrustedGeography

`func (o *AuthProfileAuthConfigsInner) HasUntrustedGeography() bool`

HasUntrustedGeography returns a boolean if a field has been set.

### GetStrongAuthLogin

`func (o *AuthProfileAuthConfigsInner) GetStrongAuthLogin() bool`

GetStrongAuthLogin returns the StrongAuthLogin field if non-nil, zero value otherwise.

### GetStrongAuthLoginOk

`func (o *AuthProfileAuthConfigsInner) GetStrongAuthLoginOk() (*bool, bool)`

GetStrongAuthLoginOk returns a tuple with the StrongAuthLogin field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStrongAuthLogin

`func (o *AuthProfileAuthConfigsInner) SetStrongAuthLogin(v bool)`

SetStrongAuthLogin sets StrongAuthLogin field to given value.

### HasStrongAuthLogin

`func (o *AuthProfileAuthConfigsInner) HasStrongAuthLogin() bool`

HasStrongAuthLogin returns a boolean if a field has been set.

### GetApplicationId

`func (o *AuthProfileAuthConfigsInner) GetApplicationId() string`

GetApplicationId returns the ApplicationId field if non-nil, zero value otherwise.

### GetApplicationIdOk

`func (o *AuthProfileAuthConfigsInner) GetApplicationIdOk() (*string, bool)`

GetApplicationIdOk returns a tuple with the ApplicationId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApplicationId

`func (o *AuthProfileAuthConfigsInner) SetApplicationId(v string)`

SetApplicationId sets ApplicationId field to given value.

### HasApplicationId

`func (o *AuthProfileAuthConfigsInner) HasApplicationId() bool`

HasApplicationId returns a boolean if a field has been set.

### SetApplicationIdNil

`func (o *AuthProfileAuthConfigsInner) SetApplicationIdNil(b bool)`

 SetApplicationIdNil sets the value for ApplicationId to be an explicit nil

### UnsetApplicationId
`func (o *AuthProfileAuthConfigsInner) UnsetApplicationId()`

UnsetApplicationId ensures that no value is present for ApplicationId, not even an explicit nil
### GetApplicationName

`func (o *AuthProfileAuthConfigsInner) GetApplicationName() string`

GetApplicationName returns the ApplicationName field if non-nil, zero value otherwise.

### GetApplicationNameOk

`func (o *AuthProfileAuthConfigsInner) GetApplicationNameOk() (*string, bool)`

GetApplicationNameOk returns a tuple with the ApplicationName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApplicationName

`func (o *AuthProfileAuthConfigsInner) SetApplicationName(v string)`

SetApplicationName sets ApplicationName field to given value.

### HasApplicationName

`func (o *AuthProfileAuthConfigsInner) HasApplicationName() bool`

HasApplicationName returns a boolean if a field has been set.

### SetApplicationNameNil

`func (o *AuthProfileAuthConfigsInner) SetApplicationNameNil(b bool)`

 SetApplicationNameNil sets the value for ApplicationName to be an explicit nil

### UnsetApplicationName
`func (o *AuthProfileAuthConfigsInner) UnsetApplicationName()`

UnsetApplicationName ensures that no value is present for ApplicationName, not even an explicit nil
### GetPublicKey

`func (o *AuthProfileAuthConfigsInner) GetPublicKey() string`

GetPublicKey returns the PublicKey field if non-nil, zero value otherwise.

### GetPublicKeyOk

`func (o *AuthProfileAuthConfigsInner) GetPublicKeyOk() (*string, bool)`

GetPublicKeyOk returns a tuple with the PublicKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPublicKey

`func (o *AuthProfileAuthConfigsInner) SetPublicKey(v string)`

SetPublicKey sets PublicKey field to given value.

### HasPublicKey

`func (o *AuthProfileAuthConfigsInner) HasPublicKey() bool`

HasPublicKey returns a boolean if a field has been set.


