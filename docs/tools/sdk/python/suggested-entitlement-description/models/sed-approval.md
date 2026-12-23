# SedApproval

# SedApproval

Sed Approval Request Body. The shape of **items** depends on the tenant: when SED admin approval validation is on, **items** is a map of SED ID to the description being approved; otherwise it is a list of SED IDs.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**items** | [**SedApprovalItems**](sed-approval-items) |  | [required]
\}

## Example

```python
from sailpoint.suggested_entitlement_description.models.sed_approval import SedApproval

sed_approval = SedApproval(
items=["016629d1-1d25-463f-97f3-c66868466502"]
)

```
[[Back to top]](#) 

