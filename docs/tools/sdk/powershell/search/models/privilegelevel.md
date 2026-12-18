# Privilegelevel

# Privilegelevel

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Direct** | **String** | Privilege level that is set directly on the object. | [optional] 
**Effective** | **String** | Privilege level that is in effect for the object. | [optional] 
**SetBy** | **String** | Who or what set the privilege level. | [optional] 
**SetByType** | **String** | How the privilege level was set. | [optional] 

## Examples

- Prepare the resource
```powershell
$Privilegelevel = Initialize-Privilegelevel  -Direct HIGH `
 -Effective HIGH `
 -SetBy SAILPOINT_MIGRATION `
 -SetByType OVERRIDE
```

- Convert the resource to JSON
```powershell
$Privilegelevel | ConvertTo-JSON
```


[[Back to top]](#) 

