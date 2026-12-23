# AccessRequestConfig

# AccessRequestConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**RequestCommentsRequired** | **Boolean** | Indicates whether the requester must enter a comment. Returned for access profiles. | [optional] [default to $false]
**DenialCommentsRequired** | **Boolean** | Indicates whether the reviewer must enter a comment to deny the request. Returned for access profiles. | [optional] [default to $false]
**RequestCommentRequired** | **Boolean** | Indicates whether the requester must enter a comment. Returned for entitlements. | [optional] [default to $false]
**DenialCommentRequired** | **Boolean** | Indicates whether the reviewer must enter a comment to deny the request. Returned for entitlements. | [optional] [default to $false]
**ReauthorizationRequired** | **Boolean** | Indicates whether the approver must authenticate again to approve the request. | [optional] [default to $false]
**RequireEndDate** | **Boolean** | Indicates whether the requester must give an end date for the access. | [optional] [default to $false]
**ApprovalSchemes** | [**[]AccessRequestConfigApprovalSchemesInner**](access-request-config-approval-schemes-inner) | Approval steps of the access request, in order. | [optional] 

## Examples

- Prepare the resource
```powershell
$AccessRequestConfig = Initialize-AccessRequestConfig  -RequestCommentsRequired false `
 -DenialCommentsRequired false `
 -RequestCommentRequired false `
 -DenialCommentRequired false `
 -ReauthorizationRequired false `
 -RequireEndDate false `
 -ApprovalSchemes null
```

- Convert the resource to JSON
```powershell
$AccessRequestConfig | ConvertTo-JSON
```


[[Back to top]](#) 

