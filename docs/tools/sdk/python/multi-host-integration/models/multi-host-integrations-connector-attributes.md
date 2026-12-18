# MultiHostIntegrationsConnectorAttributes

# MultiHostIntegrationsConnectorAttributes

Connector specific configuration. This configuration will differ for Multi-Host Integration type. On create, the service copies the attributes of the connector template into this map, so values can be strings, numbers, booleans, arrays, objects or null (for example `maxAllowedSources` is the string \"250\").

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**max_allowed_sources** | **str** | Maximum sources allowed count of a Multi-Host Integration, as a string from the connector template. | [optional] 
**last_source_upload_count** | **int** | Last upload sources count of a Multi-Host Integration | [optional] 
**connector_file_upload_history** | [**MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory**](multi-host-integrations-connector-attributes-connector-file-upload-history) |  | [optional] 
**multihost_status** |  **Enum** [  'ready',    'processing',    'fileUploadInProgress',    'sourceCreationInProgress',    'aggregationGroupingInProgress',    'aggregationScheduleInProgress',    'deleteInProgress',    'deleteFailed' ] | Multi-Host integration status. | [optional] 
**show_account_schema** |  **Enum** [  'true',    'false' ] | Show account schema. The connector template sets this as the string \"true\" or \"false\". | [optional] [default to 'true']
**show_entitlement_schema** |  **Enum** [  'true',    'false' ] | Show entitlement schema. The connector template sets this as the string \"true\" or \"false\". | [optional] [default to 'true']
**multi_host_attributes** | [**MultiHostIntegrationsConnectorAttributesMultiHostAttributes**](multi-host-integrations-connector-attributes-multi-host-attributes) |  | [optional] 
**multi_valued_attributes** | **[]str** | Names of the connector attributes that are multi-valued. | [optional] 
**source_list_attributes** | **[]str** | Names of the connector attributes that each source in the Multi-Host Integration can set. | [optional] 
**delete_threshold_percentage** | **int** | Percentage threshold from the connector template that specifies when to skip the delete phase. | [optional] 
**before_provisioning_rule** | **str** | Name of the before provisioning rule from the connector template. Null when there is none. | [optional] 
\}

## Example

```python
from sailpoint.multi_host_integration.models.multi_host_integrations_connector_attributes import MultiHostIntegrationsConnectorAttributes

multi_host_integrations_connector_attributes = MultiHostIntegrationsConnectorAttributes(
max_allowed_sources='250',
last_source_upload_count=40,
connector_file_upload_history=sailpoint.multi_host_integration.models.multi_host_integrations_connector_attributes_connector_file_upload_history.MultiHostIntegrations_connectorAttributes_connectorFileUploadHistory(
                    connector_file_name_uploaded_date = '2024-08-29T10:20:38.896479Z', ),
multihost_status='ready',
show_account_schema='true',
show_entitlement_schema='true',
multi_host_attributes=sailpoint.multi_host_integration.models.multi_host_integrations_connector_attributes_multi_host_attributes.MultiHostIntegrations_connectorAttributes_multiHostAttributes(
                    password = 'Password', 
                    connector_files = 'mssql-jdbc-8.4.1.jre8.jar', 
                    auth_type = 'SQLAuthentication', 
                    user = 'My Username', ),
multi_valued_attributes=["additionalConnProperties"],
source_list_attributes=["url","authType"],
delete_threshold_percentage=10,
before_provisioning_rule=''
)

```
[[Back to top]](#) 

