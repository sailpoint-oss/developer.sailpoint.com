# RoleInsightsRole

# RoleInsightsRole

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | Role name | [optional] 
**Id** | **String** | Role id | [optional] 
**Description** | **String** | Role description | [optional] 
**OwnerName** | **String** | Role owner name | [optional] 
**OwnerId** | **String** | Role owner id | [optional] 
**PrivilegeLevel** | **String** | The privilege level of the role. | [optional] 

## Examples

- Prepare the resource
```powershell
$RoleInsightsRole = Initialize-RoleInsightsRole  -Name Software Engineer `
 -Id 1467e61e-f284-439c-ba2d-c6cc11cf0941 `
 -Description Person who develops software `
 -OwnerName Bob `
 -OwnerId 1467e61e-f284-439c-ba2d-c6cc11cf0941 `
 -PrivilegeLevel HIGH
```

- Convert the resource to JSON
```powershell
$RoleInsightsRole | ConvertTo-JSON
```


[[Back to top]](#) 

