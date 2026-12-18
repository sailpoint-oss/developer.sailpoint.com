# IdentityAttributePreview

# IdentityAttributePreview

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | Name of the attribute that is being previewed. | [optional] 
**Value** | [**IdentityAttributePreviewValue**](identity-attribute-preview-value) |  | [optional] 
**PreviousValue** | [**IdentityAttributePreviewPreviousValue**](identity-attribute-preview-previous-value) |  | [optional] 
**ErrorMessages** | [**[]ErrorMessageDto**](error-message-dto) | A list of errors that may have been encountered. Null when there were no errors. | [optional] 

## Examples

- Prepare the resource
```powershell
$IdentityAttributePreview = Initialize-IdentityAttributePreview  -Name email `
 -Value null `
 -PreviousValue null `
 -ErrorMessages {"locale":"en-US","localeOrigin":"DEFAULT","text":"Error Message"}
```

- Convert the resource to JSON
```powershell
$IdentityAttributePreview | ConvertTo-JSON
```


[[Back to top]](#) 

