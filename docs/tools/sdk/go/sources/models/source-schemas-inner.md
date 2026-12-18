# SourceSchemasInner

# SourceSchemasInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of object being referenced. | [optional] 
**Id** | Pointer to **string** | Schema ID. | [optional] 
**Name** | Pointer to **string** | Schema's human-readable display name. | [optional] 
**Configuration** | Pointer to **map[string]interface\{\}** | Extra configuration of the schema, for example the group member attribute of a group schema or the dataset and resource of a resource schema. This is an empty object when the schema has no extra configuration. | [optional] [readonly] 

## Methods

### NewSourceSchemasInner

`func NewSourceSchemasInner() *SourceSchemasInner`

NewSourceSchemasInner instantiates a new SourceSchemasInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceSchemasInnerWithDefaults

`func NewSourceSchemasInnerWithDefaults() *SourceSchemasInner`

NewSourceSchemasInnerWithDefaults instantiates a new SourceSchemasInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *SourceSchemasInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *SourceSchemasInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *SourceSchemasInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *SourceSchemasInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *SourceSchemasInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *SourceSchemasInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *SourceSchemasInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *SourceSchemasInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *SourceSchemasInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *SourceSchemasInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *SourceSchemasInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *SourceSchemasInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetConfiguration

`func (o *SourceSchemasInner) GetConfiguration() map[string]interface{}`

GetConfiguration returns the Configuration field if non-nil, zero value otherwise.

### GetConfigurationOk

`func (o *SourceSchemasInner) GetConfigurationOk() (*map[string]interface{}, bool)`

GetConfigurationOk returns a tuple with the Configuration field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfiguration

`func (o *SourceSchemasInner) SetConfiguration(v map[string]interface{})`

SetConfiguration sets Configuration field to given value.

### HasConfiguration

`func (o *SourceSchemasInner) HasConfiguration() bool`

HasConfiguration returns a boolean if a field has been set.


