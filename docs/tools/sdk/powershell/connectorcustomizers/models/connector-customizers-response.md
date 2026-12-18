# ConnectorCustomizersResponse

# ConnectorCustomizersResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Connector customizer ID. | [optional] [readonly] 
**Name** | **String** | Connector customizer name. | [optional] 
**ImageVersion** | **Int64** | Connector customizer image version. Omitted when the customizer has no version yet. | [optional] 
**ImageId** | **String** | Connector customizer image ID. Omitted when the customizer has no version yet. | [optional] 
**TenantId** | **String** | Connector customizer tenant id. | [optional] 
**Created** | **System.DateTime** | Date-time when the connector customizer was created | [optional] 

## Examples

- Prepare the resource
```powershell
$ConnectorCustomizersResponse = Initialize-ConnectorCustomizersResponse  -Id b07dc46a-1498-4de8-bfbb-259a68e70c8a `
 -Name connector-customizer-name `
 -ImageVersion 1 `
 -ImageId 2c91808568c529c60168cca6f90c1324 `
 -TenantId 2c91808568c529c60168cca6f90c1324 `
 -Created 2024-11-10T23:00:00.123Z
```

- Convert the resource to JSON
```powershell
$ConnectorCustomizersResponse | ConvertTo-JSON
```


[[Back to top]](#) 

