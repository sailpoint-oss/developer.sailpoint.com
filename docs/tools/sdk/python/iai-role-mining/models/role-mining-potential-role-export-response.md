# RoleMiningPotentialRoleExportResponse

# RoleMiningPotentialRoleExportResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**min_entitlement_popularity** | **int** | The minimum popularity among identities in the role which an entitlement must have to be included in the report | [optional] 
**include_common_access** | **bool** | If false, do not include entitlements that are highly popular among the entire orginization | [optional] 
**export_id** | **str** | ID used to reference this export | [optional] 
**progress** | **int** | The progress of this export, in percent. | [optional] 
**status** | **RoleMiningPotentialRoleExportState** |  | [optional] 
\}

## Example

```python
from sailpoint.iai_role_mining.models.role_mining_potential_role_export_response import RoleMiningPotentialRoleExportResponse

role_mining_potential_role_export_response = RoleMiningPotentialRoleExportResponse(
min_entitlement_popularity=0,
include_common_access=True,
export_id='0dffde95ac7f4b488881646ac2272bae',
progress=100,
status='QUEUED'
)

```
[[Back to top]](#) 

