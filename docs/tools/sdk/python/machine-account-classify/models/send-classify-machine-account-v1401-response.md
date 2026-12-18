# SendClassifyMachineAccountV1401Response

# SendClassifyMachineAccountV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_account_classify.models.send_classify_machine_account_v1401_response import SendClassifyMachineAccountV1401Response

send_classify_machine_account_v1401_response = SendClassifyMachineAccountV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

