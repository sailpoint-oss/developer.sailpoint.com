# SodPolicyCreatorRef

# SodPolicyCreatorRef

Reference to the identity that created the SOD policy. Can be `null`, for example for older policies.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **DtoType** |  | [optional] 
**id** | **str** | ID of the object to which this reference applies | [optional] 
**name** | **str** | Human-readable display name of the object to which this reference applies | [optional] 
\}

## Example

```python
from sailpoint.sod_policies.models.sod_policy_creator_ref import SodPolicyCreatorRef

sod_policy_creator_ref = SodPolicyCreatorRef(
type='IDENTITY',
id='2c91808568c529c60168cca6f90c1313',
name='William Wilson'
)

```
[[Back to top]](#) 

