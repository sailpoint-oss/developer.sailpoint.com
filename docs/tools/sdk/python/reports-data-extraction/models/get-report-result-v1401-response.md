# GetReportResultV1401Response

# GetReportResultV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.reports_data_extraction.models.get_report_result_v1401_response import GetReportResultV1401Response

get_report_result_v1401_response = GetReportResultV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

