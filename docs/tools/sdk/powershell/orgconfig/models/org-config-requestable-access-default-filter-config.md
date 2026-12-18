# OrgConfigRequestableAccessDefaultFilterConfig

# OrgConfigRequestableAccessDefaultFilterConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DefaultAccessTypes** | **[]String** | The access types that the requestable access list shows by default. Known values are `ACCESS_PROFILE`, `APPLICATION`, `ENTITLEMENT` and `ROLE`. | [optional] 
**FilterBehavior** | **String** | Whether users can change the default filter, for example `CHANGEABLE`. | [optional] 

## Examples

- Prepare the resource
```powershell
$OrgConfigRequestableAccessDefaultFilterConfig = Initialize-OrgConfigRequestableAccessDefaultFilterConfig  -DefaultAccessTypes ["ACCESS_PROFILE","APPLICATION","ENTITLEMENT","ROLE"] `
 -FilterBehavior CHANGEABLE
```

- Convert the resource to JSON
```powershell
$OrgConfigRequestableAccessDefaultFilterConfig | ConvertTo-JSON
```


[[Back to top]](#) 

