# ConnectorRuleDraftComment

# ConnectorRuleDraftComment

ConnectorRuleDraftComment

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**author** | **str** | Name of the person who made the comment. | [optional] 
**comment** | **str** | The comment text. | [optional] 
**created** | **datetime** | An ISO 8601 UTC timestamp when the comment was made. | [optional] 
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_draft_comment import ConnectorRuleDraftComment

connector_rule_draft_comment = ConnectorRuleDraftComment(
author='Jane Doe',
comment='This rule calls an API that is not allowed in production.',
created='2026-12-09T10:12:40Z'
)

```
[[Back to top]](#) 

