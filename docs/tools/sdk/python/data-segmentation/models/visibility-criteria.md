# VisibilityCriteria

# VisibilityCriteria


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expression** | [**Expression**](expression) |  | [optional] 
\}

## Example

```python
from sailpoint.data_segmentation.models.visibility_criteria import VisibilityCriteria

visibility_criteria = VisibilityCriteria(
expression=sailpoint.data_segmentation.models.expression.Expression(
                    operator = 'EQUALS', 
                    attribute = 'location', 
                    value = sailpoint.data_segmentation.models.value.Value(
                        type = 'STRING', ), 
                    metadata = sailpoint.data_segmentation.models.expression_metadata.Expression_metadata(
                        source_id = '2c9180835d2e5168015d32f890ca1581', 
                        schema_id = '2c9180835d2e5168015d32f890ca1582', 
                        schema_name = 'account', 
                        extra_expression = null, 
                        is_amm = False, ), 
                    children = [], )
)

```
[[Back to top]](#) 

