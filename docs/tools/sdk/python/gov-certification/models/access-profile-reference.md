# AccessProfileReference

# AccessProfileReference


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The id of the Access Profile | [optional] 
**name** | **str** | Name of the Access Profile | [optional] 
**description** | **str** | Information about the Access Profile. It is null when the Access Profile has no description. | [optional] 
\}

## Example

```python
from sailpoint.gov_certification.models.access_profile_reference import AccessProfileReference

access_profile_reference = AccessProfileReference(
id='2c91808a7190d06e01719938fcd20792',
name='Employee-database-read-write',
description='Collection of entitlements to read/write the employee database'
)

```
[[Back to top]](#) 

