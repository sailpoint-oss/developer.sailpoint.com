# GetPasswordDictionaryV1401Response

# GetPasswordDictionaryV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.password_dictionary.models.get_password_dictionary_v1401_response import GetPasswordDictionaryV1401Response

get_password_dictionary_v1401_response = GetPasswordDictionaryV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

