# AccessRequestConfig2SodConfig

# AccessRequestConfig2SodConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**BlockRequestOnISCViolations** | Pointer to **bool** | If this is true, access requests that cause an Identity Security Cloud SoD policy violation are blocked. | [optional] [default to false]
**BlockRequestOnARMViolations** | Pointer to **bool** | If this is true, access requests that cause an Access Risk Management (ARM) SoD violation are blocked. | [optional] [default to false]
**BlockRequestOnSAPGRCViolations** | Pointer to **bool** | If this is true, access requests that cause an SAP GRC SoD violation are blocked. | [optional] [default to false]

## Methods

### NewAccessRequestConfig2SodConfig

`func NewAccessRequestConfig2SodConfig() *AccessRequestConfig2SodConfig`

NewAccessRequestConfig2SodConfig instantiates a new AccessRequestConfig2SodConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAccessRequestConfig2SodConfigWithDefaults

`func NewAccessRequestConfig2SodConfigWithDefaults() *AccessRequestConfig2SodConfig`

NewAccessRequestConfig2SodConfigWithDefaults instantiates a new AccessRequestConfig2SodConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetBlockRequestOnISCViolations

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnISCViolations() bool`

GetBlockRequestOnISCViolations returns the BlockRequestOnISCViolations field if non-nil, zero value otherwise.

### GetBlockRequestOnISCViolationsOk

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnISCViolationsOk() (*bool, bool)`

GetBlockRequestOnISCViolationsOk returns a tuple with the BlockRequestOnISCViolations field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBlockRequestOnISCViolations

`func (o *AccessRequestConfig2SodConfig) SetBlockRequestOnISCViolations(v bool)`

SetBlockRequestOnISCViolations sets BlockRequestOnISCViolations field to given value.

### HasBlockRequestOnISCViolations

`func (o *AccessRequestConfig2SodConfig) HasBlockRequestOnISCViolations() bool`

HasBlockRequestOnISCViolations returns a boolean if a field has been set.

### GetBlockRequestOnARMViolations

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnARMViolations() bool`

GetBlockRequestOnARMViolations returns the BlockRequestOnARMViolations field if non-nil, zero value otherwise.

### GetBlockRequestOnARMViolationsOk

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnARMViolationsOk() (*bool, bool)`

GetBlockRequestOnARMViolationsOk returns a tuple with the BlockRequestOnARMViolations field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBlockRequestOnARMViolations

`func (o *AccessRequestConfig2SodConfig) SetBlockRequestOnARMViolations(v bool)`

SetBlockRequestOnARMViolations sets BlockRequestOnARMViolations field to given value.

### HasBlockRequestOnARMViolations

`func (o *AccessRequestConfig2SodConfig) HasBlockRequestOnARMViolations() bool`

HasBlockRequestOnARMViolations returns a boolean if a field has been set.

### GetBlockRequestOnSAPGRCViolations

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnSAPGRCViolations() bool`

GetBlockRequestOnSAPGRCViolations returns the BlockRequestOnSAPGRCViolations field if non-nil, zero value otherwise.

### GetBlockRequestOnSAPGRCViolationsOk

`func (o *AccessRequestConfig2SodConfig) GetBlockRequestOnSAPGRCViolationsOk() (*bool, bool)`

GetBlockRequestOnSAPGRCViolationsOk returns a tuple with the BlockRequestOnSAPGRCViolations field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBlockRequestOnSAPGRCViolations

`func (o *AccessRequestConfig2SodConfig) SetBlockRequestOnSAPGRCViolations(v bool)`

SetBlockRequestOnSAPGRCViolations sets BlockRequestOnSAPGRCViolations field to given value.

### HasBlockRequestOnSAPGRCViolations

`func (o *AccessRequestConfig2SodConfig) HasBlockRequestOnSAPGRCViolations() bool`

HasBlockRequestOnSAPGRCViolations returns a boolean if a field has been set.


