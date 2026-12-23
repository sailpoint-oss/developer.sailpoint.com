# ConnectorRuleDraftMetadata

# ConnectorRuleDraftMetadata

ConnectorRuleDraftMetadata

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**request_type** |  **Enum** [  'CREATE',    'UPDATE' ] | Whether the change creates a new rule or updates an existing one. | [required]
**status** |  **Enum** [  'PENDING_REVIEW',    'PENDING_APPROVAL',    'REVIEW_REJECTED',    'APPROVAL_REJECTED',    'APPROVAL_CANCELLED',    'APPROVAL_EXPIRED' ] | Status of the change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. `REVIEW_REJECTED` means the automatic review rejected the rule, so it was not sent to approvers. `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` and `APPROVAL_EXPIRED` mean the approval was rejected by an approver, cancelled, or expired before anyone approved it. In those four statuses the change is not applied and does not block the rule: the next create or update of the rule replaces it, and deleting the rule removes it. | [required]
**author_id** | **str** | The ID of the identity that submitted the change. | [optional] 
**created** | **datetime** | An ISO 8601 UTC timestamp when the change was submitted. | [required]
**modified** | **datetime** | An ISO 8601 UTC timestamp when the change was last modified. | [optional] 
**approval** | [**ConnectorRuleDraftMetadataApproval**](connector-rule-draft-metadata-approval) |  | [optional] 
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_draft_metadata import ConnectorRuleDraftMetadata

connector_rule_draft_metadata = ConnectorRuleDraftMetadata(
request_type='UPDATE',
status='PENDING_APPROVAL',
author_id='2c9180848186a61001818726beaa057c',
created='2026-12-08T15:59:23Z',
modified='2026-12-08T15:59:23Z',
approval=
)

```
[[Back to top]](#) 

