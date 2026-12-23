# IdentityAttributeNames

# IdentityAttributeNames

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Ids** | **[]String** | List of identity attributes' technical names. | [optional] 
**EnsureNotUsedInCorrelation** | **Boolean** | If true, the service checks that no identity attribute in the list is used in a correlation configuration before it deletes them. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$IdentityAttributeNames = Initialize-IdentityAttributeNames  -Ids ["name","displayName"] `
 -EnsureNotUsedInCorrelation false
```

- Convert the resource to JSON
```powershell
$IdentityAttributeNames | ConvertTo-JSON
```


[[Back to top]](#) 

