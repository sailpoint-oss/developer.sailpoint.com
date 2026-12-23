# ExpressionMetadata

# ExpressionMetadata

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SourceId** | Pointer to **NullableString** | The ID of the source whose account attribute the expression uses. | [optional] 
**SchemaId** | Pointer to **NullableString** | The ID of the account schema whose attribute the expression uses. | [optional] 
**SchemaName** | Pointer to **NullableString** | The name of the account schema whose attribute the expression uses. | [optional] 
**ExtraExpression** | Pointer to [**NullableExpression**](expression) | An additional expression that is evaluated together with this expression. | [optional] 
**IsAMM** | Pointer to **NullableBool** | Indicates whether the expression uses an access model metadata attribute. | [optional] [default to false]

## Methods

### NewExpressionMetadata

`func NewExpressionMetadata() *ExpressionMetadata`

NewExpressionMetadata instantiates a new ExpressionMetadata object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewExpressionMetadataWithDefaults

`func NewExpressionMetadataWithDefaults() *ExpressionMetadata`

NewExpressionMetadataWithDefaults instantiates a new ExpressionMetadata object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetSourceId

`func (o *ExpressionMetadata) GetSourceId() string`

GetSourceId returns the SourceId field if non-nil, zero value otherwise.

### GetSourceIdOk

`func (o *ExpressionMetadata) GetSourceIdOk() (*string, bool)`

GetSourceIdOk returns a tuple with the SourceId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceId

`func (o *ExpressionMetadata) SetSourceId(v string)`

SetSourceId sets SourceId field to given value.

### HasSourceId

`func (o *ExpressionMetadata) HasSourceId() bool`

HasSourceId returns a boolean if a field has been set.

### SetSourceIdNil

`func (o *ExpressionMetadata) SetSourceIdNil(b bool)`

 SetSourceIdNil sets the value for SourceId to be an explicit nil

### UnsetSourceId
`func (o *ExpressionMetadata) UnsetSourceId()`

UnsetSourceId ensures that no value is present for SourceId, not even an explicit nil
### GetSchemaId

`func (o *ExpressionMetadata) GetSchemaId() string`

GetSchemaId returns the SchemaId field if non-nil, zero value otherwise.

### GetSchemaIdOk

`func (o *ExpressionMetadata) GetSchemaIdOk() (*string, bool)`

GetSchemaIdOk returns a tuple with the SchemaId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSchemaId

`func (o *ExpressionMetadata) SetSchemaId(v string)`

SetSchemaId sets SchemaId field to given value.

### HasSchemaId

`func (o *ExpressionMetadata) HasSchemaId() bool`

HasSchemaId returns a boolean if a field has been set.

### SetSchemaIdNil

`func (o *ExpressionMetadata) SetSchemaIdNil(b bool)`

 SetSchemaIdNil sets the value for SchemaId to be an explicit nil

### UnsetSchemaId
`func (o *ExpressionMetadata) UnsetSchemaId()`

UnsetSchemaId ensures that no value is present for SchemaId, not even an explicit nil
### GetSchemaName

`func (o *ExpressionMetadata) GetSchemaName() string`

GetSchemaName returns the SchemaName field if non-nil, zero value otherwise.

### GetSchemaNameOk

`func (o *ExpressionMetadata) GetSchemaNameOk() (*string, bool)`

GetSchemaNameOk returns a tuple with the SchemaName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSchemaName

`func (o *ExpressionMetadata) SetSchemaName(v string)`

SetSchemaName sets SchemaName field to given value.

### HasSchemaName

`func (o *ExpressionMetadata) HasSchemaName() bool`

HasSchemaName returns a boolean if a field has been set.

### SetSchemaNameNil

`func (o *ExpressionMetadata) SetSchemaNameNil(b bool)`

 SetSchemaNameNil sets the value for SchemaName to be an explicit nil

### UnsetSchemaName
`func (o *ExpressionMetadata) UnsetSchemaName()`

UnsetSchemaName ensures that no value is present for SchemaName, not even an explicit nil
### GetExtraExpression

`func (o *ExpressionMetadata) GetExtraExpression() Expression`

GetExtraExpression returns the ExtraExpression field if non-nil, zero value otherwise.

### GetExtraExpressionOk

`func (o *ExpressionMetadata) GetExtraExpressionOk() (*Expression, bool)`

GetExtraExpressionOk returns a tuple with the ExtraExpression field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExtraExpression

`func (o *ExpressionMetadata) SetExtraExpression(v Expression)`

SetExtraExpression sets ExtraExpression field to given value.

### HasExtraExpression

`func (o *ExpressionMetadata) HasExtraExpression() bool`

HasExtraExpression returns a boolean if a field has been set.

### SetExtraExpressionNil

`func (o *ExpressionMetadata) SetExtraExpressionNil(b bool)`

 SetExtraExpressionNil sets the value for ExtraExpression to be an explicit nil

### UnsetExtraExpression
`func (o *ExpressionMetadata) UnsetExtraExpression()`

UnsetExtraExpression ensures that no value is present for ExtraExpression, not even an explicit nil
### GetIsAMM

`func (o *ExpressionMetadata) GetIsAMM() bool`

GetIsAMM returns the IsAMM field if non-nil, zero value otherwise.

### GetIsAMMOk

`func (o *ExpressionMetadata) GetIsAMMOk() (*bool, bool)`

GetIsAMMOk returns a tuple with the IsAMM field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsAMM

`func (o *ExpressionMetadata) SetIsAMM(v bool)`

SetIsAMM sets IsAMM field to given value.

### HasIsAMM

`func (o *ExpressionMetadata) HasIsAMM() bool`

HasIsAMM returns a boolean if a field has been set.

### SetIsAMMNil

`func (o *ExpressionMetadata) SetIsAMMNil(b bool)`

 SetIsAMMNil sets the value for IsAMM to be an explicit nil

### UnsetIsAMM
`func (o *ExpressionMetadata) UnsetIsAMM()`

UnsetIsAMM ensures that no value is present for IsAMM, not even an explicit nil

