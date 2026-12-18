# ServiceDeskIntegrationTemplateType

# ServiceDeskIntegrationTemplateType

Import this model from the entry point of its package:

```typescript
import { ServiceDeskIntegrationTemplateType } from '@sailpoint/angular-sdk/service_desk_integration';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **(optional)** `string` | This is the name of the type. | [default to undefined]
**type** | `string` | This is the type value for the type. | [default to undefined]
**scriptName** | `string` | This is the scriptName attribute value for the type. | [default to undefined]
**licenses** | **(optional)** `Array<{ [key: string]: string; }>` | Licenses that the tenant needs to use this type. Each item maps a license category to a license name. An empty list means that no license is needed. | [default to undefined]
**connectorMetadata** | **(optional)**  | Metadata of the connector that implements this type. | [default to undefined]

