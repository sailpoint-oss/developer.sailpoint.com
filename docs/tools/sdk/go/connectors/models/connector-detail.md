# ConnectorDetail

# ConnectorDetail

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | The connector name | [optional] 
**Type** | Pointer to **string** | The connector type | [optional] 
**ClassName** | Pointer to **string** | The connector class name | [optional] 
**ScriptName** | Pointer to **string** | The connector script name | [optional] 
**ApplicationXml** | Pointer to **string** | The connector application xml | [optional] 
**ProvisioningPolicies** | Pointer to [**[]ProvisioningPolicyDto**](provisioning-policy-dto) | Default provisioning policies parsed from the connector application XML templates. Always an array; empty when the connector ships no templates. | [optional] 
**CorrelationConfigXml** | Pointer to **string** | The connector correlation config xml | [optional] 
**SourceConfigXml** | Pointer to **string** | The connector source config xml | [optional] 
**SourceConfig** | Pointer to **NullableString** | The connector source config | [optional] 
**SourceConfigFrom** | Pointer to **NullableString** | The connector source config origin | [optional] 
**S3Location** | Pointer to **string** | storage path key for this connector | [optional] 
**UploadedFiles** | Pointer to **[]string** | The list of uploaded files supported by the connector. If there was any executable files uploaded to thee connector. Typically this be empty as the executable be uploaded at source creation. | [optional] 
**FileUpload** | Pointer to **bool** | true if the source is file upload | [optional] [default to false]
**DirectConnect** | Pointer to **bool** | true if the source is a direct connect source | [optional] [default to false]
**TranslationProperties** | Pointer to **map[string]interface\{\}** | A map containing translation attributes by loacale key | [optional] 
**ConnectorMetadata** | Pointer to **map[string]interface\{\}** | A map containing metadata pertinent to the UI to be used | [optional] 
**Status** | Pointer to **string** | The connector status | [optional] 
**Licenses** | Pointer to **[]map[string]string** | License information for the connector. Each item maps a license key to the product flag name that the source needs (for example `integrations`). | [optional] 
**PrivilegeCriteria** | Pointer to [**[]ConnectorDetailPrivilegeCriteriaInner**](connector-detail-privilege-criteria-inner) | Recommended criteria that mark entitlements or roles of this connector as privileged. Null when the connector defines none. | [optional] 
**MachineClassificationCriteria** | Pointer to **map[string]interface\{\}** | Criteria (a tree of filter operations) used to classify accounts of this connector as machine accounts. Null when the connector defines none. | [optional] 
**FeatureDependentSchemaAttributes** | Pointer to **NullableString** | A JSON document, as a string, that lists schema attributes that are added when a connector feature is turned on. Null when the connector defines none. | [optional] 
**AccountCorrelationConfig** | Pointer to **NullableString** | The default account correlation configuration of the connector, as a JSON string. Null when the connector defines none. | [optional] 
**ExpressSetupConfig** | Pointer to **map[string]interface\{\}** | The configuration of the express source setup form of the connector. Null when the connector has no express setup. | [optional] 
**Datasets** | Pointer to [**[]ConnectorDetailDatasetsInner**](connector-detail-datasets-inner) | The datasets from the sp-connect connector specification, when present. Always null for connectors that are not sp-connect connectors. | [optional] 
**Resources** | Pointer to **[]map[string]interface\{\}** | The resources from the sp-connect connector specification, when present. Null for most connectors. | [optional] 

## Methods

### NewConnectorDetail

`func NewConnectorDetail() *ConnectorDetail`

NewConnectorDetail instantiates a new ConnectorDetail object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorDetailWithDefaults

`func NewConnectorDetailWithDefaults() *ConnectorDetail`

