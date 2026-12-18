# Schedule3Config

# Schedule3Config

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DatasetIds** | Pointer to **[]string** | IDs of the datasets that the scheduled aggregation covers. | [optional] 

## Methods

### NewSchedule3Config

`func NewSchedule3Config() *Schedule3Config`

NewSchedule3Config instantiates a new Schedule3Config object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSchedule3ConfigWithDefaults

`func NewSchedule3ConfigWithDefaults() *Schedule3Config`

NewSchedule3ConfigWithDefaults instantiates a new Schedule3Config object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDatasetIds

`func (o *Schedule3Config) GetDatasetIds() []string`

GetDatasetIds returns the DatasetIds field if non-nil, zero value otherwise.

### GetDatasetIdsOk

`func (o *Schedule3Config) GetDatasetIdsOk() (*[]string, bool)`

GetDatasetIdsOk returns a tuple with the DatasetIds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDatasetIds

`func (o *Schedule3Config) SetDatasetIds(v []string)`

SetDatasetIds sets DatasetIds field to given value.

### HasDatasetIds

`func (o *Schedule3Config) HasDatasetIds() bool`

HasDatasetIds returns a boolean if a field has been set.

### SetDatasetIdsNil

`func (o *Schedule3Config) SetDatasetIdsNil(b bool)`

 SetDatasetIdsNil sets the value for DatasetIds to be an explicit nil

### UnsetDatasetIds
`func (o *Schedule3Config) UnsetDatasetIds()`

UnsetDatasetIds ensures that no value is present for DatasetIds, not even an explicit nil

