# AccountRequestConfig

# AccountRequestConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AllowRequestForSelf** | Pointer to **bool** | When true, a user can request a new human account for themselves. | [optional] [default to false]
**RequestOnBehalfOfConfig** | Pointer to [**AccountRequestConfigRequestOnBehalfOfConfig**](account-request-config-request-on-behalf-of-config) |  | [optional] 

## Methods

### NewAccountRequestConfig

`func NewAccountRequestConfig() *AccountRequestConfig`

NewAccountRequestConfig instantiates a new AccountRequestConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAccountRequestConfigWithDefaults

`func NewAccountRequestConfigWithDefaults() *AccountRequestConfig`

NewAccountRequestConfigWithDefaults instantiates a new AccountRequestConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAllowRequestForSelf

`func (o *AccountRequestConfig) GetAllowRequestForSelf() bool`

GetAllowRequestForSelf returns the AllowRequestForSelf field if non-nil, zero value otherwise.

### GetAllowRequestForSelfOk

`func (o *AccountRequestConfig) GetAllowRequestForSelfOk() (*bool, bool)`

GetAllowRequestForSelfOk returns a tuple with the AllowRequestForSelf field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAllowRequestForSelf

`func (o *AccountRequestConfig) SetAllowRequestForSelf(v bool)`

SetAllowRequestForSelf sets AllowRequestForSelf field to given value.

### HasAllowRequestForSelf

`func (o *AccountRequestConfig) HasAllowRequestForSelf() bool`

HasAllowRequestForSelf returns a boolean if a field has been set.

### GetRequestOnBehalfOfConfig

`func (o *AccountRequestConfig) GetRequestOnBehalfOfConfig() AccountRequestConfigRequestOnBehalfOfConfig`

GetRequestOnBehalfOfConfig returns the RequestOnBehalfOfConfig field if non-nil, zero value otherwise.

### GetRequestOnBehalfOfConfigOk

`func (o *AccountRequestConfig) GetRequestOnBehalfOfConfigOk() (*AccountRequestConfigRequestOnBehalfOfConfig, bool)`

GetRequestOnBehalfOfConfigOk returns a tuple with the RequestOnBehalfOfConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestOnBehalfOfConfig

`func (o *AccountRequestConfig) SetRequestOnBehalfOfConfig(v AccountRequestConfigRequestOnBehalfOfConfig)`

SetRequestOnBehalfOfConfig sets RequestOnBehalfOfConfig field to given value.

### HasRequestOnBehalfOfConfig

`func (o *AccountRequestConfig) HasRequestOnBehalfOfConfig() bool`

HasRequestOnBehalfOfConfig returns a boolean if a field has been set.


