# Accessmodelmetadataitem

# Accessmodelmetadataitem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Key** | **String** | Technical name of the metadata attribute. | [optional] 
**Name** | **String** | Display name of the metadata attribute. | [optional] 
**Type** | **String** | Type of the metadata attribute. | [optional] 
**Multiselect** | **Boolean** | Indicates whether the metadata attribute allows more than one value. | [optional] [default to $false]
**ObjectTypes** | **[]String** | Object types that the metadata attribute applies to. | [optional] 
**Description** | **String** | Description of the metadata attribute. | [optional] 
**Value** | **String** | Technical name of the metadata value. | [optional] 
**ValueName** | **String** | Display name of the metadata value. | [optional] 
**AccessType** | **String** | Type of the access item that has the metadata value. This field is returned only in the `accessModelMetadata` list of an identity document. | [optional] 

## Examples

- Prepare the resource
```powershell
$Accessmodelmetadataitem = Initialize-Accessmodelmetadataitem  -Key iscFederalClassifications `
 -Name Federal Classifications `
 -Type governance `
 -Multiselect true `
 -ObjectTypes ["general"] `
 -Description Classification used by government organizations to specify the level of confidentiality for an access item. `
 -Value topSecret `
 -ValueName Top Secret `
 -AccessType ROLE
```

- Convert the resource to JSON
```powershell
$Accessmodelmetadataitem | ConvertTo-JSON
```


[[Back to top]](#) 

