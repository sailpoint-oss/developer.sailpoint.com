# IdentityCompareResponse

# IdentityCompareResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccessItemsDiff** | [**map[string]IdentityCompareResponseAccessItemsDiffValue**](identity-compare-response-access-items-diff-value) | A map with the number of added and removed access items between the two snapshots, for each access item type (for example app, role, accessProfile, entitlement, account). | [optional] 

## Examples

- Prepare the resource
```powershell
$IdentityCompareResponse = Initialize-IdentityCompareResponse  -AccessItemsDiff {"role":{"accessAdded":2,"accessRemoved":3},"entitlement":{"accessAdded":4,"accessRemoved":0},"accessProfile":{"accessAdded":0,"accessRemoved":1}}
```

- Convert the resource to JSON
```powershell
$IdentityCompareResponse | ConvertTo-JSON
```


[[Back to top]](#) 

