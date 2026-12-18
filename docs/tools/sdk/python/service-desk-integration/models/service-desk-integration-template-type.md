# ServiceDeskIntegrationTemplateType

# ServiceDeskIntegrationTemplateType

This represents a Service Desk Integration template type.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | This is the name of the type. | [optional] 
**type** | **str** | This is the type value for the type. | [required]
**script_name** | **str** | This is the scriptName attribute value for the type. | [required]
**licenses** | **[]Dict[str, str]** | Licenses that the tenant needs to use this type. Each item maps a license category to a license name. An empty list means that no license is needed. | [optional] 
**connector_metadata** | **map[string]str** | Metadata of the connector that implements this type. | [optional] 
\}

## Example

```python
from sailpoint.service_desk_integration.models.service_desk_integration_template_type import ServiceDeskIntegrationTemplateType

service_desk_integration_template_type = ServiceDeskIntegrationTemplateType(
name='aName',
type='aType',
script_name='aScriptName',
licenses=[{"integrations":"CONN_SERVICE_NOW_SDIM"}],
connector_metadata={"encrypted":"client_secret,refresh_token,oauth_token_info","scope":"*:*","category":"ServiceDeskIntegration","supportedUI":"ANGULAR","platform":"ccg"}
)

```
[[Back to top]](#) 

