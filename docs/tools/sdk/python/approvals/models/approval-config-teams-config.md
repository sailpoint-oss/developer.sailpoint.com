# ApprovalConfigTeamsConfig

# ApprovalConfigTeamsConfig

Microsoft Teams notification templates for each notification type. Each template key can be null (use the parent configuration), \"OFF\" (send no notification), \"DEFAULT\" (use the default template), or the key of a custom notification template.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**assigned_template_key** | **str** | Template key used to notify assigned approvers that a request is waiting for their review. | [optional] 
**requester_completed_template_key** | **str** | Template key used to notify the requester that their request has been approved, rejected, cancelled, or expired. | [optional] 
**requestee_completed_template_key** | **str** | Template key used to notify the requestee that their request has been approved, rejected, cancelled, or expired. | [optional] 
**commented_template_key** | **str** | Template key used to notify approvers, requester and requestees that another user has commented on the approval request. | [optional] 
**reassigned_template_key** | **str** | Template key used to notify a newly assigned approver that the request has been reassigned to them. | [optional] 
**reminder_template_key** | **str** | Template key used to remind assigned approvers that a request is still pending their review. | [optional] 
**approver_escalation_template_key** | **str** | Template key used to notify newly assigned approvers that a request has been escalated to them. | [optional] 
**requester_escalation_template_key** | **str** | Template key used to notify the requester that their request has been escalated to new approvers. | [optional] 
**timeout_template_key** | **str** | Template key used to notify approvers, requester and requestees that the pending request has timed out. | [optional] 
\}

## Example

```python
from sailpoint.approvals.models.approval_config_teams_config import ApprovalConfigTeamsConfig

approval_config_teams_config = ApprovalConfigTeamsConfig(
assigned_template_key='DEFAULT',
requester_completed_template_key='DEFAULT',
requestee_completed_template_key='DEFAULT',
commented_template_key='DEFAULT',
reassigned_template_key='DEFAULT',
reminder_template_key='DEFAULT',
approver_escalation_template_key='DEFAULT',
requester_escalation_template_key='DEFAULT',
timeout_template_key='OFF'
)

```
[[Back to top]](#) 

