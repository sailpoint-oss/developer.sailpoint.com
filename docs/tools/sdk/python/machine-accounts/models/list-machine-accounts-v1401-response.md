# ListMachineAccountsV1401Response

# ListMachineAccountsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_accounts.models.list_machine_accounts_v1401_response import ListMachineAccountsV1401Response

list_machine_accounts_v1401_response = ListMachineAccountsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

