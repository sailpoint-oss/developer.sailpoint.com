# ConnectorRuleValidationResponseDetailsInner

# ConnectorRuleValidationResponseDetailsInner

CodeErrorDetail

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**line** | **int** | The line number where the issue occurred | [required]
**column** | **int** | the column number where the issue occurred | [required]
**message** | **str** | a description of the issue in the code. Some uses of APIs that are not permitted in connector rules are reported as a single generic message at line 1, column 1. | [required]
\}

## Example

```python
from sailpoint.connector_rule_management.models.connector_rule_validation_response_details_inner import ConnectorRuleValidationResponseDetailsInner

connector_rule_validation_response_details_inner = ConnectorRuleValidationResponseDetailsInner(
line=2,
column=5,
message='Remove reference to .decrypt('
)

```
[[Back to top]](#) 

