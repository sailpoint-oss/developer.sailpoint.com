# ConnectorRuleDraftMetadataApproval

# ConnectorRuleDraftMetadataApproval

How the approval ended. Only set when the status is `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` or `APPROVAL_EXPIRED`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**completed** | **datetime** | An ISO 8601 UTC timestamp when the approval ended. | [optional] 
**decided_by** | **str** | Name of the approver who rejected the change. Only set when the status is `APPROVAL_REJECTED`. | [optional] 
**comments** | [**[]ConnectorRuleDraftComment**](connector-rule-draft-comment) | Comments made on the approval, oldest first. | [optional] 
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_draft_metadata_approval import ConnectorRuleDraftMetadataApproval

connector_rule_draft_metadata_approval = ConnectorRuleDraftMetadataApproval(
completed='2026-12-09T10:12:45Z',
decided_by='Jane Doe',
comments=[
                    sailpoint.connector_rule_management.models.connector_rule_draft_comment.Connector Rule Draft Comment(
                        author = 'Jane Doe', 
                        comment = 'This rule calls an API that is not allowed in production.', 
                        created = '2026-12-09T10:12:40Z', )
                    ]
)

```
[[Back to top]](#) 

