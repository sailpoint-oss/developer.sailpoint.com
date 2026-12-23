# IdentityReferenceWithEmail

# IdentityReferenceWithEmail

Reference to an identity or governance group.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'IDENTITY',    'GOVERNANCE_GROUP' ] | DTO type of the referenced object. | [optional] 
**id** | **str** | ID of the referenced object. | [optional] 
**name** | **str** | Display name of the referenced object. | [optional] 
**email** | **str** | Email address of the referenced identity. Null for governance groups or when the identity has no email address. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.identity_reference_with_email import IdentityReferenceWithEmail

identity_reference_with_email = IdentityReferenceWithEmail(
type='IDENTITY',
id='2c3780a46faadee4016fb4e018c20652',
name='Allen Albertson',
email='allen.albertson@example.com'
)

```
[[Back to top]](#) 

