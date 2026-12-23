# ConnectorDetailDatasetsInner

# ConnectorDetailDatasetsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | The dataset ID. | [optional] 
**Name** | Pointer to **string** | The dataset name. | [optional] 
**Type** | Pointer to **string** | The dataset type. | [optional] 
**DisplayAttribute** | Pointer to **string** | The attribute used as the display name. | [optional] 
**IdentityAttribute** | Pointer to **string** | The attribute used as the unique identity. | [optional] 
**GroupAttribute** | Pointer to **string** | The attribute that holds group membership. | [optional] 
**AttributeReferences** | Pointer to **map[string]interface\{\}** | References from attributes of this dataset to other datasets, by attribute name. | [optional] 
**Schema** | Pointer to **map[string]interface\{\}** | The JSON schema of the dataset. | [optional] 

## Methods

### NewConnectorDetailDatasetsInner

`func NewConnectorDetailDatasetsInner() *ConnectorDetailDatasetsInner`

NewConnectorDetailDatasetsInner instantiates a new ConnectorDetailDatasetsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorDetailDatasetsInnerWithDefaults

`func NewConnectorDetailDatasetsInnerWithDefaults() *ConnectorDetailDatasetsInner`

NewConnectorDetailDatasetsInnerWithDefaults instantiates a new ConnectorDetailDatasetsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ConnectorDetailDatasetsInner) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ConnectorDetailDatasetsInner) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ConnectorDetailDatasetsInner) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *ConnectorDetailDatasetsInner) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *ConnectorDetailDatasetsInner) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ConnectorDetailDatasetsInner) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ConnectorDetailDatasetsInner) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ConnectorDetailDatasetsInner) HasName() bool`

HasName returns a boolean if a field has been set.

### GetType

`func (o *ConnectorDetailDatasetsInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ConnectorDetailDatasetsInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ConnectorDetailDatasetsInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ConnectorDetailDatasetsInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetDisplayAttribute

`func (o *ConnectorDetailDatasetsInner) GetDisplayAttribute() string`

GetDisplayAttribute returns the DisplayAttribute field if non-nil, zero value otherwise.

### GetDisplayAttributeOk

`func (o *ConnectorDetailDatasetsInner) GetDisplayAttributeOk() (*string, bool)`

GetDisplayAttributeOk returns a tuple with the DisplayAttribute field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisplayAttribute

`func (o *ConnectorDetailDatasetsInner) SetDisplayAttribute(v string)`

SetDisplayAttribute sets DisplayAttribute field to given value.

### HasDisplayAttribute

`func (o *ConnectorDetailDatasetsInner) HasDisplayAttribute() bool`

HasDisplayAttribute returns a boolean if a field has been set.

### GetIdentityAttribute

`func (o *ConnectorDetailDatasetsInner) GetIdentityAttribute() string`

GetIdentityAttribute returns the IdentityAttribute field if non-nil, zero value otherwise.

### GetIdentityAttributeOk

`func (o *ConnectorDetailDatasetsInner) GetIdentityAttributeOk() (*string, bool)`

GetIdentityAttributeOk returns a tuple with the IdentityAttribute field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentityAttribute

`func (o *ConnectorDetailDatasetsInner) SetIdentityAttribute(v string)`

SetIdentityAttribute sets IdentityAttribute field to given value.

### HasIdentityAttribute

`func (o *ConnectorDetailDatasetsInner) HasIdentityAttribute() bool`

HasIdentityAttribute returns a boolean if a field has been set.

### GetGroupAttribute

`func (o *ConnectorDetailDatasetsInner) GetGroupAttribute() string`

GetGroupAttribute returns the GroupAttribute field if non-nil, zero value otherwise.

### GetGroupAttributeOk

`func (o *ConnectorDetailDatasetsInner) GetGroupAttributeOk() (*string, bool)`

GetGroupAttributeOk returns a tuple with the GroupAttribute field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGroupAttribute

`func (o *ConnectorDetailDatasetsInner) SetGroupAttribute(v string)`

SetGroupAttribute sets GroupAttribute field to given value.

### HasGroupAttribute

`func (o *ConnectorDetailDatasetsInner) HasGroupAttribute() bool`

HasGroupAttribute returns a boolean if a field has been set.

### GetAttributeReferences

`func (o *ConnectorDetailDatasetsInner) GetAttributeReferences() map[string]interface{}`

GetAttributeReferences returns the AttributeReferences field if non-nil, zero value otherwise.

### GetAttributeReferencesOk

`func (o *ConnectorDetailDatasetsInner) GetAttributeReferencesOk() (*map[string]interface{}, bool)`

GetAttributeReferencesOk returns a tuple with the AttributeReferences field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributeReferences

`func (o *ConnectorDetailDatasetsInner) SetAttributeReferences(v map[string]interface{})`

SetAttributeReferences sets AttributeReferences field to given value.

### HasAttributeReferences

`func (o *ConnectorDetailDatasetsInner) HasAttributeReferences() bool`

HasAttributeReferences returns a boolean if a field has been set.

### GetSchema

`func (o *ConnectorDetailDatasetsInner) GetSchema() map[string]interface{}`

GetSchema returns the Schema field if non-nil, zero value otherwise.

### GetSchemaOk

`func (o *ConnectorDetailDatasetsInner) GetSchemaOk() (*map[string]interface{}, bool)`

GetSchemaOk returns a tuple with the Schema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSchema

`func (o *ConnectorDetailDatasetsInner) SetSchema(v map[string]interface{})`

SetSchema sets Schema field to given value.

### HasSchema

`func (o *ConnectorDetailDatasetsInner) HasSchema() bool`

HasSchema returns a boolean if a field has been set.


