# SearchFormDefinitionsByTenantV1401Response

# SearchFormDefinitionsByTenantV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **str** | A message describing the error. Returned by the API gateway. | [optional] 
**detail_code** | **str** |  | [optional] 
**messages** | [**[]ErrorMessage**](error-message) |  | [optional] 
**status_code** | **int** |  | [optional] 
**tracking_id** | **str** |  | [optional] 
\}

## Example

```python
from sailpoint.custom_forms.models.search_form_definitions_by_tenant_v1401_response import SearchFormDefinitionsByTenantV1401Response

search_form_definitions_by_tenant_v1401_response = SearchFormDefinitionsByTenantV1401Response(
error='JWT validation failed: JWT is expired',
detail_code='',
messages=[
                    sailpoint.custom_forms.models.error_message_is_the_standard_api_error_response_message_type/.ErrorMessage is the standard API error response message type.(
                        locale = 'en-US', 
                        locale_origin = 'DEFAULT', 
                        text = 'This is an error', )
                    ],
status_code=56,
tracking_id=''
)

```
[[Back to top]](#) 

