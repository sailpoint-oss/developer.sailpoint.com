# CompleteInvocationInputLocalizedError

# CompleteInvocationInputLocalizedError

Localized error message that indicates a failed invocation. It is null when the invocation did not fail.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**locale** | **str** | The locale for the message text, a BCP 47 language tag. | [optional] 
**locale_origin** | **LocaleOrigin** |  | [optional] 
**text** | **str** | Text of the error message in the indicated locale. | [optional] 
\}

## Example

```python
from sailpoint.triggers.models.complete_invocation_input_localized_error import CompleteInvocationInputLocalizedError

complete_invocation_input_localized_error = CompleteInvocationInputLocalizedError(
locale='en-US',
locale_origin='DEFAULT',
text='request failed with status: 405'
)

```
[[Back to top]](#) 

