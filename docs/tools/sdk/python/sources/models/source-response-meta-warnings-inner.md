# SourceResponseMetaWarningsInner

# SourceResponseMetaWarningsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Stable identifier of the warning. | [optional] 
**type** | **str** | Type of the data that the warning is about. | [optional] 
**status_code** | **int** | HTTP-style status code of the problem. | [optional] 
**message** | **str** | Message that explains the warning. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.source_response_meta_warnings_inner import SourceResponseMetaWarningsInner

source_response_meta_warnings_inner = SourceResponseMetaWarningsInner(
id='WORKGROUP_NOT_FOUND',
type='GOVERNANCE_GROUP',
status_code=404,
message='The management workgroup was not found.'
)

```
[[Back to top]](#) 

