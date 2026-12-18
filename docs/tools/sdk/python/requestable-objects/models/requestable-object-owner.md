# RequestableObjectOwner

# RequestableObjectOwner

Owner of the requestable object. Null when the object has no owner.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | The type of the owner. It is IDENTITY. When the `term` query parameter is used (results come from the search service), the type can be null. | [optional] 
**id** | **str** | Identity ID. | [optional] 
**name** | **str** | Identity's human-readable display name. | [optional] 
**email** | **str** | Identity's email address. | [optional] 
\}

## Example

```python
from sailpoint.requestable_objects.models.requestable_object_owner import RequestableObjectOwner

requestable_object_owner = RequestableObjectOwner(
type='IDENTITY',
id='5168015d32f890ca15812c9180835d2e',
name='Alison Ferguso',
email='alison.ferguso@identitysoon.com'
)

```
[[Back to top]](#) 

