# HumanAccountCreateStatus

# HumanAccountCreateStatus

Import this model from the entry point of its package:

```typescript
import { HumanAccountCreateStatus } from '@sailpoint/angular-sdk/human_account_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**accountRequestId** | **(optional)** `string` | Id of the human account create request. | [default to undefined]
**requestType** | **(optional)** `string` | Kind of account request. Human account creation is CREATE_HUMAN_ACCOUNT. | [default to undefined]
**createdAt** | **(optional)** `string` | Date and time the request was created. | [readonly] [default to undefined]
**completedAt** | **(optional)** `string` | Date and time the request completed. Null while the request is still in progress. | [readonly] [default to undefined]
**overallStatus** | **(optional)** `string` | Overall status of the request. PENDING while provisioning has not finished. Otherwise the tracking task completion status: SUCCESS, WARNING, ERROR, TERMINATED, or TEMPERROR. | [default to undefined]
**requester** | **(optional)** `HumanAccountCreateStatusRequester` |  | [default to undefined]
**approvalRequestId** | **(optional)** `string` | Id of the approval request. Null when the request has no approval. | [default to undefined]
**accountRequestPhases** | **(optional)** `Array<HumanAccountRequestPhase>` | Approval and provisioning phases of the request, in that order. | [default to undefined]
**errorDetails** | **(optional)** `string` | Error recorded on the request. Null when the request has no error. | [default to undefined]

