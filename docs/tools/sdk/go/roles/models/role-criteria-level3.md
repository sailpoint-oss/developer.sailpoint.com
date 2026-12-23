# RoleCriteriaLevel3

# RoleCriteriaLevel3

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Operation** | Pointer to **RoleCriteriaOperation** |  | [optional] 
**Key** | Pointer to [**NullableRoleCriteriaKey**](role-criteria-key) |  | [optional] 
**StringValue** | Pointer to **NullableString** | String value to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. If this criteria is a leaf node, that is, if the operation is one of EQUALS, NOT_EQUALS, CONTAINS, DOES_NOT_CONTAIN, STARTS_WITH, or ENDS_WITH, this field is required. Otherwise, specifying it is an error. | [optional] 
**Values** | Pointer to **[]string** | List of values to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. Use either this field or stringValue for a leaf node, not both. More than one value is allowed only with the EQUALS operation, and the criteria then matches any of the values. It is null when stringValue is used and for AND and OR nodes. | [optional] 
**Children** | Pointer to **[]map[string]interface\{\}** | Always null. Criteria at the third level must be leaf nodes, because a maximum of three levels of criteria is supported. | [optional] 

## Methods

### NewRoleCriteriaLevel3

`func NewRoleCriteriaLevel3() *RoleCriteriaLevel3`

NewRoleCriteriaLevel3 instantiates a new RoleCriteriaLevel3 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewRoleCriteriaLevel3WithDefaults

`func NewRoleCriteriaLevel3WithDefaults() *RoleCriteriaLevel3`

NewRoleCriteriaLevel3WithDefaults instantiates a new RoleCriteriaLevel3 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetOperation

`func (o *RoleCriteriaLevel3) GetOperation() RoleCriteriaOperation`

GetOperation returns the Operation field if non-nil, zero value otherwise.

### GetOperationOk

`func (o *RoleCriteriaLevel3) GetOperationOk() (*RoleCriteriaOperation, bool)`

GetOperationOk returns a tuple with the Operation field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOperation

`func (o *RoleCriteriaLevel3) SetOperation(v RoleCriteriaOperation)`

SetOperation sets Operation field to given value.

### HasOperation

`func (o *RoleCriteriaLevel3) HasOperation() bool`

HasOperation returns a boolean if a field has been set.

### GetKey

`func (o *RoleCriteriaLevel3) GetKey() RoleCriteriaKey`

GetKey returns the Key field if non-nil, zero value otherwise.

### GetKeyOk

`func (o *RoleCriteriaLevel3) GetKeyOk() (*RoleCriteriaKey, bool)`

GetKeyOk returns a tuple with the Key field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetKey

`func (o *RoleCriteriaLevel3) SetKey(v RoleCriteriaKey)`

SetKey sets Key field to given value.

### HasKey

`func (o *RoleCriteriaLevel3) HasKey() bool`

HasKey returns a boolean if a field has been set.

### SetKeyNil

`func (o *RoleCriteriaLevel3) SetKeyNil(b bool)`

 SetKeyNil sets the value for Key to be an explicit nil

### UnsetKey
`func (o *RoleCriteriaLevel3) UnsetKey()`

UnsetKey ensures that no value is present for Key, not even an explicit nil
### GetStringValue

`func (o *RoleCriteriaLevel3) GetStringValue() string`

GetStringValue returns the StringValue field if non-nil, zero value otherwise.

### GetStringValueOk

`func (o *RoleCriteriaLevel3) GetStringValueOk() (*string, bool)`

GetStringValueOk returns a tuple with the StringValue field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStringValue

`func (o *RoleCriteriaLevel3) SetStringValue(v string)`

SetStringValue sets StringValue field to given value.

### HasStringValue

`func (o *RoleCriteriaLevel3) HasStringValue() bool`

HasStringValue returns a boolean if a field has been set.

### SetStringValueNil

`func (o *RoleCriteriaLevel3) SetStringValueNil(b bool)`

 SetStringValueNil sets the value for StringValue to be an explicit nil

### UnsetStringValue
`func (o *RoleCriteriaLevel3) UnsetStringValue()`

UnsetStringValue ensures that no value is present for StringValue, not even an explicit nil
### GetValues

`func (o *RoleCriteriaLevel3) GetValues() []string`

GetValues returns the Values field if non-nil, zero value otherwise.

### GetValuesOk

`func (o *RoleCriteriaLevel3) GetValuesOk() (*[]string, bool)`

GetValuesOk returns a tuple with the Values field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValues

`func (o *RoleCriteriaLevel3) SetValues(v []string)`

SetValues sets Values field to given value.

### HasValues

`func (o *RoleCriteriaLevel3) HasValues() bool`

HasValues returns a boolean if a field has been set.

### SetValuesNil

`func (o *RoleCriteriaLevel3) SetValuesNil(b bool)`

 SetValuesNil sets the value for Values to be an explicit nil

### UnsetValues
`func (o *RoleCriteriaLevel3) UnsetValues()`

UnsetValues ensures that no value is present for Values, not even an explicit nil
### GetChildren

`func (o *RoleCriteriaLevel3) GetChildren() []map[string]interface{}`

GetChildren returns the Children field if non-nil, zero value otherwise.

### GetChildrenOk

`func (o *RoleCriteriaLevel3) GetChildrenOk() (*[]map[string]interface{}, bool)`

GetChildrenOk returns a tuple with the Children field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChildren

`func (o *RoleCriteriaLevel3) SetChildren(v []map[string]interface{})`

SetChildren sets Children field to given value.

### HasChildren

`func (o *RoleCriteriaLevel3) HasChildren() bool`

HasChildren returns a boolean if a field has been set.

### SetChildrenNil

`func (o *RoleCriteriaLevel3) SetChildrenNil(b bool)`

 SetChildrenNil sets the value for Children to be an explicit nil

### UnsetChildren
`func (o *RoleCriteriaLevel3) UnsetChildren()`

UnsetChildren ensures that no value is present for Children, not even an explicit nil

