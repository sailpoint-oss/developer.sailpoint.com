# IdentityAttributeNames

# IdentityAttributeNames

Identity attribute IDs.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ids** | **[]str** | List of identity attributes' technical names. | [optional] 
**ensure_not_used_in_correlation** | **bool** | If true, the service checks that no identity attribute in the list is used in a correlation configuration before it deletes them. | [optional] [default to False]
\}

## Example

```python
from sailpoint.identity_attributes.models.identity_attribute_names import IdentityAttributeNames

identity_attribute_names = IdentityAttributeNames(
ids=["name","displayName"],
ensure_not_used_in_correlation=False
)

```
[[Back to top]](#) 

