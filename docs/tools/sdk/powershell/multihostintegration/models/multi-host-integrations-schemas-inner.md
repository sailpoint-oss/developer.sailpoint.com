# MultiHostIntegrationsSchemasInner

# MultiHostIntegrationsSchemasInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "CONNECTOR_SCHEMA" ] | Type of object being referenced. | [optional] 
**Id** | **String** | Schema ID. | [optional] 
**Name** | **String** | Schema's human-readable display name. | [optional] 
**Configuration** | **map[string]AnyType** | Extra configuration of the schema, for example the group member attribute of a group schema. This is an empty object when the schema has no extra configuration. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$MultiHostIntegrationsSchemasInner = Initialize-MultiHostIntegrationsSchemasInner  -Type CONNECTOR_SCHEMA `
 -Id 2c91808568c529c60168cca6f90c1777 `
 -Name MySchema `
 -Configuration {"groupMemberAttribute":"member"}
```

- Convert the resource to JSON
```powershell
$MultiHostIntegrationsSchemasInner | ConvertTo-JSON
```


[[Back to top]](#) 