NewConnectorDetailWithDefaults instantiates a new ConnectorDetail object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *ConnectorDetail) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ConnectorDetail) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ConnectorDetail) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ConnectorDetail) HasName() bool`

HasName returns a boolean if a field has been set.

### GetType

`func (o *ConnectorDetail) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ConnectorDetail) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ConnectorDetail) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *ConnectorDetail) HasType() bool`

HasType returns a boolean if a field has been set.

### GetClassName

`func (o *ConnectorDetail) GetClassName() string`

GetClassName returns the ClassName field if non-nil, zero value otherwise.

### GetClassNameOk

`func (o *ConnectorDetail) GetClassNameOk() (*string, bool)`

GetClassNameOk returns a tuple with the ClassName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetClassName

`func (o *ConnectorDetail) SetClassName(v string)`

SetClassName sets ClassName field to given value.

### HasClassName

`func (o *ConnectorDetail) HasClassName() bool`

HasClassName returns a boolean if a field has been set.

### GetScriptName

`func (o *ConnectorDetail) GetScriptName() string`

GetScriptName returns the ScriptName field if non-nil, zero value otherwise.

### GetScriptNameOk

`func (o *ConnectorDetail) GetScriptNameOk() (*string, bool)`

GetScriptNameOk returns a tuple with the ScriptName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScriptName

`func (o *ConnectorDetail) SetScriptName(v string)`

SetScriptName sets ScriptName field to given value.

### HasScriptName

`func (o *ConnectorDetail) HasScriptName() bool`

HasScriptName returns a boolean if a field has been set.

### GetApplicationXml

`func (o *ConnectorDetail) GetApplicationXml() string`

GetApplicationXml returns the ApplicationXml field if non-nil, zero value otherwise.

### GetApplicationXmlOk

`func (o *ConnectorDetail) GetApplicationXmlOk() (*string, bool)`

GetApplicationXmlOk returns a tuple with the ApplicationXml field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApplicationXml

`func (o *ConnectorDetail) SetApplicationXml(v string)`

SetApplicationXml sets ApplicationXml field to given value.

### HasApplicationXml

`func (o *ConnectorDetail) HasApplicationXml() bool`

HasApplicationXml returns a boolean if a field has been set.

### GetProvisioningPolicies

`func (o *ConnectorDetail) GetProvisioningPolicies() []ProvisioningPolicyDto`

GetProvisioningPolicies returns the ProvisioningPolicies field if non-nil, zero value otherwise.

### GetProvisioningPoliciesOk

`func (o *ConnectorDetail) GetProvisioningPoliciesOk() (*[]ProvisioningPolicyDto, bool)`

GetProvisioningPoliciesOk returns a tuple with the ProvisioningPolicies field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProvisioningPolicies

`func (o *ConnectorDetail) SetProvisioningPolicies(v []ProvisioningPolicyDto)`

SetProvisioningPolicies sets ProvisioningPolicies field to given value.

### HasProvisioningPolicies

`func (o *ConnectorDetail) HasProvisioningPolicies() bool`

HasProvisioningPolicies returns a boolean if a field has been set.

### GetCorrelationConfigXml

`func (o *ConnectorDetail) GetCorrelationConfigXml() string`

GetCorrelationConfigXml returns the CorrelationConfigXml field if non-nil, zero value otherwise.

### GetCorrelationConfigXmlOk

`func (o *ConnectorDetail) GetCorrelationConfigXmlOk() (*string, bool)`

GetCorrelationConfigXmlOk returns a tuple with the CorrelationConfigXml field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCorrelationConfigXml

`func (o *ConnectorDetail) SetCorrelationConfigXml(v string)`

SetCorrelationConfigXml sets CorrelationConfigXml field to given value.

### HasCorrelationConfigXml

`func (o *ConnectorDetail) HasCorrelationConfigXml() bool`

HasCorrelationConfigXml returns a boolean if a field has been set.

### GetSourceConfigXml

`func (o *ConnectorDetail) GetSourceConfigXml() string`

GetSourceConfigXml returns the SourceConfigXml field if non-nil, zero value otherwise.

### GetSourceConfigXmlOk

`func (o *ConnectorDetail) GetSourceConfigXmlOk() (*string, bool)`

GetSourceConfigXmlOk returns a tuple with the SourceConfigXml field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceConfigXml

`func (o *ConnectorDetail) SetSourceConfigXml(v string)`

SetSourceConfigXml sets SourceConfigXml field to given value.

### HasSourceConfigXml

`func (o *ConnectorDetail) HasSourceConfigXml() bool`

HasSourceConfigXml returns a boolean if a field has been set.

### GetSourceConfig

`func (o *ConnectorDetail) GetSourceConfig() string`

GetSourceConfig returns the SourceConfig field if non-nil, zero value otherwise.

### GetSourceConfigOk

`func (o *ConnectorDetail) GetSourceConfigOk() (*string, bool)`

GetSourceConfigOk returns a tuple with the SourceConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceConfig

`func (o *ConnectorDetail) SetSourceConfig(v string)`

SetSourceConfig sets SourceConfig field to given value.

### HasSourceConfig

`func (o *ConnectorDetail) HasSourceConfig() bool`

HasSourceConfig returns a boolean if a field has been set.

### SetSourceConfigNil

`func (o *ConnectorDetail) SetSourceConfigNil(b bool)`

 SetSourceConfigNil sets the value for SourceConfig to be an explicit nil

### UnsetSourceConfig
`func (o *ConnectorDetail) UnsetSourceConfig()`

UnsetSourceConfig ensures that no value is present for SourceConfig, not even an explicit nil
### GetSourceConfigFrom

`func (o *ConnectorDetail) GetSourceConfigFrom() string`

GetSourceConfigFrom returns the SourceConfigFrom field if non-nil, zero value otherwise.

### GetSourceConfigFromOk

`func (o *ConnectorDetail) GetSourceConfigFromOk() (*string, bool)`

GetSourceConfigFromOk returns a tuple with the SourceConfigFrom field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceConfigFrom

`func (o *ConnectorDetail) SetSourceConfigFrom(v string)`

SetSourceConfigFrom sets SourceConfigFrom field to given value.

### HasSourceConfigFrom

`func (o *ConnectorDetail) HasSourceConfigFrom() bool`

HasSourceConfigFrom returns a boolean if a field has been set.

### SetSourceConfigFromNil

`func (o *ConnectorDetail) SetSourceConfigFromNil(b bool)`

 SetSourceConfigFromNil sets the value for SourceConfigFrom to be an explicit nil

### UnsetSourceConfigFrom
`func (o *ConnectorDetail) UnsetSourceConfigFrom()`

UnsetSourceConfigFrom ensures that no value is present for SourceConfigFrom, not even an explicit nil
### GetS3Location

`func (o *ConnectorDetail) GetS3Location() string`

GetS3Location returns the S3Location field if non-nil, zero value otherwise.

### GetS3LocationOk

`func (o *ConnectorDetail) GetS3LocationOk() (*string, bool)`

GetS3LocationOk returns a tuple with the S3Location field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetS3Location

`func (o *ConnectorDetail) SetS3Location(v string)`

SetS3Location sets S3Location field to given value.

### HasS3Location

`func (o *ConnectorDetail) HasS3Location() bool`

HasS3Location returns a boolean if a field has been set.

### GetUploadedFiles

`func (o *ConnectorDetail) GetUploadedFiles() []string`

GetUploadedFiles returns the UploadedFiles field if non-nil, zero value otherwise.

### GetUploadedFilesOk

`func (o *ConnectorDetail) GetUploadedFilesOk() (*[]string, bool)`

GetUploadedFilesOk returns a tuple with the UploadedFiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUploadedFiles

`func (o *ConnectorDetail) SetUploadedFiles(v []string)`

SetUploadedFiles sets UploadedFiles field to given value.

### HasUploadedFiles

`func (o *ConnectorDetail) HasUploadedFiles() bool`

HasUploadedFiles returns a boolean if a field has been set.

### SetUploadedFilesNil

`func (o *ConnectorDetail) SetUploadedFilesNil(b bool)`

 SetUploadedFilesNil sets the value for UploadedFiles to be an explicit nil

### UnsetUploadedFiles
`func (o *ConnectorDetail) UnsetUploadedFiles()`

UnsetUploadedFiles ensures that no value is present for UploadedFiles, not even an explicit nil
### GetFileUpload

`func (o *ConnectorDetail) GetFileUpload() bool`

GetFileUpload returns the FileUpload field if non-nil, zero value otherwise.

### GetFileUploadOk

`func (o *ConnectorDetail) GetFileUploadOk() (*bool, bool)`

GetFileUploadOk returns a tuple with the FileUpload field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFileUpload

`func (o *ConnectorDetail) SetFileUpload(v bool)`

SetFileUpload sets FileUpload field to given value.

### HasFileUpload

`func (o *ConnectorDetail) HasFileUpload() bool`

HasFileUpload returns a boolean if a field has been set.

### GetDirectConnect

`func (o *ConnectorDetail) GetDirectConnect() bool`

GetDirectConnect returns the DirectConnect field if non-nil, zero value otherwise.

### GetDirectConnectOk

`func (o *ConnectorDetail) GetDirectConnectOk() (*bool, bool)`

GetDirectConnectOk returns a tuple with the DirectConnect field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDirectConnect

`func (o *ConnectorDetail) SetDirectConnect(v bool)`

SetDirectConnect sets DirectConnect field to given value.

### HasDirectConnect

`func (o *ConnectorDetail) HasDirectConnect() bool`

HasDirectConnect returns a boolean if a field has been set.

### GetTranslationProperties

`func (o *ConnectorDetail) GetTranslationProperties() map[string]interface{}`

GetTranslationProperties returns the TranslationProperties field if non-nil, zero value otherwise.

### GetTranslationPropertiesOk

`func (o *ConnectorDetail) GetTranslationPropertiesOk() (*map[string]interface{}, bool)`

GetTranslationPropertiesOk returns a tuple with the TranslationProperties field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTranslationProperties

`func (o *ConnectorDetail) SetTranslationProperties(v map[string]interface{})`

SetTranslationProperties sets TranslationProperties field to given value.

### HasTranslationProperties

`func (o *ConnectorDetail) HasTranslationProperties() bool`

HasTranslationProperties returns a boolean if a field has been set.

### GetConnectorMetadata

`func (o *ConnectorDetail) GetConnectorMetadata() map[string]interface{}`

GetConnectorMetadata returns the ConnectorMetadata field if non-nil, zero value otherwise.

### GetConnectorMetadataOk

`func (o *ConnectorDetail) GetConnectorMetadataOk() (*map[string]interface{}, bool)`

GetConnectorMetadataOk returns a tuple with the ConnectorMetadata field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorMetadata

`func (o *ConnectorDetail) SetConnectorMetadata(v map[string]interface{})`

SetConnectorMetadata sets ConnectorMetadata field to given value.

### HasConnectorMetadata

`func (o *ConnectorDetail) HasConnectorMetadata() bool`

HasConnectorMetadata returns a boolean if a field has been set.

### GetStatus

`func (o *ConnectorDetail) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ConnectorDetail) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ConnectorDetail) SetStatus(v string)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *ConnectorDetail) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### GetLicenses

