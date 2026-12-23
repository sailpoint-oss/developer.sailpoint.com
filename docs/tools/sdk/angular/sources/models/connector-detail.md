# ConnectorDetail

# ConnectorDetail

Import this model from the entry point of its package:

```typescript
import { ConnectorDetail } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **(optional)** `string` | The connector name | [default to undefined]
**type** | **(optional)** `string` | The connector type | [default to undefined]
**className** | **(optional)** `string` | The connector class name | [default to undefined]
**scriptName** | **(optional)** `string` | The connector script name | [default to undefined]
**applicationXml** | **(optional)** `string` | The connector application xml | [default to undefined]
**provisioningPolicies** | **(optional)** `Array<ProvisioningPolicyDto>` | Default provisioning policies parsed from the connector application XML templates. Always an array; empty when the connector ships no templates. | [default to undefined]
**correlationConfigXml** | **(optional)** `string` | The connector correlation config xml | [default to undefined]
**sourceConfigXml** | **(optional)** `string` | The connector source config xml | [default to undefined]
**sourceConfig** | **(optional)** `string` | The connector source config | [default to undefined]
**sourceConfigFrom** | **(optional)** `string` | The connector source config origin | [default to undefined]
**s3Location** | **(optional)** `string` | storage path key for this connector | [default to undefined]
**uploadedFiles** | **(optional)** `Array<string>` | The list of uploaded files supported by the connector. If there was any executable files uploaded to thee connector. Typically this be empty as the executable be uploaded at source creation. | [default to undefined]
**fileUpload** | **(optional)** `boolean` | true if the source is file upload | [default to false]
**directConnect** | **(optional)** `boolean` | true if the source is a direct connect source | [default to false]
**translationProperties** | **(optional)**  | A map containing translation attributes by loacale key | [default to undefined]
**connectorMetadata** | **(optional)**  | A map containing metadata pertinent to the UI to be used | [default to undefined]
**status** | **(optional)** `string` | The connector status | [default to undefined]
**machineClassificationCriteria** | **(optional)** `any` | Criteria from the connector that classify accounts of the source as machine accounts. This is a tree of conditions (operation, attribute, value and children). This is null when the connector has no machine classification criteria. | [default to undefined]
**featureDependentSchemaAttributes** | **(optional)** `any` | Schema attributes that the connector adds when some features are enabled, as configured in the connector. This is null when the connector has none. | [default to undefined]
**expressSetupConfig** | **(optional)** `any` | Express setup configuration of the connector. This is null when the connector has no express setup. | [default to undefined]
**accountCorrelationConfig** | **(optional)** `string` | Default account correlation configuration of the connector. This is null when the connector has no default account correlation configuration. | [default to undefined]

