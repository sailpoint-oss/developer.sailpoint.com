# GetIdentityIntelligenceV1401Response

# GetIdentityIntelligenceV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **interface\{\}** | A message describing the error | [optional] 
**ErrorDescription** | Pointer to **string** | A longer description of the error, returned by some services. | [optional] 

## Methods

### NewGetIdentityIntelligenceV1401Response

`func NewGetIdentityIntelligenceV1401Response() *GetIdentityIntelligenceV1401Response`

NewGetIdentityIntelligenceV1401Response instantiates a new GetIdentityIntelligenceV1401Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetIdentityIntelligenceV1401ResponseWithDefaults

`func NewGetIdentityIntelligenceV1401ResponseWithDefaults() *GetIdentityIntelligenceV1401Response`

NewGetIdentityIntelligenceV1401ResponseWithDefaults instantiates a new GetIdentityIntelligenceV1401Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *GetIdentityIntelligenceV1401Response) GetError() interface{}`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *GetIdentityIntelligenceV1401Response) GetErrorOk() (*interface{}, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *GetIdentityIntelligenceV1401Response) SetError(v interface{})`

SetError sets Error field to given value.

### HasError

`func (o *GetIdentityIntelligenceV1401Response) HasError() bool`

HasError returns a boolean if a field has been set.

### SetErrorNil

`func (o *GetIdentityIntelligenceV1401Response) SetErrorNil(b bool)`

 SetErrorNil sets the value for Error to be an explicit nil

### UnsetError
`func (o *GetIdentityIntelligenceV1401Response) UnsetError()`

UnsetError ensures that no value is present for Error, not even an explicit nil
### GetErrorDescription

`func (o *GetIdentityIntelligenceV1401Response) GetErrorDescription() string`

GetErrorDescription returns the ErrorDescription field if non-nil, zero value otherwise.

### GetErrorDescriptionOk

`func (o *GetIdentityIntelligenceV1401Response) GetErrorDescriptionOk() (*string, bool)`

GetErrorDescriptionOk returns a tuple with the ErrorDescription field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorDescription

`func (o *GetIdentityIntelligenceV1401Response) SetErrorDescription(v string)`

SetErrorDescription sets ErrorDescription field to given value.

### HasErrorDescription

`func (o *GetIdentityIntelligenceV1401Response) HasErrorDescription() bool`

HasErrorDescription returns a boolean if a field has been set.


