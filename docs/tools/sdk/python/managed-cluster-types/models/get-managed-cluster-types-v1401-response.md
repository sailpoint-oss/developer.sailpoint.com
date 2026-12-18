# GetManagedClusterTypesV1401Response

# GetManagedClusterTypesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.managed_cluster_types.models.get_managed_cluster_types_v1401_response import GetManagedClusterTypesV1401Response

get_managed_cluster_types_v1401_response = GetManagedClusterTypesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

