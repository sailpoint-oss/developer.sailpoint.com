# HumanAccountCreateRequest

# HumanAccountCreateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**IdentityId** | **string** | Id of the identity the account is requested for. | 
**SubtypeId** | **string** | Id of the HUMAN account subtype of the account. Account creation must be enabled on this subtype. | 
**FormId** | Pointer to **string** | Id of the form the user filled in. Omit this when the request has no form. | [optional] 
**UserInput** | Pointer to **map[string]interface\{\}** | Input collected from the user through the form. | [optional] 

## Methods

### NewHumanAccountCreateRequest

`func NewHumanAccountCreateRequest(identityId string, subtypeId string, ) *HumanAccountCreateRequest`

NewHumanAccountCreateRequest instantiates a new HumanAccountCreateRequest object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHumanAccountCreateRequestWithDefaults

`func NewHumanAccountCreateRequestWithDefaults() *HumanAccountCreateRequest`

NewHumanAccountCreateRequestWithDefaults instantiates a new HumanAccountCreateRequest object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetIdentityId

`func (o *HumanAccountCreateRequest) GetIdentityId() string`

GetIdentityId returns the IdentityId field if non-nil, zero value otherwise.

### GetIdentityIdOk

`func (o *HumanAccountCreateRequest) GetIdentityIdOk() (*string, bool)`

GetIdentityIdOk returns a tuple with the IdentityId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentityId

`func (o *HumanAccountCreateRequest) SetIdentityId(v string)`

SetIdentityId sets IdentityId field to given value.


### GetSubtypeId

`func (o *HumanAccountCreateRequest) GetSubtypeId() string`

GetSubtypeId returns the SubtypeId field if non-nil, zero value otherwise.

### GetSubtypeIdOk

`func (o *HumanAccountCreateRequest) GetSubtypeIdOk() (*string, bool)`

GetSubtypeIdOk returns a tuple with the SubtypeId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubtypeId

`func (o *HumanAccountCreateRequest) SetSubtypeId(v string)`

SetSubtypeId sets SubtypeId field to given value.


### GetFormId

`func (o *HumanAccountCreateRequest) GetFormId() string`

GetFormId returns the FormId field if non-nil, zero value otherwise.

### GetFormIdOk

`func (o *HumanAccountCreateRequest) GetFormIdOk() (*string, bool)`

GetFormIdOk returns a tuple with the FormId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFormId

`func (o *HumanAccountCreateRequest) SetFormId(v string)`

SetFormId sets FormId field to given value.

### HasFormId

`func (o *HumanAccountCreateRequest) HasFormId() bool`

HasFormId returns a boolean if a field has been set.

### GetUserInput

`func (o *HumanAccountCreateRequest) GetUserInput() map[string]interface{}`

GetUserInput returns the UserInput field if non-nil, zero value otherwise.

### GetUserInputOk

`func (o *HumanAccountCreateRequest) GetUserInputOk() (*map[string]interface{}, bool)`

GetUserInputOk returns a tuple with the UserInput field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUserInput

`func (o *HumanAccountCreateRequest) SetUserInput(v map[string]interface{})`

SetUserInput sets UserInput field to given value.

### HasUserInput

`func (o *HumanAccountCreateRequest) HasUserInput() bool`

HasUserInput returns a boolean if a field has been set.


