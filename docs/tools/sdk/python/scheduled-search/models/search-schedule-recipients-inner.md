# SearchScheduleRecipientsInner

# SearchScheduleRecipientsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'IDENTITY' ] | The type of object being referenced | [required]
**id** | **str** | The ID of the referenced object | [required]
**name** | **str** | The name of the identity. The API adds it to responses; it is ignored in requests. It is null when the API cannot find the identity, for example in the response to a create request. | [optional] [readonly] 
\}

## Example

```python
from sailpoint.scheduled_search.models.search_schedule_recipients_inner import SearchScheduleRecipientsInner

search_schedule_recipients_inner = SearchScheduleRecipientsInner(
type='IDENTITY',
id='2c9180867624cbd7017642d8c8c81f67',
name='john.doe'
)

```
[[Back to top]](#) 

