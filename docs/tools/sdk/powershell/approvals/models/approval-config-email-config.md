# ApprovalConfigEmailConfig

# ApprovalConfigEmailConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AssignedTemplateKey** | **String** | Template key used to notify assigned approvers that a request is waiting for their review. | [optional] 
**RequesterCompletedTemplateKey** | **String** | Template key used to notify the requester that their request has been approved, rejected, cancelled, or expired. | [optional] 
**RequesteeCompletedTemplateKey** | **String** | Template key used to notify the requestee that their request has been approved, rejected, cancelled, or expired. | [optional] 
**CommentedTemplateKey** | **String** | Template key used to notify approvers, requester and requestees that another user has commented on the approval request. | [optional] 
**ReassignedTemplateKey** | **String** | Template key used to notify a newly assigned approver that the request has been reassigned to them. | [optional] 
**ReminderTemplateKey** | **String** | Template key used to remind assigned approvers that a request is still pending their review. | [optional] 
**ApproverEscalationTemplateKey** | **String** | Template key used to notify newly assigned approvers that a request has been escalated to them. | [optional] 
**RequesterEscalationTemplateKey** | **String** | Template key used to notify the requester that their request has been escalated to new approvers. | [optional] 
**TimeoutTemplateKey** | **String** | Template key used to notify approvers, requester and requestees that the pending request has timed out. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalConfigEmailConfig = Initialize-ApprovalConfigEmailConfig  -AssignedTemplateKey DEFAULT `
 -RequesterCompletedTemplateKey DEFAULT `
 -RequesteeCompletedTemplateKey DEFAULT `
 -CommentedTemplateKey DEFAULT `
 -ReassignedTemplateKey DEFAULT `
 -ReminderTemplateKey DEFAULT `
 -ApproverEscalationTemplateKey DEFAULT `
 -RequesterEscalationTemplateKey DEFAULT `
 -TimeoutTemplateKey OFF
```

- Convert the resource to JSON
```powershell
$ApprovalConfigEmailConfig | ConvertTo-JSON
```


[[Back to top]](#) 

