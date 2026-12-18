# EntitlementRequestConfig2

# EntitlementRequestConfig2

Tenant-wide defaults for entitlement access requests and revocation requests.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**allow_entitlement_request** | **bool** | If this is true, users can request entitlements. | [optional] [default to False]
**request_comments_required** | **bool** | If this is true, the requester must add a comment when requesting an entitlement. | [optional] [default to False]
**denied_comments_required** | **bool** | If this is true, the reviewer must add a comment when denying an entitlement request. | [optional] [default to False]
**grant_request_approval_schemes** | **str** | Comma-separated list of approval steps for entitlement grant requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 
**revoke_request_approval_schemes** | **str** | Comma-separated list of approval steps for entitlement revocation requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.entitlement_request_config2 import EntitlementRequestConfig2

entitlement_request_config2 = EntitlementRequestConfig2(
allow_entitlement_request=True,
request_comments_required=False,
denied_comments_required=False,
grant_request_approval_schemes='sourceOwner',
revoke_request_approval_schemes='sourceOwner'
)

```
[[Back to top]](#) 

