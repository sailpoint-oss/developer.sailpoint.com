# GetIdentityDecisionSummaryV1401Response

# GetIdentityDecisionSummaryV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.certification_summaries.models.get_identity_decision_summary_v1401_response import GetIdentityDecisionSummaryV1401Response

get_identity_decision_summary_v1401_response = GetIdentityDecisionSummaryV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

