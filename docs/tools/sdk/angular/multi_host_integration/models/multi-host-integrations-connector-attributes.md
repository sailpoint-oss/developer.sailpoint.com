# MultiHostIntegrationsConnectorAttributes

# MultiHostIntegrationsConnectorAttributes

Import this model from the entry point of its package:

```typescript
import { MultiHostIntegrationsConnectorAttributes } from '@sailpoint/angular-sdk/multi_host_integration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**maxAllowedSources** | **(optional)** `string` | Maximum sources allowed count of a Multi-Host Integration, as a string from the connector template. | [default to undefined]
**lastSourceUploadCount** | **(optional)** `number` | Last upload sources count of a Multi-Host Integration | [default to undefined]
**connectorFileUploadHistory** | **(optional)** `MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory` |  | [default to undefined]
**multihost_status** | **(optional)** `string` | Multi-Host integration status. | [default to undefined]
**showAccountSchema** | **(optional)** `string` | Show account schema. The connector template sets this as the string \"true\" or \"false\". | [default to ShowAccountSchemaEnum_True]
**showEntitlementSchema** | **(optional)** `string` | Show entitlement schema. The connector template sets this as the string \"true\" or \"false\". | [default to ShowEntitlementSchemaEnum_True]
**multiHostAttributes** | **(optional)** `MultiHostIntegrationsConnectorAttributesMultiHostAttributes` |  | [default to undefined]
**multiValuedAttributes** | **(optional)** `Array<string>` | Names of the connector attributes that are multi-valued. | [default to undefined]
**sourceListAttributes** | **(optional)** `Array<string>` | Names of the connector attributes that each source in the Multi-Host Integration can set. | [default to undefined]
**deleteThresholdPercentage** | **(optional)** `number` | Percentage threshold from the connector template that specifies when to skip the delete phase. | [default to undefined]
**beforeProvisioningRule** | **(optional)** `string` | Name of the before provisioning rule from the connector template. Null when there is none. | [default to undefined]

