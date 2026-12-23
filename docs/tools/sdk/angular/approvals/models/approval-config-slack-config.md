# ApprovalConfigSlackConfig

# ApprovalConfigSlackConfig

Import this model from the entry point of its package:

```typescript
import { ApprovalConfigSlackConfig } from '@sailpoint/angular-sdk/approvals';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**assignedTemplateKey** | **(optional)** `string` | Template key used to notify assigned approvers that a request is waiting for their review. | [default to undefined]
**requesterCompletedTemplateKey** | **(optional)** `string` | Template key used to notify the requester that their request has been approved, rejected, cancelled, or expired. | [default to undefined]
**requesteeCompletedTemplateKey** | **(optional)** `string` | Template key used to notify the requestee that their request has been approved, rejected, cancelled, or expired. | [default to undefined]
**commentedTemplateKey** | **(optional)** `string` | Template key used to notify approvers, requester and requestees that another user has commented on the approval request. | [default to undefined]
**reassignedTemplateKey** | **(optional)** `string` | Template key used to notify a newly assigned approver that the request has been reassigned to them. | [default to undefined]
**reminderTemplateKey** | **(optional)** `string` | Template key used to remind assigned approvers that a request is still pending their review. | [default to undefined]
**approverEscalationTemplateKey** | **(optional)** `string` | Template key used to notify newly assigned approvers that a request has been escalated to them. | [default to undefined]
**requesterEscalationTemplateKey** | **(optional)** `string` | Template key used to notify the requester that their request has been escalated to new approvers. | [default to undefined]
**timeoutTemplateKey** | **(optional)** `string` | Template key used to notify approvers, requester and requestees that the pending request has timed out. | [default to undefined]

