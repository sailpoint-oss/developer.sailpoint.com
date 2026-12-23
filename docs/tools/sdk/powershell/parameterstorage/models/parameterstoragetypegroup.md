# Parameterstoragetypegroup

# Parameterstoragetypegroup

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The ID of the group. The IDs of the parameter types in the group start with it. | [required]
**Label** | **String** | The display name of the group, in the language of the request. | [required]
**Parameters** | [**[]Parameterstoragetypespecification**](parameterstoragetypespecification) | The parameter types in the group. | [required]

## Examples

- Prepare the resource
```powershell
$Parameterstoragetypegroup = Initialize-Parameterstoragetypegroup  -Id 1. `
 -Label Authentication `
 -Parameters null
```

- Convert the resource to JSON
```powershell
$Parameterstoragetypegroup | ConvertTo-JSON
```


[[Back to top]](#) 

