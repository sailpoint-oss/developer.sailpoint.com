# MultiHostIntegrationTemplateType

# MultiHostIntegrationTemplateType

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | This is the name of the type. | [optional] 
**Type** | **String** | This is the type value for the type. | [required]
**ScriptName** | **String** | This is the scriptName attribute value for the type. | [required]
**Generic** | **Boolean** | True if the type is a generic connector (for example JDBC or AIX) that can be used as a Multi-Host Integration, false if it is a dedicated Multi-Host connector. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$MultiHostIntegrationTemplateType = Initialize-MultiHostIntegrationTemplateType  -Name aName `
 -Type aType `
 -ScriptName aScriptName `
 -Generic false
```

- Convert the resource to JSON
```powershell
$MultiHostIntegrationTemplateType | ConvertTo-JSON
```


[[Back to top]](#) 