`func (o *ConnectorDetail) GetLicenses() []map[string]string`

GetLicenses returns the Licenses field if non-nil, zero value otherwise.

### GetLicensesOk

`func (o *ConnectorDetail) GetLicensesOk() (*[]map[string]string, bool)`

GetLicensesOk returns a tuple with the Licenses field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLicenses

`func (o *ConnectorDetail) SetLicenses(v []map[string]string)`

SetLicenses sets Licenses field to given value.

### HasLicenses

`func (o *ConnectorDetail) HasLicenses() bool`

HasLicenses returns a boolean if a field has been set.

### SetLicensesNil

`func (o *ConnectorDetail) SetLicensesNil(b bool)`

 SetLicensesNil sets the value for Licenses to be an explicit nil

### UnsetLicenses
`func (o *ConnectorDetail) UnsetLicenses()`

UnsetLicenses ensures that no value is present for Licenses, not even an explicit nil
### GetPrivilegeCriteria

`func (o *ConnectorDetail) GetPrivilegeCriteria() []ConnectorDetailPrivilegeCriteriaInner`

GetPrivilegeCriteria returns the PrivilegeCriteria field if non-nil, zero value otherwise.

### GetPrivilegeCriteriaOk

`func (o *ConnectorDetail) GetPrivilegeCriteriaOk() (*[]ConnectorDetailPrivilegeCriteriaInner, bool)`

