# ApprovalStatusDtoApprovalCriteriaRejection

# ApprovalStatusDtoApprovalCriteriaRejection

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CalculationType** | **String** | How the value is calculated. | [optional] 
**Value** | **Int64** | Number or percentage of rejecters needed. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoApprovalCriteriaRejection = Initialize-ApprovalStatusDtoApprovalCriteriaRejection  -CalculationType COUNT `
 -Value 1
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoApprovalCriteriaRejection | ConvertTo-JSON
```


[[Back to top]](#) 

