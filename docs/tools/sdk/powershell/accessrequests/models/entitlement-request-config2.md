# EntitlementRequestConfig2

# EntitlementRequestConfig2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AllowEntitlementRequest** | **Boolean** | If this is true, users can request entitlements. | [optional] [default to $false]
**RequestCommentsRequired** | **Boolean** | If this is true, the requester must add a comment when requesting an entitlement. | [optional] [default to $false]
**DeniedCommentsRequired** | **Boolean** | If this is true, the reviewer must add a comment when denying an entitlement request. | [optional] [default to $false]
**GrantRequestApprovalSchemes** | **String** | Comma-separated list of approval steps for entitlement grant requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 
**RevokeRequestApprovalSchemes** | **String** | Comma-separated list of approval steps for entitlement revocation requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 

## Examples

- Prepare the resource
```powershell
$EntitlementRequestConfig2 = Initialize-EntitlementRequestConfig2  -AllowEntitlementRequest true `
 -RequestCommentsRequired false `
 -DeniedCommentsRequired false `
 -GrantRequestApprovalSchemes sourceOwner `
 -RevokeRequestApprovalSchemes sourceOwner
```

- Convert the resource to JSON
```powershell
$EntitlementRequestConfig2 | ConvertTo-JSON
```


[[Back to top]](#) 

