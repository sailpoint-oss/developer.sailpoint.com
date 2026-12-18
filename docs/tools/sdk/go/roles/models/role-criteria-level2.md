# RoleCriteriaLevel2

# RoleCriteriaLevel2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Operation** | Pointer to **RoleCriteriaOperation** |  | [optional] 
**Key** | Pointer to [**NullableRoleCriteriaKey**](role-criteria-key) |  | [optional] 
**StringValue** | Pointer to **NullableString** | String value to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. If this criteria is a leaf node, that is, if the operation is one of EQUALS, NOT_EQUALS, CONTAINS, DOES_NOT_CONTAIN, STARTS_WITH, or ENDS_WITH, this field is required. Otherwise, specifying it is an error. | [optional] 
**Values** | Pointer to **[]string** | List of values to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. Use either this field or stringValue for a leaf node, not both. More than one value is allowed only with the EQUALS operation, and the criteria then matches any of the values. It is null when stringValue is used and for AND and OR nodes. | [optional] 
**Children** | Pointer to [**[]RoleCriteriaLevel3**](role-criteria-level3) | Array of child criteria. Required if the operation is AND or OR, otherwise it must be left null. A maximum of three levels of criteria are supported, including leaf nodes. Additionally, AND nodes can only be children or OR nodes and vice-versa. | [optional] 

## Methods

### NewRoleCriteriaLevel2

`func NewRoleCriteriaLevel2() *RoleCriteriaLevel2`

NewRoleCriteriaLevel2 instantiates a new RoleCriteriaLevel2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewRoleCriteriaLevel2WithDefaults

`func NewRoleCriteriaLevel2WithDefaults() *RoleCriteriaLevel2`

NewRoleCriteriaLevel2WithDefaults instantiates a new RoleCriteriaLevel2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetOperation

`func (o *RoleCriteriaLevel2) GetOperation() RoleCriteriaOperation`

GetOperation returns the Operation field if non-nil, zero value otherwise.

### GetOperationOk

`func (o *RoleCriteriaLevel2) GetOperationOk() (*RoleCriteriaOperation, bool)`

GetOperationOk returns a tuple with the Operation field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOperation

`func (o *RoleCriteriaLevel2) SetOperation(v RoleCriteriaOperation)`

SetOperation sets Operation field to given value.

### HasOperation

`func (o *RoleCriteriaLevel2) HasOperation() bool`

HasOperation returns a boolean if a field has been set.

### GetKey

`func (o *RoleCriteriaLevel2) GetKey() RoleCriteriaKey`

GetKey returns the Key field if non-nil, zero value otherwise.

### GetKeyOk

`func (o *RoleCriteriaLevel2) GetKeyOk() (*RoleCriteriaKey, bool)`

GetKeyOk returns a tuple with the Key field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetKey

`func (o *RoleCriteriaLevel2) SetKey(v RoleCriteriaKey)`

SetKey sets Key field to given value.

### HasKey

`func (o *RoleCriteriaLevel2) HasKey() bool`

HasKey returns a boolean if a field has been set.

### SetKeyNil

`func (o *RoleCriteriaLevel2) SetKeyNil(b bool)`

 SetKeyNil sets the value for Key to be an explicit nil

### UnsetKey
`func (o *RoleCriteriaLevel2) UnsetKey()`

UnsetKey ensures that no value is present for Key, not even an explicit nil
### GetStringValue

`func (o *RoleCriteriaLevel2) GetStringValue() string`

GetStringValue returns the StringValue field if non-nil, zero value otherwise.

### GetStringValueOk

`func (o *RoleCriteriaLevel2) GetStringValueOk() (*string, bool)`

GetStringValueOk returns a tuple with the StringValue field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStringValue

`func (o *RoleCriteriaLevel2) SetStringValue(v string)`

SetStringValue sets StringValue field to given value.

### HasStringValue

`func (o *RoleCriteriaLevel2) HasStringValue() bool`

HasStringValue returns a boolean if a field has been set.

### SetStringValueNil

`func (o *RoleCriteriaLevel2) SetStringValueNil(b bool)`

 SetStringValueNil sets the value for StringValue to be an explicit nil

### UnsetStringValue
`func (o *RoleCriteriaLevel2) UnsetStringValue()`

UnsetStringValue ensures that no value is present for StringValue, not even an explicit nil
### GetValues

`func (o *RoleCriteriaLevel2) GetValues() []string`

GetValues returns the Values field if non-nil, zero value otherwise.

### GetValuesOk

`func (o *RoleCriteriaLevel2) GetValuesOk() (*[]string, bool)`

GetValuesOk returns a tuple with the Values field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValues

`func (o *RoleCriteriaLevel2) SetValues(v []string)`

SetValues sets Values field to given value.

### HasValues

`func (o *RoleCriteriaLevel2) HasValues() bool`

HasValues returns a boolean if a field has been set.

### SetValuesNil

`func (o *RoleCriteriaLevel2) SetValuesNil(b bool)`

 SetValuesNil sets the value for Values to be an explicit nil

### UnsetValues
`func (o *RoleCriteriaLevel2) UnsetValues()`

UnsetValues ensures that no value is present for Values, not even an explicit nil
### GetChildren

`func (o *RoleCriteriaLevel2) GetChildren() []RoleCriteriaLevel3`

GetChildren returns the Children field if non-nil, zero value otherwise.

### GetChildrenOk

`func (o *RoleCriteriaLevel2) GetChildrenOk() (*[]RoleCriteriaLevel3, bool)`

GetChildrenOk returns a tuple with the Children field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChildren

`func (o *RoleCriteriaLevel2) SetChildren(v []RoleCriteriaLevel3)`

SetChildren sets Children field to given value.

### HasChildren

`func (o *RoleCriteriaLevel2) HasChildren() bool`

HasChildren returns a boolean if a field has been set.

### SetChildrenNil

`func (o *RoleCriteriaLevel2) SetChildrenNil(b bool)`

 SetChildrenNil sets the value for Children to be an explicit nil

### UnsetChildren
`func (o *RoleCriteriaLevel2) UnsetChildren()`

UnsetChildren ensures that no value is present for Children, not even an explicit nil

