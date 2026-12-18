# ApprovalStatusDtoApprovalCriteria

# ApprovalStatusDtoApprovalCriteria

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | Type of the approval criteria. | [optional] 
**Approval** | [**ApprovalStatusDtoApprovalCriteriaApproval**](approval-status-dto-approval-criteria-approval) |  | [optional] 
**Rejection** | [**ApprovalStatusDtoApprovalCriteriaRejection**](approval-status-dto-approval-criteria-rejection) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoApprovalCriteria = Initialize-ApprovalStatusDtoApprovalCriteria  -Type SERIAL `
 -Approval null `
 -Rejection null
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoApprovalCriteria | ConvertTo-JSON
```


[[Back to top]](#) 

