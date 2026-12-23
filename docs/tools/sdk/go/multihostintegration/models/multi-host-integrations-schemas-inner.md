# MultiHostIntegrationsSchemasInner

# MultiHostIntegrationsSchemasInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | Type of object being referenced. | [optional] 
**Id** | Pointer to **string** | Schema ID. | [optional] 
**Name** | Pointer to **string** | Schema's human-readable display name. | [optional] 
**Configuration** | Pointer to **map[string]interface\{\}** | Extra configuration of the schema, for example the group member attribute of a group schema. This is an empty object when the schema has no extra configuration. | [optional] [readonly] 

## Methods

### NewMultiHostIntegrationsSchemasInner

`func NewMultiHostIntegrationsSchemasInner() *MultiHostIntegrationsSchemasInner`

NewMultiHostIntegrationsSchemasInner instantiates a new MultiHostIntegrationsSchemasInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMultiHostIntegrationsSchemasInnerWithDefaults

`func NewMultiHostIntegrationsSchemasInnerWithDefaults() *MultiHostIntegrationsSchemasInner`

NewMultiHostIntegrationsSchemasInnerWithDefaults instantiates a new MultiHostIntegrationsSchemasInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *MultiHostIntegrationsSchemasInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *MultiHostIntegrationsSchemasInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *MultiHostIntegrationsSchemasInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *MultiHostIntegrationsSchemasInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *MultiHostIntegrationsSchemasInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *MultiHostIntegrationsSchemasInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *MultiHostIntegrationsSchemasInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *MultiHostIntegrationsSchemasInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *MultiHostIntegrationsSchemasInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *MultiHostIntegrationsSchemasInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *MultiHostIntegrationsSchemasInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *MultiHostIntegrationsSchemasInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetConfiguration

`func (o *MultiHostIntegrationsSchemasInner) GetConfiguration() map[string]interface{}`

GetConfiguration returns the Configuration field if non-nil, zero value otherwise.

### GetConfigurationOk

`func (o *MultiHostIntegrationsSchemasInner) GetConfigurationOk() (*map[string]interface{}, bool)`

GetConfigurationOk returns a tuple with the Configuration field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfiguration

`func (o *MultiHostIntegrationsSchemasInner) SetConfiguration(v map[string]interface{})`

SetConfiguration sets Configuration field to given value.

### HasConfiguration

`func (o *MultiHostIntegrationsSchemasInner) HasConfiguration() bool`

HasConfiguration returns a boolean if a field has been set.


