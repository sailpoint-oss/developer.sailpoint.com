# LookupStep

# LookupStep

The definition of an Identity according to the Reassignment Configuration service

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**reassigned_to_id** | **str** | The ID of the Identity who work is reassigned to | [optional] 
**reassigned_to_name** | **str** | The name of the Identity who work is reassigned to. Empty when the name is not known. | [optional] 
**reassigned_from_id** | **str** | The ID of the Identity who work is reassigned from | [optional] 
**reassigned_from_name** | **str** | The name of the Identity who work is reassigned from. Empty when the name is not known. | [optional] 
**reassignment_type** | **ReassignmentTypeEnum** |  | [optional] 
\}

## Example

```python
from sailpoint.work_reassignment.models.lookup_step import LookupStep

lookup_step = LookupStep(
reassigned_to_id='869320b6b6f34a169b6178b1a865e66f',
reassigned_to_name='Jane Doe',
reassigned_from_id='51948a8f306a4e7a9a6f8f5d032fa59e',
reassigned_from_name='John Smith',
reassignment_type='AUTOMATIC_REASSIGNMENT'
)

```
[[Back to top]](#) 

