# GetAttestationDocumentV1401Response

# GetAttestationDocumentV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.parameter_storage.models.get_attestation_document_v1401_response import GetAttestationDocumentV1401Response

get_attestation_document_v1401_response = GetAttestationDocumentV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 

