# GetManagedClusterTypesV1401Response

# GetManagedClusterTypesV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **interface\{\}** | A message describing the error | [optional] 
**ErrorDescription** | Pointer to **string** | A longer description of the error, returned by some services. | [optional] 

## Methods

### NewGetManagedClusterTypesV1401Response

`func NewGetManagedClusterTypesV1401Response() *GetManagedClusterTypesV1401Response`

NewGetManagedClusterTypesV1401Response instantiates a new GetManagedClusterTypesV1401Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetManagedClusterTypesV1401ResponseWithDefaults

`func NewGetManagedClusterTypesV1401ResponseWithDefaults() *GetManagedClusterTypesV1401Response`

NewGetManagedClusterTypesV1401ResponseWithDefaults instantiates a new GetManagedClusterTypesV1401Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *GetManagedClusterTypesV1401Response) GetError() interface{}`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *GetManagedClusterTypesV1401Response) GetErrorOk() (*interface{}, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *GetManagedClusterTypesV1401Response) SetError(v interface{})`

SetError sets Error field to given value.

### HasError

`func (o *GetManagedClusterTypesV1401Response) HasError() bool`

HasError returns a boolean if a field has been set.

### SetErrorNil

`func (o *GetManagedClusterTypesV1401Response) SetErrorNil(b bool)`

 SetErrorNil sets the value for Error to be an explicit nil

### UnsetError
`func (o *GetManagedClusterTypesV1401Response) UnsetError()`

UnsetError ensures that no value is present for Error, not even an explicit nil
### GetErrorDescription

`func (o *GetManagedClusterTypesV1401Response) GetErrorDescription() string`

GetErrorDescription returns the ErrorDescription field if non-nil, zero value otherwise.

### GetErrorDescriptionOk

`func (o *GetManagedClusterTypesV1401Response) GetErrorDescriptionOk() (*string, bool)`

GetErrorDescriptionOk returns a tuple with the ErrorDescription field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetErrorDescription

`func (o *GetManagedClusterTypesV1401Response) SetErrorDescription(v string)`

SetErrorDescription sets ErrorDescription field to given value.

### HasErrorDescription

`func (o *GetManagedClusterTypesV1401Response) HasErrorDescription() bool`

HasErrorDescription returns a boolean if a field has been set.


