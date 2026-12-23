# JITNotificationConfig

# JITNotificationConfig

One tenant notification configuration row.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Notification configuration id. | [required]
**type** | **str** | Record type stored on the notification config. New rows use notification. | [required]
**sub_type** | **str** | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. The service also persists other strings.  | [required]
**send_to** | **[]str** | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Unknown values are stored and ignored when mail is sent.  | [required]
**identities** | **[]str** | Identity ids used when sendTo contains identity. | [optional] 
**governance_groups** | **[]str** | Governance group ids used when sendTo contains governanceGroup. | [optional] 
**enabled** | **bool** | Send toggle. Explicit false suppresses the notification. True means the notification is sent. A stored row with no value is returned as true.  | [optional] [default to True]
**created_at** | **datetime** | Time the row was created (ISO-8601). | [optional] 
**updated_at** | **datetime** | Time the row was last updated (ISO-8601). | [optional] 
\}

## Example

```python
from sailpoint.jit_access.models.jit_notification_config import JITNotificationConfig

jit_notification_config = JITNotificationConfig(
id='8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d',
type='notification',
sub_type='activationReady',
send_to=["user","userManager"],
identities=["2c9180837dfe6949017e208e25967b22"],
governance_groups=["7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468"],
enabled=True,
created_at='2026-01-15T18:30Z',
updated_at='2026-01-15T18:30Z'
)

```
[[Back to top]](#) 

