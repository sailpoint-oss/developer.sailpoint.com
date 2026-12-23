# AuthUserCapabilityDetailsInner

# AuthUserCapabilityDetailsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | ID of the capability. | [optional] 
**legacy_id** | **str** | Legacy ID of the capability. Same as `id` when the capability has no legacy ID. | [optional] 
**name** | **str** | Display name of the capability, translated when a translation exists. | [optional] 
**description** | **str** | Description of the capability. | [optional] 
\}

## Example

```python
from sailpoint.auth_users.models.auth_user_capability_details_inner import AuthUserCapabilityDetailsInner

auth_user_capability_details_inner = AuthUserCapabilityDetailsInner(
id='ORG_ADMIN',
legacy_id='ORG_ADMIN',
name='Admin',
description='Full access to all of Identity Security Cloud.'
)

```
[[Back to top]](#) 

