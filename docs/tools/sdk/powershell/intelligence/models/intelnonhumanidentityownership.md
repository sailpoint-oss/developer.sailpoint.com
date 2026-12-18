# Intelnonhumanidentityownership

# Intelnonhumanidentityownership

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Agents** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype AI Agent. | [required]
**Applications** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Application. | [required]
**McpServers** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype MCP Server. | [optional] 
**Credentials** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Credential. | [optional] 
**MachineAccounts** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Machine Account. | [optional] 
**Endpoints** | [**Intelnonhumanidentityownershipcategory**](intelnonhumanidentityownershipcategory) | Ownership for non-human identities with subtype Endpoint. | [optional] 

## Examples

- Prepare the resource
```powershell
$Intelnonhumanidentityownership = Initialize-Intelnonhumanidentityownership  -Agents null `
 -Applications null `
 -McpServers null `
 -Credentials null `
 -MachineAccounts null `
 -Endpoints null
```

- Convert the resource to JSON
```powershell
$Intelnonhumanidentityownership | ConvertTo-JSON
```


[[Back to top]](#) 