GetPrivilegeCriteriaOk returns a tuple with the PrivilegeCriteria field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrivilegeCriteria

`func (o *ConnectorDetail) SetPrivilegeCriteria(v []ConnectorDetailPrivilegeCriteriaInner)`

SetPrivilegeCriteria sets PrivilegeCriteria field to given value.

### HasPrivilegeCriteria

`func (o *ConnectorDetail) HasPrivilegeCriteria() bool`

HasPrivilegeCriteria returns a boolean if a field has been set.

### SetPrivilegeCriteriaNil

`func (o *ConnectorDetail) SetPrivilegeCriteriaNil(b bool)`

 SetPrivilegeCriteriaNil sets the value for PrivilegeCriteria to be an explicit nil

### UnsetPrivilegeCriteria
`func (o *ConnectorDetail) UnsetPrivilegeCriteria()`

UnsetPrivilegeCriteria ensures that no value is present for PrivilegeCriteria, not even an explicit nil
### GetMachineClassificationCriteria

`func (o *ConnectorDetail) GetMachineClassificationCriteria() map[string]interface{}`

GetMachineClassificationCriteria returns the MachineClassificationCriteria field if non-nil, zero value otherwise.

### GetMachineClassificationCriteriaOk

`func (o *ConnectorDetail) GetMachineClassificationCriteriaOk() (*map[string]interface{}, bool)`

