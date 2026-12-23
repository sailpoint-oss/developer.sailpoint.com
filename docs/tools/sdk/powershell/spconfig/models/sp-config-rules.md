# SpConfigRules

# SpConfigRules

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**TakeFromTargetRules** | [**[]SpConfigRule**](sp-config-rule) | Rules that take the value of a path from the target object instead of the source object. Null when the object type has no such rules. | [optional] 
**DefaultRules** | [**[]SpConfigRule**](sp-config-rule) | Rules that set a default value for a path in the object. Null when the object type has no default rules. | [optional] 
**Editable** | **Boolean** | Indicates whether the object can be edited. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$SpConfigRules = Initialize-SpConfigRules  -TakeFromTargetRules null `
 -DefaultRules null `
 -Editable true
```

- Convert the resource to JSON
```powershell
$SpConfigRules | ConvertTo-JSON
```


[[Back to top]](#) 

