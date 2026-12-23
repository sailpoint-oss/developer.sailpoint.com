# ExpressionMetadata

# ExpressionMetadata

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SourceId** | **String** | The ID of the source whose account attribute the expression uses. | [optional] 
**SchemaId** | **String** | The ID of the account schema whose attribute the expression uses. | [optional] 
**SchemaName** | **String** | The name of the account schema whose attribute the expression uses. | [optional] 
**ExtraExpression** | [**Expression**](expression) | An additional expression that is evaluated together with this expression. | [optional] 
**IsAMM** | **Boolean** | Indicates whether the expression uses an access model metadata attribute. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$ExpressionMetadata = Initialize-ExpressionMetadata  -SourceId 2c9180835d2e5168015d32f890ca1581 `
 -SchemaId 2c9180835d2e5168015d32f890ca1582 `
 -SchemaName account `
 -ExtraExpression null `
 -IsAMM false
```

- Convert the resource to JSON
```powershell
$ExpressionMetadata | ConvertTo-JSON
```


[[Back to top]](#) 

