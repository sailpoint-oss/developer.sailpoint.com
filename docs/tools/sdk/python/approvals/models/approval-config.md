# ApprovalConfig

# ApprovalConfig

Approval config Object

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | ID of the object that this configuration applies to. It depends on `scope`: the approval ID, the domain object ID (role, access profile, entitlement or other object), the approval type, or the tenant ID. Returned in lower case. | [optional] 
**scope** |  **Enum** [  'APPROVAL_REQUEST',    'DOMAIN_OBJECT',    'APPROVAL_TYPE',    'TENANT' ] | Level that this configuration applies to. Configurations put with scope ROLE, ACCESS_PROFILE or ENTITLEMENT are stored and returned as DOMAIN_OBJECT. | [optional] 
**reminder_config** | [**ApprovalConfigReminderConfig**](approval-config-reminder-config) |  | [optional] 
**escalation_config** | [**ApprovalConfigEscalationConfig**](approval-config-escalation-config) |  | [optional] 
**timeout_config** | [**ApprovalConfigTimeoutConfig**](approval-config-timeout-config) |  | [optional] 
**cron_timezone** | [**ApprovalConfigCronTimezone**](approval-config-cron-timezone) |  | [optional] 
**serial_chain** | [**[]ApprovalConfigSerialChainInner**](approval-config-serial-chain-inner) | If the approval request has an approvalCriteria of SERIAL this chain will be used to determine the assignment order. | [optional] 
**requires_comment** |  **Enum** [  'APPROVAL',    'REJECTION',    'ALL',    'OFF' ] | Determines whether a comment is required when approving or rejecting the approval request. | [optional] 
**fallback_approver** | [**ApprovalConfigFallbackApprover**](approval-config-fallback-approver) |  | [optional] 
**machine_identity_manager_assignment** |  **Enum** [  'MANAGER_OF_REQUESTER',    'MACHINE_IDENTITY_OWNER',    'MANAGER_OF_MACHINE_IDENTITY_OWNER',    'REQUESTED_TARGET_OWNER',    'MANAGER_OF_REQUESTED_TARGET_OWNER',    'ACCOUNT_OWNER',    'MANAGER_OF_ACCOUNT_OWNER' ] | Specifies how to treat the identity type \"MANAGER_OF\" when the requestee is a machine identity. If it is not set, the default is MANAGER_OF_REQUESTER. | [optional] 
**circumvent_approval_process** | **bool** | When true, all approvals will be created with the status \"PASSED\" effectively skipping the approval process. Note this field should only be used for Machine Account or Machine related approvals. | [optional] [default to False]
**auto_approve** |  **Enum** [  'OFF',    'DIRECT',    'INDIRECT',    'SELF_REQUEST' ] | OFF will prevent the approval request from being assigned to the requester or requestee by assigning it to their manager instead. DIRECT when the requester != requestee this will cause steps assigned directly to the requester to be auto-approved. INDIRECT when the requester != requestee this will cause steps assigned to the requester or a group containing the requester to be auto-approved. SELF_REQUEST will cause steps assigned to the requester or a group containing the requester to be auto-approved whether or not the requester is the same as the requestee. This field will only be effective if requestedTarget.reauthRequired is set to false, otherwise the approval will have to be manually approved. | [optional] 
**email_config** | [**ApprovalConfigEmailConfig**](approval-config-email-config) |  | [optional] 
**teams_config** | [**ApprovalConfigTeamsConfig**](approval-config-teams-config) |  | [optional] 
**slack_config** | [**ApprovalConfigSlackConfig**](approval-config-slack-config) |  | [optional] 
\}

## Example

```python
from sailpoint.approvals.models.approval_config import ApprovalConfig

approval_config = ApprovalConfig(
id='2c91808568c529c60168cca6f90c1313',
scope='DOMAIN_OBJECT',
reminder_config=sailpoint.approvals.models.approval_config_reminder_config.ApprovalConfig_reminderConfig(
                    enabled = False, 
                    days_until_first_reminder = 0, 
                    reminder_cron_schedule = '@every 24h', 
                    max_reminders = 5, ),
escalation_config=sailpoint.approvals.models.approval_config_escalation_config.ApprovalConfig_escalationConfig(
                    enabled = True, 
                    days_until_first_escalation = 2, 
                    escalation_cron_schedule = '@every 72h', 
                    escalation_chain = [
                        sailpoint.approvals.models.approval_config_escalation_config_escalation_chain_inner.ApprovalConfig_escalationConfig_escalationChain_inner(
                            tier = 1, 
                            identity_id = 'fdfda352157d4cc79bb749953131b457', 
                            identity_type = 'IDENTITY', )
                        ], ),
timeout_config=sailpoint.approvals.models.approval_config_timeout_config.ApprovalConfig_timeoutConfig(
                    enabled = True, 
                    days_until_timeout = 2, 
                    timeout_result = 'EXPIRED', ),
cron_timezone=sailpoint.approvals.models.approval_config_cron_timezone.ApprovalConfig_cronTimezone(
                    location = 'America/New_York', 
                    offset = '', ),
serial_chain=[
                    sailpoint.approvals.models.approval_config_serial_chain_inner.ApprovalConfig_serialChain_inner(
                        tier = 1, 
                        identity_id = '2c9180858090ea8801809a0465e829da', 
                        identity_type = 'IDENTITY', )
                    ],
requires_comment='ALL',
fallback_approver=sailpoint.approvals.models.approval_config_fallback_approver.ApprovalConfig_fallbackApprover(
                    identity_id = 'fdfda352157d4cc79bb749953131b457', 
                    type = 'MANAGER_OF', ),
machine_identity_manager_assignment='MACHINE_IDENTITY_OWNER',
circumvent_approval_process=False,
auto_approve='OFF',
email_config=sailpoint.approvals.models.approval_config_email_config.ApprovalConfig_emailConfig(
                    assigned_template_key = 'DEFAULT', 
                    requester_completed_template_key = 'DEFAULT', 
                    requestee_completed_template_key = 'DEFAULT', 
                    commented_template_key = 'DEFAULT', 
                    reassigned_template_key = 'DEFAULT', 
                    reminder_template_key = 'DEFAULT', 
                    approver_escalation_template_key = 'DEFAULT', 
                    requester_escalation_template_key = 'DEFAULT', 
                    timeout_template_key = 'OFF', ),
teams_config=sailpoint.approvals.models.approval_config_teams_config.ApprovalConfig_teamsConfig(
                    assigned_template_key = 'DEFAULT', 
                    requester_completed_template_key = 'DEFAULT', 
                    requestee_completed_template_key = 'DEFAULT', 
                    commented_template_key = 'DEFAULT', 
                    reassigned_template_key = 'DEFAULT', 
                    reminder_template_key = 'DEFAULT', 
                    approver_escalation_template_key = 'DEFAULT', 
                    requester_escalation_template_key = 'DEFAULT', 
                    timeout_template_key = 'OFF', ),
slack_config=sailpoint.approvals.models.approval_config_slack_config.ApprovalConfig_slackConfig(
                    assigned_template_key = 'DEFAULT', 
                    requester_completed_template_key = 'DEFAULT', 
                    requestee_completed_template_key = 'DEFAULT', 
                    commented_template_key = 'DEFAULT', 
                    reassigned_template_key = 'DEFAULT', 
                    reminder_template_key = 'DEFAULT', 
                    approver_escalation_template_key = 'DEFAULT', 
                    requester_escalation_template_key = 'DEFAULT', 
                    timeout_template_key = 'OFF', )
)

```
[[Back to top]](#) 

