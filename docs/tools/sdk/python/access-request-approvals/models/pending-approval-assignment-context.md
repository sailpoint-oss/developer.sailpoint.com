# PendingApprovalAssignmentContext

# PendingApprovalAssignmentContext

Context of the assignment that the access was requested for, if any. For example, the identity attributes that matched a dimension-based role.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**requested** | [**AccessRequestContext**](access-request-context) |  | [optional] 
**matched** | **[]Dict[str, object]** | Role and dimension matches that the context attributes produced. | [optional] 
**computed_date** | **str** | When the assignment context was evaluated. | [optional] 
\}

## Example

```python
from sailpoint.access_request_approvals.models.pending_approval_assignment_context import PendingApprovalAssignmentContext

pending_approval_assignment_context = PendingApprovalAssignmentContext(
requested=sailpoint.access_request_approvals.models.access_request_context.Access Request Context(
                    context_attributes = [
                        sailpoint.access_request_approvals.models.context_attribute_dto.Context Attribute Dto(
                            attribute = 'location', 
                            value = Austin, 
                            derived = False, )
                        ], ),
matched=[
                    { }
                    ],
computed_date='Wed Feb 14 10:58:42'
)

```
[[Back to top]](#) 

