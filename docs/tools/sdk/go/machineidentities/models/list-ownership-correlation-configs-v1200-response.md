# ListOwnershipCorrelationConfigsV1200Response

# ListOwnershipCorrelationConfigsV1200Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Configs** | [**[]CorrelationConfig**](correlation-config) | The correlation configs of the source resource. | 

## Methods

### NewListOwnershipCorrelationConfigsV1200Response

`func NewListOwnershipCorrelationConfigsV1200Response(configs []CorrelationConfig, ) *ListOwnershipCorrelationConfigsV1200Response`

NewListOwnershipCorrelationConfigsV1200Response instantiates a new ListOwnershipCorrelationConfigsV1200Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewListOwnershipCorrelationConfigsV1200ResponseWithDefaults

`func NewListOwnershipCorrelationConfigsV1200ResponseWithDefaults() *ListOwnershipCorrelationConfigsV1200Response`

NewListOwnershipCorrelationConfigsV1200ResponseWithDefaults instantiates a new ListOwnershipCorrelationConfigsV1200Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetConfigs

`func (o *ListOwnershipCorrelationConfigsV1200Response) GetConfigs() []CorrelationConfig`

GetConfigs returns the Configs field if non-nil, zero value otherwise.

### GetConfigsOk

`func (o *ListOwnershipCorrelationConfigsV1200Response) GetConfigsOk() (*[]CorrelationConfig, bool)`

GetConfigsOk returns a tuple with the Configs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfigs

`func (o *ListOwnershipCorrelationConfigsV1200Response) SetConfigs(v []CorrelationConfig)`

SetConfigs sets Configs field to given value.



