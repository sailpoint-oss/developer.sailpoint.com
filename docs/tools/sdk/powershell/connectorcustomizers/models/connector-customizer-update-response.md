# ConnectorCustomizerUpdateResponse

# ConnectorCustomizerUpdateResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | the ID of connector customizer. | [optional] 
**Name** | **String** | name of the connector customizer. | [optional] 
**TenantId** | **String** | Connector customizer tenant id. | [optional] 
**Created** | **System.DateTime** | Date-time when the connector customizer was created. | [optional] 
**ImageVersion** | **Int64** | Connector customizer image version. Omitted when the customizer has no version yet. | [optional] 
**ImageId** | **String** | Connector customizer image ID. Omitted when the customizer has no version yet. | [optional] 

## Examples

- Prepare the resource
```powershell
$ConnectorCustomizerUpdateResponse = Initialize-ConnectorCustomizerUpdateResponse  -Id b07dc46a-1498-4de8-bfbb-259a68e70c8a `
 -Name connector-customizer-name `
 -TenantId 2c91808568c529c60168cca6f90c1324 `
 -Created 2024-11-10T23:00:00.123Z `
 -ImageVersion 1 `
 -ImageId 2c91808568c529c60168cca6f90c1324
```

- Convert the resource to JSON
```powershell
$ConnectorCustomizerUpdateResponse | ConvertTo-JSON
```


[[Back to top]](#) 

