# SearchFormDefinitionsByTenantV1401Response

# SearchFormDefinitionsByTenantV1401Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Error** | Pointer to **string** | A message describing the error. Returned by the API gateway. | [optional] 
**DetailCode** | Pointer to **string** |  | [optional] 
**Messages** | Pointer to [**[]ErrorMessage**](error-message) |  | [optional] 
**StatusCode** | Pointer to **int64** |  | [optional] 
**TrackingId** | Pointer to **string** |  | [optional] 

## Methods

### NewSearchFormDefinitionsByTenantV1401Response

`func NewSearchFormDefinitionsByTenantV1401Response() *SearchFormDefinitionsByTenantV1401Response`

NewSearchFormDefinitionsByTenantV1401Response instantiates a new SearchFormDefinitionsByTenantV1401Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSearchFormDefinitionsByTenantV1401ResponseWithDefaults

`func NewSearchFormDefinitionsByTenantV1401ResponseWithDefaults() *SearchFormDefinitionsByTenantV1401Response`

NewSearchFormDefinitionsByTenantV1401ResponseWithDefaults instantiates a new SearchFormDefinitionsByTenantV1401Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetError

`func (o *SearchFormDefinitionsByTenantV1401Response) GetError() string`

GetError returns the Error field if non-nil, zero value otherwise.

### GetErrorOk

`func (o *SearchFormDefinitionsByTenantV1401Response) GetErrorOk() (*string, bool)`

GetErrorOk returns a tuple with the Error field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetError

`func (o *SearchFormDefinitionsByTenantV1401Response) SetError(v string)`

SetError sets Error field to given value.

### HasError

`func (o *SearchFormDefinitionsByTenantV1401Response) HasError() bool`

HasError returns a boolean if a field has been set.

### GetDetailCode

`func (o *SearchFormDefinitionsByTenantV1401Response) GetDetailCode() string`

GetDetailCode returns the DetailCode field if non-nil, zero value otherwise.

### GetDetailCodeOk

`func (o *SearchFormDefinitionsByTenantV1401Response) GetDetailCodeOk() (*string, bool)`

GetDetailCodeOk returns a tuple with the DetailCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDetailCode

`func (o *SearchFormDefinitionsByTenantV1401Response) SetDetailCode(v string)`

SetDetailCode sets DetailCode field to given value.

### HasDetailCode

`func (o *SearchFormDefinitionsByTenantV1401Response) HasDetailCode() bool`

HasDetailCode returns a boolean if a field has been set.

### GetMessages

`func (o *SearchFormDefinitionsByTenantV1401Response) GetMessages() []ErrorMessage`

GetMessages returns the Messages field if non-nil, zero value otherwise.

### GetMessagesOk

`func (o *SearchFormDefinitionsByTenantV1401Response) GetMessagesOk() (*[]ErrorMessage, bool)`

GetMessagesOk returns a tuple with the Messages field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessages

`func (o *SearchFormDefinitionsByTenantV1401Response) SetMessages(v []ErrorMessage)`

SetMessages sets Messages field to given value.

### HasMessages

`func (o *SearchFormDefinitionsByTenantV1401Response) HasMessages() bool`

HasMessages returns a boolean if a field has been set.

### GetStatusCode

`func (o *SearchFormDefinitionsByTenantV1401Response) GetStatusCode() int64`

GetStatusCode returns the StatusCode field if non-nil, zero value otherwise.

### GetStatusCodeOk

`func (o *SearchFormDefinitionsByTenantV1401Response) GetStatusCodeOk() (*int64, bool)`

GetStatusCodeOk returns a tuple with the StatusCode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatusCode

`func (o *SearchFormDefinitionsByTenantV1401Response) SetStatusCode(v int64)`

SetStatusCode sets StatusCode field to given value.

### HasStatusCode

`func (o *SearchFormDefinitionsByTenantV1401Response) HasStatusCode() bool`

HasStatusCode returns a boolean if a field has been set.

### GetTrackingId

`func (o *SearchFormDefinitionsByTenantV1401Response) GetTrackingId() string`

GetTrackingId returns the TrackingId field if non-nil, zero value otherwise.

### GetTrackingIdOk

`func (o *SearchFormDefinitionsByTenantV1401Response) GetTrackingIdOk() (*string, bool)`

GetTrackingIdOk returns a tuple with the TrackingId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTrackingId

`func (o *SearchFormDefinitionsByTenantV1401Response) SetTrackingId(v string)`

SetTrackingId sets TrackingId field to given value.

### HasTrackingId

`func (o *SearchFormDefinitionsByTenantV1401Response) HasTrackingId() bool`

HasTrackingId returns a boolean if a field has been set.


