# IdentityEntitlements

# IdentityEntitlements

Reference to an entitlement that the identity has.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'ENTITLEMENT' ] | DTO type. Always ENTITLEMENT. | [optional] 
**id** | **str** | ID of the entitlement. | [optional] 
**name** | **str** | Name of the entitlement. | [optional] 
\}

## Example

```python
from sailpoint.identities.models.identity_entitlements import IdentityEntitlements

identity_entitlements = IdentityEntitlements(
type='ENTITLEMENT',
id='2c918087682f9a86016839c050861ab1',
name='CN=Information Access,OU=test,OU=test-service,DC=TestAD,DC=local'
)

```
[[Back to top]](#) 

