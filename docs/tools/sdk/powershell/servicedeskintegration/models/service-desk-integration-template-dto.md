# ServiceDeskIntegrationTemplateDto

# ServiceDeskIntegrationTemplateDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | System-generated unique ID of the Object. Templates have no ID, so this is null for a template. | [optional] [readonly] 
**Name** | **String** | Name of the Object | [required]
**Created** | **System.DateTime** | Creation date of the Object. This is null for a template. | [optional] [readonly] 
**Modified** | **System.DateTime** | Last modification date of the Object. This is null for a template. | [optional] [readonly] 
**Type** | **String** | The 'type' property specifies the type of the Service Desk integration template. | [required][default to "Web Service SDIM"]
**Attributes** | **map[string]AnyType** | The 'attributes' property value is a map of attributes available for integrations using this Service Desk integration template. | [required]
**ProvisioningConfig** | [**ProvisioningConfig**](provisioning-config) |  | [required]

## Examples

- Prepare the resource
```powershell
$ServiceDeskIntegrationTemplateDto = Initialize-ServiceDeskIntegrationTemplateDto  -Id null `
 -Name aName `
 -Created null `
 -Modified null `
 -Type Web Service SDIM `
 -Attributes {"property":"value","key":"value"} `
 -ProvisioningConfig null
```

- Convert the resource to JSON
```powershell
$ServiceDeskIntegrationTemplateDto | ConvertTo-JSON
```


[[Back to top]](#) 

