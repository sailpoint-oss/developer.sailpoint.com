# GetManagedClustersV1401Response

# GetManagedClustersV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.managed_clusters.models.get_managed_clusters_v1401_response import GetManagedClustersV1401Response

get_managed_clusters_v1401_response = GetManagedClustersV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

