# IdentityAttributePreview

# IdentityAttributePreview


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Name of the attribute that is being previewed. | [optional] 
**value** | [**IdentityAttributePreviewValue**](identity-attribute-preview-value) |  | [optional] 
**previous_value** | [**IdentityAttributePreviewPreviousValue**](identity-attribute-preview-previous-value) |  | [optional] 
**error_messages** | [**[]ErrorMessageDto**](error-message-dto) | A list of errors that may have been encountered. Null when there were no errors. | [optional] 
\}

## Example

```python
from sailpoint.identity_profiles.models.identity_attribute_preview import IdentityAttributePreview

identity_attribute_preview = IdentityAttributePreview(
name='email',
value=email@mail.com,
previous_value=oldEmail@mail.com,
error_messages={"locale":"en-US","localeOrigin":"DEFAULT","text":"Error Message"}
)

```
[[Back to top]](#) 

