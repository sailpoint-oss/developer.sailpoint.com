# EntitlementRequestConfig2

# EntitlementRequestConfig2

Import this model from the entry point of its package:

```typescript
import { EntitlementRequestConfig2 } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**allowEntitlementRequest** | **(optional)** `boolean` | If this is true, users can request entitlements. | [default to false]
**requestCommentsRequired** | **(optional)** `boolean` | If this is true, the requester must add a comment when requesting an entitlement. | [default to false]
**deniedCommentsRequired** | **(optional)** `boolean` | If this is true, the reviewer must add a comment when denying an entitlement request. | [default to false]
**grantRequestApprovalSchemes** | **(optional)** `string` | Comma-separated list of approval steps for entitlement grant requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [default to undefined]
**revokeRequestApprovalSchemes** | **(optional)** `string` | Comma-separated list of approval steps for entitlement revocation requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [default to undefined]

