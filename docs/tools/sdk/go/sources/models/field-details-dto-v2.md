# FieldDetailsDtoV2

# FieldDetailsDtoV2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | The name of the attribute. | [optional] 
**Transform** | Pointer to **map[string]interface\{\}** | The transform to apply to the field. This is null when the field has no transform. | [optional] [default to \{\}]
**Attributes** | Pointer to **map[string]interface\{\}** | Attributes required for the transform | [optional] 
**IsRequired** | Pointer to **bool** | Flag indicating whether or not the attribute is required. | [optional] [readonly] [default to false]
**Type** | Pointer to **NullableString** | The type of the attribute. This is null when no type is set.  string: For text-based data.  int: For whole numbers.  long: For larger whole numbers.  date: For date and time values.  boolean: For true/false values.  secret: For sensitive data like passwords, which will be masked and encrypted.  | [optional] 
**IsMultiValued** | Pointer to **bool** | Flag indicating whether or not the attribute is multi-valued. | [optional] [default to false]

## Methods

### NewFieldDetailsDtoV2

`func NewFieldDetailsDtoV2() *FieldDetailsDtoV2`

NewFieldDetailsDtoV2 instantiates a new FieldDetailsDtoV2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewFieldDetailsDtoV2WithDefaults

`func NewFieldDetailsDtoV2WithDefaults() *FieldDetailsDtoV2`

NewFieldDetailsDtoV2WithDefaults instantiates a new FieldDetailsDtoV2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *FieldDetailsDtoV2) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *FieldDetailsDtoV2) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *FieldDetailsDtoV2) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *FieldDetailsDtoV2) HasName() bool`

HasName returns a boolean if a field has been set.

### GetTransform

`func (o *FieldDetailsDtoV2) GetTransform() map[string]interface{}`

GetTransform returns the Transform field if non-nil, zero value otherwise.

### GetTransformOk

`func (o *FieldDetailsDtoV2) GetTransformOk() (*map[string]interface{}, bool)`

GetTransformOk returns a tuple with the Transform field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTransform

`func (o *FieldDetailsDtoV2) SetTransform(v map[string]interface{})`

SetTransform sets Transform field to given value.

### HasTransform

`func (o *FieldDetailsDtoV2) HasTransform() bool`

HasTransform returns a boolean if a field has been set.

### SetTransformNil

`func (o *FieldDetailsDtoV2) SetTransformNil(b bool)`

 SetTransformNil sets the value for Transform to be an explicit nil

### UnsetTransform
`func (o *FieldDetailsDtoV2) UnsetTransform()`

UnsetTransform ensures that no value is present for Transform, not even an explicit nil
### GetAttributes

`func (o *FieldDetailsDtoV2) GetAttributes() map[string]interface{}`

GetAttributes returns the Attributes field if non-nil, zero value otherwise.

### GetAttributesOk

`func (o *FieldDetailsDtoV2) GetAttributesOk() (*map[string]interface{}, bool)`

GetAttributesOk returns a tuple with the Attributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributes

`func (o *FieldDetailsDtoV2) SetAttributes(v map[string]interface{})`

SetAttributes sets Attributes field to given value.

### HasAttributes

`func (o *FieldDetailsDtoV2) HasAttributes() bool`

HasAttributes returns a boolean if a field has been set.

### GetIsRequired

`func (o *FieldDetailsDtoV2) GetIsRequired() bool`

GetIsRequired returns the IsRequired field if non-nil, zero value otherwise.

### GetIsRequiredOk

`func (o *FieldDetailsDtoV2) GetIsRequiredOk() (*bool, bool)`

GetIsRequiredOk returns a tuple with the IsRequired field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsRequired

`func (o *FieldDetailsDtoV2) SetIsRequired(v bool)`

SetIsRequired sets IsRequired field to given value.

### HasIsRequired

`func (o *FieldDetailsDtoV2) HasIsRequired() bool`

HasIsRequired returns a boolean if a field has been set.

### GetType

`func (o *FieldDetailsDtoV2) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *FieldDetailsDtoV2) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *FieldDetailsDtoV2) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *FieldDetailsDtoV2) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *FieldDetailsDtoV2) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *FieldDetailsDtoV2) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetIsMultiValued

`func (o *FieldDetailsDtoV2) GetIsMultiValued() bool`

GetIsMultiValued returns the IsMultiValued field if non-nil, zero value otherwise.

### GetIsMultiValuedOk

`func (o *FieldDetailsDtoV2) GetIsMultiValuedOk() (*bool, bool)`

GetIsMultiValuedOk returns a tuple with the IsMultiValued field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsMultiValued

`func (o *FieldDetailsDtoV2) SetIsMultiValued(v bool)`

SetIsMultiValued sets IsMultiValued field to given value.

### HasIsMultiValued

`func (o *FieldDetailsDtoV2) HasIsMultiValued() bool`

HasIsMultiValued returns a boolean if a field has been set.


