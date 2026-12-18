# AccessRequestConfig2

# AccessRequestConfig2


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvals_must_be_external** | **bool** | If this is true, approvals must be processed by an external system. Also, if this is true, it blocks Request Center access requests and returns an error for any user who isn't an org admin. | [optional] [default to False]
**reauthorization_enabled** | **bool** | If this is true, reauthorization will be enforced for appropriately configured access items. Enablement of this feature is currently in a limited state. | [optional] [default to False]
**request_on_behalf_of_config** | [**RequestOnBehalfOfConfig2**](request-on-behalf-of-config2) |  | [optional] 
**entitlement_request_config** | [**EntitlementRequestConfig2**](entitlement-request-config2) |  | [optional] 
**gov_group_visibility_enabled** | **bool** | If this is true, requesters and requested-for users will be able to see the names of governance group members when a request is awaiting the group's approval. Up to the first 10 members of the group will be listed. | [optional] [default to False]
**machine_identity_access_request_enabled** | **bool** | If this is false, machine identity access requests and machine accounts-selection are rejected with 403 (for example, \"Machine identity access request is disabled in access request configuration.\"). Defaults to true. Exposed on access-request-config v2 only.  | [optional] [default to True]
**fallback_access_duration_in_days** | **int** | Number of days after which access is removed when a requested item needs a remove date and the request does not give one. Null means that no fallback duration is set. | [optional] 
**sod_config** | [**AccessRequestConfig2SodConfig**](access-request-config2-sod-config) |  | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.access_request_config2 import AccessRequestConfig2

access_request_config2 = AccessRequestConfig2(
approvals_must_be_external=True,
reauthorization_enabled=True,
request_on_behalf_of_config=sailpoint.access_requests.models.request_on_behalf_of_config.Request On Behalf Of Config(
                    allow_request_on_behalf_of_anyone_by_anyone = True, 
                    allow_request_on_behalf_of_employee_by_manager = True, 
                    allow_request_on_behalf_of_for_machine_identity = True, 
                    allow_request_for_machine_by_owner = False, ),
entitlement_request_config=sailpoint.access_requests.models.entitlement_request_config.Entitlement Request Config(
                    allow_entitlement_request = True, 
                    request_comments_required = False, 
                    denied_comments_required = False, 
                    grant_request_approval_schemes = 'sourceOwner', 
                    revoke_request_approval_schemes = 'sourceOwner', ),
gov_group_visibility_enabled=True,
machine_identity_access_request_enabled=True,
fallback_access_duration_in_days=30,
sod_config=sailpoint.access_requests.models.access_request_config_2_sod_config.AccessRequestConfig_2_sodConfig(
                    block_request_on_isc_violations = False, 
                    block_request_on_arm_violations = False, 
                    block_request_on_sapgrc_violations = False, )
)

```
[[Back to top]](#) 

