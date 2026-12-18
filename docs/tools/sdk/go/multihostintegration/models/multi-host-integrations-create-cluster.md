# MultiHostIntegrationsCreateCluster

# MultiHostIntegrationsCreateCluster

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** | Type of object being referenced. Accepts `CLUSTER` or the cluster's own type as returned by the managed clusters API, for example `idn` or `standard`. | 
**Id** | **string** | Cluster ID. | 
**Name** | **string** | Cluster's human-readable display name. | 

## Methods

### NewMultiHostIntegrationsCreateCluster

`func NewMultiHostIntegrationsCreateCluster(type_ string, id string, name string, ) *MultiHostIntegrationsCreateCluster`

NewMultiHostIntegrationsCreateCluster instantiates a new MultiHostIntegrationsCreateCluster object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMultiHostIntegrationsCreateClusterWithDefaults

`func NewMultiHostIntegrationsCreateClusterWithDefaults() *MultiHostIntegrationsCreateCluster`

NewMultiHostIntegrationsCreateClusterWithDefaults instantiates a new MultiHostIntegrationsCreateCluster object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *MultiHostIntegrationsCreateCluster) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *MultiHostIntegrationsCreateCluster) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *MultiHostIntegrationsCreateCluster) SetType(v string)`

SetType sets Type field to given value.


### GetId

`func (o *MultiHostIntegrationsCreateCluster) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *MultiHostIntegrationsCreateCluster) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *MultiHostIntegrationsCreateCluster) SetId(v string)`

SetId sets Id field to given value.


### GetName

`func (o *MultiHostIntegrationsCreateCluster) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *MultiHostIntegrationsCreateCluster) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *MultiHostIntegrationsCreateCluster) SetName(v string)`

SetName sets Name field to given value.



