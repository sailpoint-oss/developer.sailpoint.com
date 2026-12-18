# GetAccountAggregationStatusV1400Response

# GetAccountAggregationStatusV1400Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **interface\{\}** | A message describing the error | [optional] 
**ErrorDescription** | Pointer to **string** | A longer description of the error, returned by some services. | [optional] 

## Methods

### NewGetAccountAggregationStatusV1400Response

`func NewGetAccountAggregationStatusV1400Response() *GetAccountAggregationStatusV1400Response`

NewGetAccountAggregationStatusV1400Response instantiates a new GetAccountAggregationStatusV1400Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetAccountAggregationStatusV1400ResponseWithDefaults

`func NewGetAccountAggregationStatusV1400ResponseWithDefaults() *GetAccountAggregationStatusV1400Response`

NewGetAccountAggregationStatusV1400ResponseWithDefaults instantiates a new GetAccountAggregationStatusV1400Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *GetAccountAggregationStatusV1400Response) GetError() interface{}`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *GetAccountAggregationStatusV1400Response) GetErrorOk() (*interface{}, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *GetAccountAggregationStatusV1400Response) SetError(v interface{})`

SetError sets Error field to given value.

### HasError

`func (o *GetAccountAggregationStatusV1400Response) HasError() bool`

HasError returns a boolean if a field has been set.

### SetErrorNil

`func (o *GetAccountAggregationStatusV1400Response) SetErrorNil(b bool)`

 SetErrorNil sets the value for Error to be an explicit nil

### UnsetError
`func (o *GetAccountAggregationStatusV1400Response) UnsetError()`

UnsetError ensures that no value is present for Error, not even an explicit nil
### GetErrorDescription

`func (o *GetAccountAggregationStatusV1400Response) GetErrorDescription() string`

GetErrorDescription returns the ErrorDescription field if non-nil, zero value otherwise.

### GetErrorDescriptionOk

`func (o *GetAccountAggregationStatusV1400Response) GetErrorDescriptionOk() (*string, bool)`

GetErrorDescriptionOk returns a tuple with the ErrorDescription field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorDescription

`func (o *GetAccountAggregationStatusV1400Response) SetErrorDescription(v string)`

SetErrorDescription sets ErrorDescription field to given value.

### HasErrorDescription

`func (o *GetAccountAggregationStatusV1400Response) HasErrorDescription() bool`

HasErrorDescription returns a boolean if a field has been set.


