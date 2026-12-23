# Expression

# Expression


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**operator** |  **Enum** [  'AND',    'EQUALS' ] | Operator for the expression | [optional] 
**attribute** | **str** | Name for the attribute | [optional] 
**value** | [**Value**](value) |  | [optional] 
**metadata** | [**ExpressionMetadata**](expression-metadata) |  | [optional] 
**children** | [**[]ExpressionChildrenInner**](expression-children-inner) | List of expressions | [optional] 
\}

## Example

```python
from sailpoint.data_segmentation.models.expression import Expression

expression = Expression(
operator='EQUALS',
attribute='location',
value=sailpoint.data_segmentation.models.value.Value(
                    type = 'STRING', 
                    value = 'Austin', ),
metadata=sailpoint.data_segmentation.models.expression_metadata.Expression_metadata(
                    source_id = '2c9180835d2e5168015d32f890ca1581', 
                    schema_id = '2c9180835d2e5168015d32f890ca1582', 
                    schema_name = 'account', 
                    extra_expression = null, 
                    is_amm = False, ),
children=[]
)

```
[[Back to top]](#) 

