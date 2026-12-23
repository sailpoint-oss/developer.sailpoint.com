# Parameterstoragefieldspecification

# Parameterstoragefieldspecification

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | The name of the field in `publicFields` or `privateFields`. | [required]
**Label** | **String** | The display name of the field, in the language of the request. | [required]
**Type** |  **Enum** [  "string",    "string[]",    "int",    "enum" ] | The value type of the field. | [required]
**VarPrivate** | **Boolean** | True when the field is stored in the encrypted `privateFields`, false when it is in `publicFields`. | [required]
**NewLabel** | **String** | The display label for entering a new value of a private field. Present only for private fields. | [optional] 
**UpdateLabel** | **String** | The display label for the action that updates a private field. Present only for private fields. | [optional] 
**UpdatedAtLabel** | **String** | The display label for the time a private field was last updated. Present only for private fields. | [optional] 
**Options** | [**[]ParameterstoragefieldspecificationOptionsInner**](parameterstoragefieldspecification-options-inner) | The allowed values of an `enum` field. | [optional] 
**Default** | **Int32** | The default value of the field, when it has one. | [optional] 

## Examples

- Prepare the resource
```powershell
$Parameterstoragefieldspecification = Initialize-Parameterstoragefieldspecification  -Name password `
 -Label Password `
 -Type string `
 -VarPrivate true `
 -NewLabel New Password `
 -UpdateLabel Update Password `
 -UpdatedAtLabel Password last updated `
 -Options null `
 -Default 389
```

- Convert the resource to JSON
```powershell
$Parameterstoragefieldspecification | ConvertTo-JSON
```


[[Back to top]](#) 

