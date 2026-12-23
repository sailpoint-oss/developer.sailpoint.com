# ApprovalItemDetails

# ApprovalItemDetails


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The approval item's ID | [optional] 
**account** | **str** | The account referenced by the approval item | [optional] 
**application** | **str** | The name of the application/source | [optional] 
**name** | **str** | The attribute's name | [optional] 
**operation** | **str** | The attribute's operation | [optional] 
**value** | **str** | The attribute's value | [optional] 
**state** | [**WorkItemState**](work-item-state) |  | [optional] 
**reviewer_comment** | **str** | Comment that the reviewer added when deciding this approval item. Null when there is no comment. | [optional] 
**reviewer_comment_date** | **datetime** | When the reviewer added the comment. Null when there is no comment. | [optional] 
\}

## Example

```python
from sailpoint.work_items.models.approval_item_details import ApprovalItemDetails

approval_item_details = ApprovalItemDetails(
id='2c9180835d2e5168015d32f890ca1581',
account='john.smith',
application='Active Directory',
name='emailAddress',
operation='update',
value='a@b.com',
state=,
reviewer_comment='Approved for the Q3 project.',
reviewer_comment_date='2024-03-07T05:00Z'
)

```
[[Back to top]](#) 

