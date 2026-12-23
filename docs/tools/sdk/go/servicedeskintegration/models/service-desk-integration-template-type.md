# ServiceDeskIntegrationTemplateType

# ServiceDeskIntegrationTemplateType

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | This is the name of the type. | [optional] 
**Type** | **string** | This is the type value for the type. | 
**ScriptName** | **string** | This is the scriptName attribute value for the type. | 
**Licenses** | Pointer to **[]map[string]string** | Licenses that the tenant needs to use this type. Each item maps a license category to a license name. An empty list means that no license is needed. | [optional] 
**ConnectorMetadata** | Pointer to **map[string]string** | Metadata of the connector that implements this type. | [optional] 

## Methods

### NewServiceDeskIntegrationTemplateType

`func NewServiceDeskIntegrationTemplateType(type_ string, scriptName string, ) *ServiceDeskIntegrationTemplateType`

NewServiceDeskIntegrationTemplateType instantiates a new ServiceDeskIntegrationTemplateType object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewServiceDeskIntegrationTemplateTypeWithDefaults

`func NewServiceDeskIntegrationTemplateTypeWithDefaults() *ServiceDeskIntegrationTemplateType`

NewServiceDeskIntegrationTemplateTypeWithDefaults instantiates a new ServiceDeskIntegrationTemplateType object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *ServiceDeskIntegrationTemplateType) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ServiceDeskIntegrationTemplateType) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ServiceDeskIntegrationTemplateType) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *ServiceDeskIntegrationTemplateType) HasName() bool`

HasName returns a boolean if a field has been set.

### GetType

`func (o *ServiceDeskIntegrationTemplateType) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ServiceDeskIntegrationTemplateType) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ServiceDeskIntegrationTemplateType) SetType(v string)`

SetType sets Type field to given value.


### GetScriptName

`func (o *ServiceDeskIntegrationTemplateType) GetScriptName() string`

GetScriptName returns the ScriptName field if non-nil, zero value otherwise.

### GetScriptNameOk

`func (o *ServiceDeskIntegrationTemplateType) GetScriptNameOk() (*string, bool)`

GetScriptNameOk returns a tuple with the ScriptName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScriptName

`func (o *ServiceDeskIntegrationTemplateType) SetScriptName(v string)`

SetScriptName sets ScriptName field to given value.


### GetLicenses

`func (o *ServiceDeskIntegrationTemplateType) GetLicenses() []map[string]string`

GetLicenses returns the Licenses field if non-nil, zero value otherwise.

### GetLicensesOk

`func (o *ServiceDeskIntegrationTemplateType) GetLicensesOk() (*[]map[string]string, bool)`

GetLicensesOk returns a tuple with the Licenses field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLicenses

`func (o *ServiceDeskIntegrationTemplateType) SetLicenses(v []map[string]string)`

SetLicenses sets Licenses field to given value.

### HasLicenses

`func (o *ServiceDeskIntegrationTemplateType) HasLicenses() bool`

HasLicenses returns a boolean if a field has been set.

### GetConnectorMetadata

`func (o *ServiceDeskIntegrationTemplateType) GetConnectorMetadata() map[string]string`

GetConnectorMetadata returns the ConnectorMetadata field if non-nil, zero value otherwise.

### GetConnectorMetadataOk

`func (o *ServiceDeskIntegrationTemplateType) GetConnectorMetadataOk() (*map[string]string, bool)`

GetConnectorMetadataOk returns a tuple with the ConnectorMetadata field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorMetadata

`func (o *ServiceDeskIntegrationTemplateType) SetConnectorMetadata(v map[string]string)`

SetConnectorMetadata sets ConnectorMetadata field to given value.

### HasConnectorMetadata

`func (o *ServiceDeskIntegrationTemplateType) HasConnectorMetadata() bool`

HasConnectorMetadata returns a boolean if a field has been set.


