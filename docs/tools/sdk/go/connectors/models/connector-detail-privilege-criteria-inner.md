# ConnectorDetailPrivilegeCriteriaInner

# ConnectorDetailPrivilegeCriteriaInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | The kind of privilege criteria. | [optional] 
**TargetAction** | Pointer to **string** | The privilege level to assign when the criteria match. | [optional] 
**Version** | Pointer to **string** | The version of the criteria definition. | [optional] 
**Children** | Pointer to **[]map[string]interface\{\}** | The criteria conditions. Each condition names a target type, a property, an operator and values. | [optional] 

## Methods

### NewConnectorDetailPrivilegeCriteriaInner

`func NewConnectorDetailPrivilegeCriteriaInner() *ConnectorDetailPrivilegeCriteriaInner`

NewConnectorDetailPrivilegeCriteriaInner instantiates a new ConnectorDetailPrivilegeCriteriaInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorDetailPrivilegeCriteriaInnerWithDefaults

`func NewConnectorDetailPrivilegeCriteriaInnerWithDefaults() *ConnectorDetailPrivilegeCriteriaInner`

NewConnectorDetailPrivilegeCriteriaInnerWithDefaults instantiates a new ConnectorDetailPrivilegeCriteriaInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ConnectorDetailPrivilegeCriteriaInner) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ConnectorDetailPrivilegeCriteriaInner) HasType() bool`

HasType returns a boolean if a field has been set.

### GetTargetAction

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetTargetAction() string`

GetTargetAction returns the TargetAction field if non-nil, zero value otherwise.

### GetTargetActionOk

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetTargetActionOk() (*string, bool)`

GetTargetActionOk returns a tuple with the TargetAction field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTargetAction

`func (o *ConnectorDetailPrivilegeCriteriaInner) SetTargetAction(v string)`

SetTargetAction sets TargetAction field to given value.

### HasTargetAction

`func (o *ConnectorDetailPrivilegeCriteriaInner) HasTargetAction() bool`

HasTargetAction returns a boolean if a field has been set.

### GetVersion

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetVersion() string`

GetVersion returns the Version field if non-nil, zero value otherwise.

### GetVersionOk

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetVersionOk() (*string, bool)`

GetVersionOk returns a tuple with the Version field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVersion

`func (o *ConnectorDetailPrivilegeCriteriaInner) SetVersion(v string)`

SetVersion sets Version field to given value.

### HasVersion

`func (o *ConnectorDetailPrivilegeCriteriaInner) HasVersion() bool`

HasVersion returns a boolean if a field has been set.

### GetChildren

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetChildren() []map[string]interface{}`

GetChildren returns the Children field if non-nil, zero value otherwise.

### GetChildrenOk

`func (o *ConnectorDetailPrivilegeCriteriaInner) GetChildrenOk() (*[]map[string]interface{}, bool)`

GetChildrenOk returns a tuple with the Children field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChildren

`func (o *ConnectorDetailPrivilegeCriteriaInner) SetChildren(v []map[string]interface{})`

SetChildren sets Children field to given value.

### HasChildren

`func (o *ConnectorDetailPrivilegeCriteriaInner) HasChildren() bool`

HasChildren returns a boolean if a field has been set.


