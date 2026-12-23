# RoleMetadataBulkUpdateByQueryRequestValuesInner

# RoleMetadataBulkUpdateByQueryRequestValuesInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**attribute** | **str** | the key of metadata attribute | [required]
**values** | **[]str** | the values of attribute to be updated | [required]
\}

## Example

```python
from sailpoint.roles.models.role_metadata_bulk_update_by_query_request_values_inner import RoleMetadataBulkUpdateByQueryRequestValuesInner

role_metadata_bulk_update_by_query_request_values_inner = RoleMetadataBulkUpdateByQueryRequestValuesInner(
attribute='iscFederalClassifications',
values=["topSecret"]
)

```
[[Back to top]](#) 

