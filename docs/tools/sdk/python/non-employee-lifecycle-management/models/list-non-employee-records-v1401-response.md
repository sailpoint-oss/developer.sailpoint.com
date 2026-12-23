# ListNonEmployeeRecordsV1401Response

# ListNonEmployeeRecordsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.non_employee_lifecycle_management.models.list_non_employee_records_v1401_response import ListNonEmployeeRecordsV1401Response

list_non_employee_records_v1401_response = ListNonEmployeeRecordsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

