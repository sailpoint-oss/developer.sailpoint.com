# OrgConfigSegmentationScopesInner

# OrgConfigSegmentationScopesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ScopeType** | **String** | The object type that the segmentation scope applies to, for example `ROLE`, `ACCESS_PROFILE`, `IDENTITY` or `ENTITLEMENT`. | [optional] 
**Enabled** | **Boolean** | Flag to determine whether segmentation is enabled for this object type. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$OrgConfigSegmentationScopesInner = Initialize-OrgConfigSegmentationScopesInner  -ScopeType ROLE `
 -Enabled false
```

- Convert the resource to JSON
```powershell
$OrgConfigSegmentationScopesInner | ConvertTo-JSON
```


[[Back to top]](#) 

