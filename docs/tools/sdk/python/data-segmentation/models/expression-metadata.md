# ExpressionMetadata

# ExpressionMetadata

Extra information about the attribute that the expression uses, such as the source and account schema it comes from. Usually `null`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**source_id** | **str** | The ID of the source whose account attribute the expression uses. | [optional] 
**schema_id** | **str** | The ID of the account schema whose attribute the expression uses. | [optional] 
**schema_name** | **str** | The name of the account schema whose attribute the expression uses. | [optional] 
**extra_expression** | [**Expression**](expression) | An additional expression that is evaluated together with this expression. | [optional] 
**is_amm** | **bool** | Indicates whether the expression uses an access model metadata attribute. | [optional] [default to False]
\}

## Example

```python
from sailpoint.data_segmentation.models.expression_metadata import ExpressionMetadata

expression_metadata = ExpressionMetadata(
source_id='2c9180835d2e5168015d32f890ca1581',
schema_id='2c9180835d2e5168015d32f890ca1582',
schema_name='account',
extra_expression=sailpoint.data_segmentation.models.expression.Expression(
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
                    children = [], ),
is_amm=False
)

```
[[Back to top]](#) 

