# ListPublicMachineIdentitiesV1401Response

# ListPublicMachineIdentitiesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.public_machine_identities.models.list_public_machine_identities_v1401_response import ListPublicMachineIdentitiesV1401Response

list_public_machine_identities_v1401_response = ListPublicMachineIdentitiesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

