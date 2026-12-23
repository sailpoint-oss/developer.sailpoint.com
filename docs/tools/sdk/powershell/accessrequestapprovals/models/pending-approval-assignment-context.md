# PendingApprovalAssignmentContext

# PendingApprovalAssignmentContext

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Requested** | [**AccessRequestContext**](access-request-context) |  | [optional] 
**Matched** | **[]System.Collections.Hashtable** | Role and dimension matches that the context attributes produced. | [optional] 
**ComputedDate** | **String** | When the assignment context was evaluated. | [optional] 

## Examples

- Prepare the resource
```powershell
$PendingApprovalAssignmentContext = Initialize-PendingApprovalAssignmentContext  -Requested null `
 -Matched null `
 -ComputedDate Wed Feb 14 10:58:42
```

- Convert the resource to JSON
```powershell
$PendingApprovalAssignmentContext | ConvertTo-JSON
```


[[Back to top]](#) 

