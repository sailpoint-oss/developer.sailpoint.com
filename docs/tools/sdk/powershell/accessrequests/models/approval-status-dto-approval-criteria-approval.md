# ApprovalStatusDtoApprovalCriteriaApproval

# ApprovalStatusDtoApprovalCriteriaApproval

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CalculationType** | **String** | How the value is calculated. | [optional] 
**Value** | **Int64** | Number or percentage of approvers needed. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoApprovalCriteriaApproval = Initialize-ApprovalStatusDtoApprovalCriteriaApproval  -CalculationType COUNT `
 -Value 1
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoApprovalCriteriaApproval | ConvertTo-JSON
```


[[Back to top]](#) 

