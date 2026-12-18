# ConnectorDetail

# ConnectorDetail

Import this model from the entry point of its package:

```typescript
import { ConnectorDetail } from '@sailpoint/angular-sdk/connectors';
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
**licenses** | **(optional)** `Array<{ [key: string]: string; }>` | License information for the connector. Each item maps a license key to the product flag name that the source needs (for example `integrations`). | [default to undefined]
**privilegeCriteria** | **(optional)** `Array<ConnectorDetailPrivilegeCriteriaInner>` | Recommended criteria that mark entitlements or roles of this connector as privileged. Null when the connector defines none. | [default to undefined]
**machineClassificationCriteria** | **(optional)**  | Criteria (a tree of filter operations) used to classify accounts of this connector as machine accounts. Null when the connector defines none. | [default to undefined]
**featureDependentSchemaAttributes** | **(optional)** `string` | A JSON document, as a string, that lists schema attributes that are added when a connector feature is turned on. Null when the connector defines none. | [default to undefined]
**accountCorrelationConfig** | **(optional)** `string` | The default account correlation configuration of the connector, as a JSON string. Null when the connector defines none. | [default to undefined]
**expressSetupConfig** | **(optional)**  | The configuration of the express source setup form of the connector. Null when the connector has no express setup. | [default to undefined]
**datasets** | **(optional)** `Array<ConnectorDetailDatasetsInner>` | The datasets from the sp-connect connector specification, when present. Always null for connectors that are not sp-connect connectors. | [default to undefined]
**resources** | **(optional)** `Array<{ [key: string]: any; }>` | The resources from the sp-connect connector specification, when present. Null for most connectors. | [default to undefined]

