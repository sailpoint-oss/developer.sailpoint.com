# GetMachineMappingTargetIdentityAttributesV1401Response

# GetMachineMappingTargetIdentityAttributesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.machine_mapping_metadata.models.get_machine_mapping_target_identity_attributes_v1401_response import GetMachineMappingTargetIdentityAttributesV1401Response

get_machine_mapping_target_identity_attributes_v1401_response = GetMachineMappingTargetIdentityAttributesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

