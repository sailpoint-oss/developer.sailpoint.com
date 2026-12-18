# RevocabilityForRole

# RevocabilityForRole

Import this model from the entry point of its package:

```typescript
import { RevocabilityForRole } from '@sailpoint/angular-sdk/roles';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**commentsRequired** | **(optional)** `boolean` | Whether the requester of the containing object must provide comments justifying the request | [default to false]
**denialCommentsRequired** | **(optional)** `boolean` | Whether an approver must provide comments when denying the request | [default to false]
**approvalSchemes** | **(optional)** `Array<ApprovalSchemeForRole>` | List describing the steps in approving the revocation request. It can be null in responses from the v2 (Search Lite) APIs when there are no approval schemes. | [default to undefined]

