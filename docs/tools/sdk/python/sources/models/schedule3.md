# Schedule3

# Schedule3


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'ACCOUNT_AGGREGATION',    'GROUP_AGGREGATION',    'APP_DISCOVERY',    'AI_AGENT_AGGREGATION',    'APPLICATION_DISCOVERY',    'MACHINE_IDENTITY_AGGREGATION' ] | The type of the Schedule. | [required]
**cron_expression** | **str** | The cron expression of the schedule. | [required]
**config** | **Schedule3Config** |  | [optional] 
\}

## Example

```python
from sailpoint.sources.models.schedule3 import Schedule3

schedule3 = Schedule3(
type='ACCOUNT_AGGREGATION',
cron_expression='0 0 5,13,21 * * ?',
config={"datasetIds":[]}
)

```
[[Back to top]](#) 