GetMachineClassificationCriteriaOk returns a tuple with the MachineClassificationCriteria field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMachineClassificationCriteria

`func (o *ConnectorDetail) SetMachineClassificationCriteria(v map[string]interface{})`

SetMachineClassificationCriteria sets MachineClassificationCriteria field to given value.

### HasMachineClassificationCriteria

`func (o *ConnectorDetail) HasMachineClassificationCriteria() bool`

HasMachineClassificationCriteria returns a boolean if a field has been set.

### SetMachineClassificationCriteriaNil

`func (o *ConnectorDetail) SetMachineClassificationCriteriaNil(b bool)`

 SetMachineClassificationCriteriaNil sets the value for MachineClassificationCriteria to be an explicit nil

### UnsetMachineClassificationCriteria
`func (o *ConnectorDetail) UnsetMachineClassificationCriteria()`

UnsetMachineClassificationCriteria ensures that no value is present for MachineClassificationCriteria, not even an explicit nil
### GetFeatureDependentSchemaAttributes

`func (o *ConnectorDetail) GetFeatureDependentSchemaAttributes() string`

GetFeatureDependentSchemaAttributes returns the FeatureDependentSchemaAttributes field if non-nil, zero value otherwise.

### GetFeatureDependentSchemaAttributesOk

`func (o *ConnectorDetail) GetFeatureDependentSchemaAttributesOk() (*string, bool)`

GetFeatureDependentSchemaAttributesOk returns a tuple with the FeatureDependentSchemaAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFeatureDependentSchemaAttributes

`func (o *ConnectorDetail) SetFeatureDependentSchemaAttributes(v string)`

SetFeatureDependentSchemaAttributes sets FeatureDependentSchemaAttributes field to given value.

### HasFeatureDependentSchemaAttributes

`func (o *ConnectorDetail) HasFeatureDependentSchemaAttributes() bool`

HasFeatureDependentSchemaAttributes returns a boolean if a field has been set.

### SetFeatureDependentSchemaAttributesNil

`func (o *ConnectorDetail) SetFeatureDependentSchemaAttributesNil(b bool)`

 SetFeatureDependentSchemaAttributesNil sets the value for FeatureDependentSchemaAttributes to be an explicit nil

### UnsetFeatureDependentSchemaAttributes
`func (o *ConnectorDetail) UnsetFeatureDependentSchemaAttributes()`

UnsetFeatureDependentSchemaAttributes ensures that no value is present for FeatureDependentSchemaAttributes, not even an explicit nil
### GetAccountCorrelationConfig

`func (o *ConnectorDetail) GetAccountCorrelationConfig() string`

GetAccountCorrelationConfig returns the AccountCorrelationConfig field if non-nil, zero value otherwise.

### GetAccountCorrelationConfigOk

`func (o *ConnectorDetail) GetAccountCorrelationConfigOk() (*string, bool)`

