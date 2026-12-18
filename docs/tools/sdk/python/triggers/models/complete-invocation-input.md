# CompleteInvocationInput

# CompleteInvocationInput


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**localized_error** | [**CompleteInvocationInputLocalizedError**](complete-invocation-input-localized-error) |  | [optional] 
**output** | **object** | Trigger output that completed the invocation. Its schema is defined in the trigger definition. | [optional] 
\}

## Example

```python
from sailpoint.triggers.models.complete_invocation_input import CompleteInvocationInput

complete_invocation_input = CompleteInvocationInput(
localized_error=sailpoint.triggers.models.complete_invocation_input_localized_error.CompleteInvocationInput_localizedError(
                    locale = 'en-US', 
                    locale_origin = 'DEFAULT', 
                    text = 'request failed with status: 405', ),
output={"approved":false}
)

```
[[Back to top]](#) 

