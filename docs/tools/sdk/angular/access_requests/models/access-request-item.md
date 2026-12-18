# AccessRequestItem

# AccessRequestItem

Import this model from the entry point of its package:

```typescript
import { AccessRequestItem } from '@sailpoint/angular-sdk/access_requests';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | `string` | The type of the item being requested. | [default to undefined]
**id** | `string` | ID of Role, Access Profile or Entitlement being requested. | [default to undefined]
**comment** | **(optional)** `string` | Comment provided by requester. * Comment is required when the request is of type Revoke Access.  | [default to undefined]
**clientMetadata** | **(optional)**  | Arbitrary key-value pairs. They will never be processed by the IdentityNow system but will be returned on associated APIs such as /account-activities and /access-request-status. | [default to undefined]
**startDate** | **(optional)** `string` | The date and time the role or access profile or entitlement is/will be provisioned to the specified identity. Also known as the sunrise date. * Specify a date-time in the future. * This date-time can be used to indicate date-time when access item will be provisioned on the identity account. A GRANT_ACCESS request can use startDate to specify when to schedule provisioning of access item for an identity/account & a MODIFY_ACCESS request can use startDate to change the provisioning date-time of already assigned access item. But REVOKE_ACCESS request can not have startDate field. You can change the sunrise date in requests for yourself or others you are authorized to request for. * If the startDate is in the past, then the provisioning will be processed as soon as possible, but no guarantees can be made about when the provisioning will occur. If the startDate is in the future, then the provisioning will be scheduled to occur on that date and time. If no startDate is provided, then the provisioning will be processed as soon as possible.  | [default to undefined]
**removeDate** | **(optional)** `string` | The date and time the role or access profile or entitlement is no longer assigned to the specified identity. Also known as the expiration date. * Specify a date-time in the future. * The current SLA for the deprovisioning is 24 hours. * This date-time can be used to change the duration of an existing access item assignment for the specified identity. A GRANT_ACCESS request can extend duration or even remove an expiration date, and either a  GRANT_ACCESS or REVOKE_ACCESS request can reduce duration or add an expiration date where one has not previously been present. You can change the expiration date in requests for yourself or others you are authorized to request for. * Omitting `removeDate` and sending `null` have the same effect:    * GRANT_ACCESS and MODIFY_ACCESS: if the identity already has the access with an expiration date, the expiration date is removed. If the access has no expiration date and nothing else changes, the request is canceled as a duplicate.   * GRANT_ACCESS: if the item requires an end date, the expiration date is set from the item\'s maximum access duration, or from the fallback access duration in the access request configuration. If neither is configured, the item fails.   * MODIFY_ACCESS for machine identities: each item must set `startDate` or `removeDate`; otherwise the request fails with a 400 error.   * REVOKE_ACCESS: the access is removed immediately instead of on a scheduled date.  | [default to undefined]
**assignmentId** | **(optional)** `string` | The assignmentId for a specific role assignment on the identity. This id is used to revoke that specific roleAssignment on that identity. * For use with REVOKE_ACCESS requests for roles for identities with multiple accounts on a single source.  | [default to undefined]
**nativeIdentity** | **(optional)** `string` | The unique identifier for an account on the identity, designated as the account ID attribute in the source\'s account schema. This is used to revoke a specific attributeAssignment on the identity. * For use with REVOKE_ACCESS requests for entitlements for identities with multiple accounts on a single source.  | [default to undefined]
**formInstanceId** | **(optional)** `string` | Optional ID of a completed form instance for this line item. For human GRANT_ACCESS requests, include when the requested role, access profile, or entitlement has an associated `formDefinitionId` in its request configuration. An empty `formInstanceId` on a GRANT_ACCESS item is rejected with HTTP 400. Not used for REVOKE_ACCESS. | [default to undefined]
**isSODViolated** | **(optional)** `boolean` | True when the Microsoft Teams integration has already evaluated this item for separation-of-duties violations. Identity Security Cloud ignores the field. It is accepted so Cloudflare API Shield does not reject the Teams request body. | [default to undefined]

