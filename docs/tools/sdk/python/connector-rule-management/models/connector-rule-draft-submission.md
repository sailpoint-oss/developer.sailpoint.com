# ConnectorRuleDraftSubmission

# ConnectorRuleDraftSubmission

ConnectorRuleDraftSubmission

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The ID of the connector rule. For a new rule, this is the ID the rule has once the change is approved. Use it to get the pending change. | [required]
**status** |  **Enum** [  'PENDING_REVIEW',    'PENDING_APPROVAL' ] | Status of the submitted change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. | [required]
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_draft_submission import ConnectorRuleDraftSubmission

connector_rule_draft_submission = ConnectorRuleDraftSubmission(
id='8113d48c0b914f17b4c6072d4dcb9dfe',
status='PENDING_APPROVAL'
)

```
[[Back to top]](#) 

