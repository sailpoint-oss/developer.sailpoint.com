# AccessRequestConfigApprovalSchemesInner

# AccessRequestConfigApprovalSchemesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApproverType** | **String** | Type of the approver. | [optional] 
**ApproverId** | **String** | ID of the approver. Returned only for approver types that need one, such as GOVERNANCE_GROUP. | [optional] 

## Examples

- Prepare the resource
```powershell
$AccessRequestConfigApprovalSchemesInner = Initialize-AccessRequestConfigApprovalSchemesInner  -ApproverType GOVERNANCE_GROUP `
 -ApproverId 7b7a4d82-fad4-46ec-8d5a-842843d09f0e
```

- Convert the resource to JSON
```powershell
$AccessRequestConfigApprovalSchemesInner | ConvertTo-JSON
```


[[Back to top]](#) 

