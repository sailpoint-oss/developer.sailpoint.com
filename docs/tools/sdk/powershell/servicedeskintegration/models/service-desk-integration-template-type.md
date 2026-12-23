# ServiceDeskIntegrationTemplateType

# ServiceDeskIntegrationTemplateType

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | This is the name of the type. | [optional] 
**Type** | **String** | This is the type value for the type. | [required]
**ScriptName** | **String** | This is the scriptName attribute value for the type. | [required]
**Licenses** | **[]System.Collections.Hashtable** | Licenses that the tenant needs to use this type. Each item maps a license category to a license name. An empty list means that no license is needed. | [optional] 
**ConnectorMetadata** | **map[string]String** | Metadata of the connector that implements this type. | [optional] 

## Examples

- Prepare the resource
```powershell
$ServiceDeskIntegrationTemplateType = Initialize-ServiceDeskIntegrationTemplateType  -Name aName `
 -Type aType `
 -ScriptName aScriptName `
 -Licenses [{"integrations":"CONN_SERVICE_NOW_SDIM"}] `
 -ConnectorMetadata {"encrypted":"client_secret,refresh_token,oauth_token_info","scope":"*:*","category":"ServiceDeskIntegration","supportedUI":"ANGULAR","platform":"ccg"}
```

- Convert the resource to JSON
```powershell
$ServiceDeskIntegrationTemplateType | ConvertTo-JSON
```


[[Back to top]](#) 

