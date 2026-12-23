# MultiHostIntegrationsConnectorAttributes

# MultiHostIntegrationsConnectorAttributes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MaxAllowedSources** | **String** | Maximum sources allowed count of a Multi-Host Integration, as a string from the connector template. | [optional] 
**LastSourceUploadCount** | **Int32** | Last upload sources count of a Multi-Host Integration | [optional] 
**ConnectorFileUploadHistory** | [**MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory**](multi-host-integrations-connector-attributes-connector-file-upload-history) |  | [optional] 
**MultihostStatus** |  **Enum** [  "ready",    "processing",    "fileUploadInProgress",    "sourceCreationInProgress",    "aggregationGroupingInProgress",    "aggregationScheduleInProgress",    "deleteInProgress",    "deleteFailed" ] | Multi-Host integration status. | [optional] 
**ShowAccountSchema** |  **Enum** [  "true",    "false" ] | Show account schema. The connector template sets this as the string ""true"" or ""false"". | [optional] [default to "true"]
**ShowEntitlementSchema** |  **Enum** [  "true",    "false" ] | Show entitlement schema. The connector template sets this as the string ""true"" or ""false"". | [optional] [default to "true"]
**MultiHostAttributes** | [**MultiHostIntegrationsConnectorAttributesMultiHostAttributes**](multi-host-integrations-connector-attributes-multi-host-attributes) |  | [optional] 
**MultiValuedAttributes** | **[]String** | Names of the connector attributes that are multi-valued. | [optional] 
**SourceListAttributes** | **[]String** | Names of the connector attributes that each source in the Multi-Host Integration can set. | [optional] 
**DeleteThresholdPercentage** | **Int32** | Percentage threshold from the connector template that specifies when to skip the delete phase. | [optional] 
**BeforeProvisioningRule** | **String** | Name of the before provisioning rule from the connector template. Null when there is none. | [optional] 

## Examples

- Prepare the resource
```powershell
$MultiHostIntegrationsConnectorAttributes = Initialize-MultiHostIntegrationsConnectorAttributes  -MaxAllowedSources 250 `
 -LastSourceUploadCount 40 `
 -ConnectorFileUploadHistory null `
 -MultihostStatus ready `
 -ShowAccountSchema true `
 -ShowEntitlementSchema true `
 -MultiHostAttributes null `
 -MultiValuedAttributes ["additionalConnProperties"] `
 -SourceListAttributes ["url","authType"] `
 -DeleteThresholdPercentage 10 `
 -BeforeProvisioningRule null
```

- Convert the resource to JSON
```powershell
$MultiHostIntegrationsConnectorAttributes | ConvertTo-JSON
```


[[Back to top]](#) 

