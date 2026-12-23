# LoadBulkSourceSubtypesV1401Response

# LoadBulkSourceSubtypesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_account_subtypes.models.load_bulk_source_subtypes_v1401_response import LoadBulkSourceSubtypesV1401Response

load_bulk_source_subtypes_v1401_response = LoadBulkSourceSubtypesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

