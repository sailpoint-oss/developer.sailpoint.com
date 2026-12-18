# AccessRequestContext

# AccessRequestContext

Context attributes of the requested-for identity that were used to evaluate the access request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**context_attributes** | [**[]ContextAttributeDto**](context-attribute-dto) | List of context attributes. | [optional] 
\}

## Example

```python
from sailpoint.access_request_approvals.models.access_request_context import AccessRequestContext

access_request_context = AccessRequestContext(
context_attributes=[
                    sailpoint.access_request_approvals.models.context_attribute_dto.Context Attribute Dto(
                        attribute = 'location', 
                        value = Austin, 
                        derived = False, )
                    ]
)

```
[[Back to top]](#) 

