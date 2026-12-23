# ServiceDeskIntegrationDto

# ServiceDeskIntegrationDto

Import this model from the entry point of its package:

```typescript
import { ServiceDeskIntegrationDto } from '@sailpoint/angular-sdk/service_desk_integration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **(optional)** `string` | Unique identifier for the Service Desk integration | [default to undefined]
**name** | `string` | Service Desk integration\'s name. The name must be unique. | [default to undefined]
**created** | **(optional)** `string` | The date and time the Service Desk integration was created | [default to undefined]
**modified** | **(optional)** `string` | The date and time the Service Desk integration was last modified | [default to undefined]
**description** | `string` | Service Desk integration\'s description. | [default to undefined]
**type** | `string` | Service Desk integration types:  - ServiceNowSDIM - ServiceNow  | [default to 'ServiceNowSDIM']
**ownerRef** | **(optional)** `OwnerDto` | Owner of the Service Desk integration. This is null when the integration has no owner. | [default to undefined]
**clusterRef** | **(optional)** `SourceClusterDto` |  | [default to undefined]
**cluster** | **(optional)** `string` | Deprecated. Use clusterRef instead. Cluster ID for the Service Desk integration. | [default to undefined]
**managedSources** | **(optional)** `Array<string>` | Deprecated. Use provisioningConfig.managedResourceRefs instead. Source IDs for the Service Desk integration. | [default to undefined]
**provisioningConfig** | **(optional)** `ProvisioningConfig` |  | [default to undefined]
**attributes** |  | Service Desk integration\'s attributes. Validation constraints enforced by the implementation. | [default to undefined]
**beforeProvisioningRule** | **(optional)** `BeforeProvisioningRuleDto` |  | [default to undefined]
**credentialProviderEnabled** | **(optional)** `boolean` | Indicates whether a credential provider is used for this Service Desk integration. | [default to false]

