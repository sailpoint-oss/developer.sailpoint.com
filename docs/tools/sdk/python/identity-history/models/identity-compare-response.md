# IdentityCompareResponse

# IdentityCompareResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**access_items_diff** | [**map[string]IdentityCompareResponseAccessItemsDiffValue**](identity-compare-response-access-items-diff-value) | A map with the number of added and removed access items between the two snapshots, for each access item type (for example app, role, accessProfile, entitlement, account). | [optional] 
\}

## Example

```python
from sailpoint.identity_history.models.identity_compare_response import IdentityCompareResponse

identity_compare_response = IdentityCompareResponse(
access_items_diff={"role":{"accessAdded":2,"accessRemoved":3},"entitlement":{"accessAdded":4,"accessRemoved":0},"accessProfile":{"accessAdded":0,"accessRemoved":1}}
)

```
[[Back to top]](#) 

