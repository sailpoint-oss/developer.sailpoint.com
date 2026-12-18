# AccessRequestConfig

# AccessRequestConfig


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvals_must_be_external** | **bool** | If this is true, approvals must be processed by an external system. Also, if this is true, it blocks Request Center access requests and returns an error for any user who isn't an org admin. | [optional] [default to False]
**auto_approval_enabled** | **bool** | If this is true and the requester and reviewer are the same, the request is automatically approved.  This field has been moved to the approval configurations. Please use the [Put approval config](https://developer.sailpoint.com/docs/api/put-approvals-config-v-1/) endpoint instead. | [optional] [default to False]
**reauthorization_enabled** | **bool** | If this is true, reauthorization will be enforced for appropriately configured access items. Enablement of this feature is currently in a limited state. | [optional] [default to False]
**request_on_behalf_of_config** | [**RequestOnBehalfOfConfig**](request-on-behalf-of-config) |  | [optional] 
**approval_reminder_and_escalation_config** | [**ApprovalReminderAndEscalationConfig**](approval-reminder-and-escalation-config) |  | [optional] 
**entitlement_request_config** | [**EntitlementRequestConfig**](entitlement-request-config) |  | [optional] 
**gov_group_visibility_enabled** | **bool** | If this is true, requesters and requested-for users will be able to see the names of governance group members when a request is awaiting the group's approval. Up to the first 10 members of the group will be listed. | [optional] [default to False]
**fallback_access_duration_in_days** | **int** | Number of days after which access is removed when a requested item needs a remove date and the request does not give one. Null means that no fallback duration is set. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.access_request_config import AccessRequestConfig

access_request_config = AccessRequestConfig(
approvals_must_be_external=True,
auto_approval_enabled=True,
reauthorization_enabled=True,
request_on_behalf_of_config=sailpoint.access_requests.models.request_on_behalf_of_config.Request On Behalf Of Config(
                    allow_request_on_behalf_of_anyone_by_anyone = True, 
                    allow_request_on_behalf_of_employee_by_manager = True, 
                    allow_request_on_behalf_of_for_machine_identity = True, 
                    allow_request_for_machine_by_owner = False, ),
approval_reminder_and_escalation_config=sailpoint.access_requests.models.approval_reminder_and_escalation_config.Approval Reminder And Escalation Config(
                    days_until_escalation = 0, 
                    days_between_reminders = 0, 
                    max_reminders = 1, 
                    fallback_approver_ref = sailpoint.access_requests.models.identity_reference_with_name_and_email.Identity Reference With Name And Email(
                        type = 'IDENTITY', 
                        id = '5168015d32f890ca15812c9180835d2e', 
                        name = 'Alison Ferguso', 
                        email = 'alison.ferguso@identitysoon.com', ), ),
entitlement_request_config=sailpoint.access_requests.models.entitlement_request_config.Entitlement Request Config(
                    allow_entitlement_request = True, 
                    request_comments_required = False, 
                    denied_comments_required = False, 
                    grant_request_approval_schemes = 'sourceOwner', 
                    revoke_request_approval_schemes = 'sourceOwner', ),
gov_group_visibility_enabled=True,
fallback_access_duration_in_days=30
)

```
[[Back to top]](#) 

