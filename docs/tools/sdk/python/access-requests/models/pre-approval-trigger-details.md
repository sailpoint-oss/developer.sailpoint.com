# PreApprovalTriggerDetails

# PreApprovalTriggerDetails

Provides additional details about the pre-approval trigger for this request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**comment** | **str** | Comment left for the pre-approval decision | [optional] 
**reviewer** | **str** | The reviewer of the pre-approval decision | [optional] 
**decision** |  **Enum** [  'APPROVED',    'REJECTED' ] | The decision of the pre-approval trigger | [optional] 
**var_date** | **datetime** | When the pre-approval decision was made. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.pre_approval_trigger_details import PreApprovalTriggerDetails

pre_approval_trigger_details = PreApprovalTriggerDetails(
comment='Access is Approved',
reviewer='John Doe',
decision='APPROVED',
var_date='2023-04-11T17:42:25.613Z'
)

```
[[Back to top]](#) 

