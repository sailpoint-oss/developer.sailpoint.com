# GetDataSegmentIdentityMembershipV1401Response

# GetDataSegmentIdentityMembershipV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.data_segmentation.models.get_data_segment_identity_membership_v1401_response import GetDataSegmentIdentityMembershipV1401Response

get_data_segment_identity_membership_v1401_response = GetDataSegmentIdentityMembershipV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

