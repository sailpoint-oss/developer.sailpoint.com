# CreateMachineAccountRequestV1401Response

# CreateMachineAccountRequestV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_account_creation_request.models.create_machine_account_request_v1401_response import CreateMachineAccountRequestV1401Response

create_machine_account_request_v1401_response = CreateMachineAccountRequestV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

