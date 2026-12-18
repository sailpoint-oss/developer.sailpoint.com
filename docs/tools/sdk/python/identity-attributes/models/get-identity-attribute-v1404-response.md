# GetIdentityAttributeV1404Response

# GetIdentityAttributeV1404Response

The error body that the identity attribute service returns when the identity attribute does not exist.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error_name** | **str** | The name of the error. | [optional] 
**error_message** | **str** | A description of the error. | [optional] 
**tracking_id** | **str** | Unique tracking id for the error. | [optional] 
\}

## Example

```python
from sailpoint.identity_attributes.models.get_identity_attribute_v1404_response import GetIdentityAttributeV1404Response

get_identity_attribute_v1404_response = GetIdentityAttributeV1404Response(
error_name='NotFoundException',
error_message='Identity attribute [costCenter] not found',
tracking_id='c41fcb8b9e8b40bcb30e9e61d49cad0d'
)

```
[[Back to top]](#) 

