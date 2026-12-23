# ConnectorRuleDraftResponse

# ConnectorRuleDraftResponse

ConnectorRuleDraftResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | [**ConnectorRuleResponse**](connector-rule-response) |  | [required]
**draft** | [**ConnectorRuleDraftMetadata**](connector-rule-draft-metadata) |  | [required]
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_draft_response import ConnectorRuleDraftResponse

connector_rule_draft_response = ConnectorRuleDraftResponse(
rule=,
draft=sailpoint.connector_rule_management.models.connector_rule_draft_metadata.Connector Rule Draft Metadata(
                    request_type = 'UPDATE', 
                    status = 'PENDING_APPROVAL', 
                    author_id = '2c9180848186a61001818726beaa057c', 
                    created = '2026-12-08T15:59:23Z', 
                    modified = '2026-12-08T15:59:23Z', 
                    approval = null, )
)

```
[[Back to top]](#) 

