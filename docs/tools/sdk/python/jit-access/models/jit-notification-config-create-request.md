# JITNotificationConfigCreateRequest

# JITNotificationConfigCreateRequest

Body for creating a notification configuration.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sub_type** | **str** | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. Other strings are stored. When this field is omitted or null, the service stores JITActivationEmail.  | [optional] 
**send_to** | **[]str** | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Omit the field or send an empty array. The service stores an empty list.  | [optional] [default to []]
**identities** | **[]str** | Identity ids used when sendTo contains identity. Omitted is stored as null. | [optional] 
**governance_groups** | **[]str** | Governance group ids used when sendTo contains governanceGroup. Omitted is stored as null. | [optional] 
**enabled** | **bool** | Send toggle. Explicit false suppresses the notification. Omit the field to leave it active. The service stores true when the field is omitted.  | [optional] [default to True]
\}

## Example

```python
from sailpoint.jit_access.models.jit_notification_config_create_request import JITNotificationConfigCreateRequest

jit_notification_config_create_request = JITNotificationConfigCreateRequest(
sub_type='activationReady',
send_to=["user","userManager"],
identities=["2c9180837dfe6949017e208e25967b22"],
governance_groups=["7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468"],
enabled=True
)

```
[[Back to top]](#) 

