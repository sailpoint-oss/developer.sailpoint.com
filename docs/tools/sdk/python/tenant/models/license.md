# License

# License


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**license_id** | **str** | Name of the license | [optional] 
**legacy_feature_name** | **str** | Legacy name of the license | [optional] 
**tier_id** | **str** | Identifier of the license tier. Present only for licenses that have a tier. | [optional] 
\}

## Example

```python
from sailpoint.tenant.models.license import License

license = License(
license_id='idn:access-request',
legacy_feature_name='ACCESS_REQUEST',
tier_id='idn:saas-workflows-atlasent'
)

```
[[Back to top]](#) 

