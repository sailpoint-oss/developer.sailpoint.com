# ListUiPluginsV1401Response

# ListUiPluginsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.ui_plugins.models.list_ui_plugins_v1401_response import ListUiPluginsV1401Response

list_ui_plugins_v1401_response = ListUiPluginsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

