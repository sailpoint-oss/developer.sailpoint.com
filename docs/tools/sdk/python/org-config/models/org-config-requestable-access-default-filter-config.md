# OrgConfigRequestableAccessDefaultFilterConfig

# OrgConfigRequestableAccessDefaultFilterConfig

The default filter for the requestable access list in the access request user interface.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**default_access_types** | **[]str** | The access types that the requestable access list shows by default. Known values are `ACCESS_PROFILE`, `APPLICATION`, `ENTITLEMENT` and `ROLE`. | [optional] 
**filter_behavior** | **str** | Whether users can change the default filter, for example `CHANGEABLE`. | [optional] 
\}

## Example

```python
from sailpoint.org_config.models.org_config_requestable_access_default_filter_config import OrgConfigRequestableAccessDefaultFilterConfig

org_config_requestable_access_default_filter_config = OrgConfigRequestableAccessDefaultFilterConfig(
default_access_types=["ACCESS_PROFILE","APPLICATION","ENTITLEMENT","ROLE"],
filter_behavior='CHANGEABLE'
)

```
[[Back to top]](#) 