GetAccountCorrelationConfigOk returns a tuple with the AccountCorrelationConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountCorrelationConfig

`func (o *ConnectorDetail) SetAccountCorrelationConfig(v string)`

SetAccountCorrelationConfig sets AccountCorrelationConfig field to given value.

### HasAccountCorrelationConfig

`func (o *ConnectorDetail) HasAccountCorrelationConfig() bool`

HasAccountCorrelationConfig returns a boolean if a field has been set.

### SetAccountCorrelationConfigNil

`func (o *ConnectorDetail) SetAccountCorrelationConfigNil(b bool)`

 SetAccountCorrelationConfigNil sets the value for AccountCorrelationConfig to be an explicit nil

### UnsetAccountCorrelationConfig
`func (o *ConnectorDetail) UnsetAccountCorrelationConfig()`

UnsetAccountCorrelationConfig ensures that no value is present for AccountCorrelationConfig, not even an explicit nil
### GetExpressSetupConfig

`func (o *ConnectorDetail) GetExpressSetupConfig() map[string]interface{}`

GetExpressSetupConfig returns the ExpressSetupConfig field if non-nil, zero value otherwise.

### GetExpressSetupConfigOk

`func (o *ConnectorDetail) GetExpressSetupConfigOk() (*map[string]interface{}, bool)`

GetExpressSetupConfigOk returns a tuple with the ExpressSetupConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExpressSetupConfig

`func (o *ConnectorDetail) SetExpressSetupConfig(v map[string]interface{})`

SetExpressSetupConfig sets ExpressSetupConfig field to given value.

### HasExpressSetupConfig

`func (o *ConnectorDetail) HasExpressSetupConfig() bool`

HasExpressSetupConfig returns a boolean if a field has been set.

### SetExpressSetupConfigNil

`func (o *ConnectorDetail) SetExpressSetupConfigNil(b bool)`

 SetExpressSetupConfigNil sets the value for ExpressSetupConfig to be an explicit nil

### UnsetExpressSetupConfig
`func (o *ConnectorDetail) UnsetExpressSetupConfig()`

UnsetExpressSetupConfig ensures that no value is present for ExpressSetupConfig, not even an explicit nil
### GetDatasets

`func (o *ConnectorDetail) GetDatasets() []ConnectorDetailDatasetsInner`

GetDatasets returns the Datasets field if non-nil, zero value otherwise.

### GetDatasetsOk

`func (o *ConnectorDetail) GetDatasetsOk() (*[]ConnectorDetailDatasetsInner, bool)`

GetDatasetsOk returns a tuple with the Datasets field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDatasets

`func (o *ConnectorDetail) SetDatasets(v []ConnectorDetailDatasetsInner)`

SetDatasets sets Datasets field to given value.

### HasDatasets

`func (o *ConnectorDetail) HasDatasets() bool`

HasDatasets returns a boolean if a field has been set.

### SetDatasetsNil

`func (o *ConnectorDetail) SetDatasetsNil(b bool)`

 SetDatasetsNil sets the value for Datasets to be an explicit nil

### UnsetDatasets
`func (o *ConnectorDetail) UnsetDatasets()`

UnsetDatasets ensures that no value is present for Datasets, not even an explicit nil
### GetResources

`func (o *ConnectorDetail) GetResources() []map[string]interface{}`

GetResources returns the Resources field if non-nil, zero value otherwise.

### GetResourcesOk

`func (o *ConnectorDetail) GetResourcesOk() (*[]map[string]interface{}, bool)`

GetResourcesOk returns a tuple with the Resources field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetResources

`func (o *ConnectorDetail) SetResources(v []map[string]interface{})`

SetResources sets Resources field to given value.

### HasResources

`func (o *ConnectorDetail) HasResources() bool`

HasResources returns a boolean if a field has been set.

### SetResourcesNil

`func (o *ConnectorDetail) SetResourcesNil(b bool)`

 SetResourcesNil sets the value for Resources to be an explicit nil

### UnsetResources
`func (o *ConnectorDetail) UnsetResources()`

UnsetResources ensures that no value is present for Resources, not even an explicit nil

