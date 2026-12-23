# Scope

# Scope

This defines what access the segment is giving

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**scope** | **ScopeType** |  | [optional] 
**visibility** | **ScopeVisibilityType** |  | [optional] 
**scope_filter** | [**VisibilityCriteria**](visibility-criteria) | The filter that selects the objects of the scope. `null` when the visibility is not `FILTER`. | [optional] 
**scope_selection** | [**[]Ref**](ref) | The objects selected for the scope. `null` when the visibility is not `SELECTION`. | [optional] 
\}

## Example

```python
from sailpoint.data_segmentation.models.scope import Scope

scope = Scope(
scope='ALL',
visibility='ALL',
scope_filter=sailpoint.data_segmentation.models.visibility_criteria.Visibility Criteria(
                    expression = sailpoint.data_segmentation.models.expression.Expression(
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
                        children = [], ), ),
scope_selection=[{"type":"IDENTITY","id":"29cb6c061da843ea8be4b3125f248f2a"},{"type":"IDENTITY","id":"f7b1b8a35fed4fd4ad2982014e137e19"}]
)

```
[[Back to top]](#) 

