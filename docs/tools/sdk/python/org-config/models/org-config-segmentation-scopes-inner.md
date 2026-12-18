# OrgConfigSegmentationScopesInner

# OrgConfigSegmentationScopesInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**scope_type** | **str** | The object type that the segmentation scope applies to, for example `ROLE`, `ACCESS_PROFILE`, `IDENTITY` or `ENTITLEMENT`. | [optional] 
**enabled** | **bool** | Flag to determine whether segmentation is enabled for this object type. | [optional] [default to False]
\}

## Example

```python
from sailpoint.org_config.models.org_config_segmentation_scopes_inner import OrgConfigSegmentationScopesInner

org_config_segmentation_scopes_inner = OrgConfigSegmentationScopesInner(
scope_type='ROLE',
enabled=False
)

```
[[Back to top]](#) 

