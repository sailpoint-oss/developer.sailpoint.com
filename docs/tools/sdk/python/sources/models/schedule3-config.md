# Schedule3Config

# Schedule3Config

Extra settings of the schedule. `datasetIds` lists the IDs of the datasets that the scheduled aggregation covers; it is empty when the aggregation covers the whole source.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**dataset_ids** | **[]str** | IDs of the datasets that the scheduled aggregation covers. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.schedule3_config import Schedule3Config

schedule3_config = Schedule3Config(
dataset_ids=[]
)

```
[[Back to top]](#) 

