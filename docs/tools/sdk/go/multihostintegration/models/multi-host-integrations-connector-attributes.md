# MultiHostIntegrationsConnectorAttributes

# MultiHostIntegrationsConnectorAttributes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MaxAllowedSources** | Pointer to **string** | Maximum sources allowed count of a Multi-Host Integration, as a string from the connector template. | [optional] 
**LastSourceUploadCount** | Pointer to **int32** | Last upload sources count of a Multi-Host Integration | [optional] 
**ConnectorFileUploadHistory** | Pointer to [**MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory**](multi-host-integrations-connector-attributes-connector-file-upload-history) |  | [optional] 
**MultihostStatus** | Pointer to **string** | Multi-Host integration status. | [optional] 
**ShowAccountSchema** | Pointer to **string** | Show account schema. The connector template sets this as the string \"true\" or \"false\". | [optional] [default to "true"]
**ShowEntitlementSchema** | Pointer to **string** | Show entitlement schema. The connector template sets this as the string \"true\" or \"false\". | [optional] [default to "true"]
**MultiHostAttributes** | Pointer to [**MultiHostIntegrationsConnectorAttributesMultiHostAttributes**](multi-host-integrations-connector-attributes-multi-host-attributes) |  | [optional] 
**MultiValuedAttributes** | Pointer to **[]string** | Names of the connector attributes that are multi-valued. | [optional] 
**SourceListAttributes** | Pointer to **[]string** | Names of the connector attributes that each source in the Multi-Host Integration can set. | [optional] 
**DeleteThresholdPercentage** | Pointer to **NullableInt32** | Percentage threshold from the connector template that specifies when to skip the delete phase. | [optional] 
**BeforeProvisioningRule** | Pointer to **NullableString** | Name of the before provisioning rule from the connector template. Null when there is none. | [optional] 

## Methods

### NewMultiHostIntegrationsConnectorAttributes

`func NewMultiHostIntegrationsConnectorAttributes() *MultiHostIntegrationsConnectorAttributes`

NewMultiHostIntegrationsConnectorAttributes instantiates a new MultiHostIntegrationsConnectorAttributes object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMultiHostIntegrationsConnectorAttributesWithDefaults

`func NewMultiHostIntegrationsConnectorAttributesWithDefaults() *MultiHostIntegrationsConnectorAttributes`

NewMultiHostIntegrationsConnectorAttributesWithDefaults instantiates a new MultiHostIntegrationsConnectorAttributes object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetMaxAllowedSources

`func (o *MultiHostIntegrationsConnectorAttributes) GetMaxAllowedSources() string`

GetMaxAllowedSources returns the MaxAllowedSources field if non-nil, zero value otherwise.

### GetMaxAllowedSourcesOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetMaxAllowedSourcesOk() (*string, bool)`

GetMaxAllowedSourcesOk returns a tuple with the MaxAllowedSources field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMaxAllowedSources

`func (o *MultiHostIntegrationsConnectorAttributes) SetMaxAllowedSources(v string)`

SetMaxAllowedSources sets MaxAllowedSources field to given value.

### HasMaxAllowedSources

`func (o *MultiHostIntegrationsConnectorAttributes) HasMaxAllowedSources() bool`

HasMaxAllowedSources returns a boolean if a field has been set.

### GetLastSourceUploadCount

`func (o *MultiHostIntegrationsConnectorAttributes) GetLastSourceUploadCount() int32`

GetLastSourceUploadCount returns the LastSourceUploadCount field if non-nil, zero value otherwise.

### GetLastSourceUploadCountOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetLastSourceUploadCountOk() (*int32, bool)`

GetLastSourceUploadCountOk returns a tuple with the LastSourceUploadCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastSourceUploadCount

`func (o *MultiHostIntegrationsConnectorAttributes) SetLastSourceUploadCount(v int32)`

SetLastSourceUploadCount sets LastSourceUploadCount field to given value.

### HasLastSourceUploadCount

`func (o *MultiHostIntegrationsConnectorAttributes) HasLastSourceUploadCount() bool`

HasLastSourceUploadCount returns a boolean if a field has been set.

### GetConnectorFileUploadHistory

`func (o *MultiHostIntegrationsConnectorAttributes) GetConnectorFileUploadHistory() MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory`

GetConnectorFileUploadHistory returns the ConnectorFileUploadHistory field if non-nil, zero value otherwise.

### GetConnectorFileUploadHistoryOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetConnectorFileUploadHistoryOk() (*MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory, bool)`

GetConnectorFileUploadHistoryOk returns a tuple with the ConnectorFileUploadHistory field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorFileUploadHistory

`func (o *MultiHostIntegrationsConnectorAttributes) SetConnectorFileUploadHistory(v MultiHostIntegrationsConnectorAttributesConnectorFileUploadHistory)`

SetConnectorFileUploadHistory sets ConnectorFileUploadHistory field to given value.

### HasConnectorFileUploadHistory

`func (o *MultiHostIntegrationsConnectorAttributes) HasConnectorFileUploadHistory() bool`

HasConnectorFileUploadHistory returns a boolean if a field has been set.

### GetMultihostStatus

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultihostStatus() string`

GetMultihostStatus returns the MultihostStatus field if non-nil, zero value otherwise.

### GetMultihostStatusOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultihostStatusOk() (*string, bool)`

GetMultihostStatusOk returns a tuple with the MultihostStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMultihostStatus

`func (o *MultiHostIntegrationsConnectorAttributes) SetMultihostStatus(v string)`

SetMultihostStatus sets MultihostStatus field to given value.

### HasMultihostStatus

`func (o *MultiHostIntegrationsConnectorAttributes) HasMultihostStatus() bool`

HasMultihostStatus returns a boolean if a field has been set.

### GetShowAccountSchema

`func (o *MultiHostIntegrationsConnectorAttributes) GetShowAccountSchema() string`

GetShowAccountSchema returns the ShowAccountSchema field if non-nil, zero value otherwise.

### GetShowAccountSchemaOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetShowAccountSchemaOk() (*string, bool)`

GetShowAccountSchemaOk returns a tuple with the ShowAccountSchema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetShowAccountSchema

`func (o *MultiHostIntegrationsConnectorAttributes) SetShowAccountSchema(v string)`

SetShowAccountSchema sets ShowAccountSchema field to given value.

### HasShowAccountSchema

`func (o *MultiHostIntegrationsConnectorAttributes) HasShowAccountSchema() bool`

HasShowAccountSchema returns a boolean if a field has been set.

### GetShowEntitlementSchema

`func (o *MultiHostIntegrationsConnectorAttributes) GetShowEntitlementSchema() string`

GetShowEntitlementSchema returns the ShowEntitlementSchema field if non-nil, zero value otherwise.

### GetShowEntitlementSchemaOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetShowEntitlementSchemaOk() (*string, bool)`

GetShowEntitlementSchemaOk returns a tuple with the ShowEntitlementSchema field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetShowEntitlementSchema

`func (o *MultiHostIntegrationsConnectorAttributes) SetShowEntitlementSchema(v string)`

SetShowEntitlementSchema sets ShowEntitlementSchema field to given value.

### HasShowEntitlementSchema

`func (o *MultiHostIntegrationsConnectorAttributes) HasShowEntitlementSchema() bool`

HasShowEntitlementSchema returns a boolean if a field has been set.

### GetMultiHostAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultiHostAttributes() MultiHostIntegrationsConnectorAttributesMultiHostAttributes`

GetMultiHostAttributes returns the MultiHostAttributes field if non-nil, zero value otherwise.

### GetMultiHostAttributesOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultiHostAttributesOk() (*MultiHostIntegrationsConnectorAttributesMultiHostAttributes, bool)`

GetMultiHostAttributesOk returns a tuple with the MultiHostAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMultiHostAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) SetMultiHostAttributes(v MultiHostIntegrationsConnectorAttributesMultiHostAttributes)`

SetMultiHostAttributes sets MultiHostAttributes field to given value.

### HasMultiHostAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) HasMultiHostAttributes() bool`

HasMultiHostAttributes returns a boolean if a field has been set.

### GetMultiValuedAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultiValuedAttributes() []string`

GetMultiValuedAttributes returns the MultiValuedAttributes field if non-nil, zero value otherwise.

### GetMultiValuedAttributesOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetMultiValuedAttributesOk() (*[]string, bool)`

GetMultiValuedAttributesOk returns a tuple with the MultiValuedAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMultiValuedAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) SetMultiValuedAttributes(v []string)`

SetMultiValuedAttributes sets MultiValuedAttributes field to given value.

### HasMultiValuedAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) HasMultiValuedAttributes() bool`

HasMultiValuedAttributes returns a boolean if a field has been set.

### SetMultiValuedAttributesNil

`func (o *MultiHostIntegrationsConnectorAttributes) SetMultiValuedAttributesNil(b bool)`

 SetMultiValuedAttributesNil sets the value for MultiValuedAttributes to be an explicit nil

### UnsetMultiValuedAttributes
`func (o *MultiHostIntegrationsConnectorAttributes) UnsetMultiValuedAttributes()`

UnsetMultiValuedAttributes ensures that no value is present for MultiValuedAttributes, not even an explicit nil
### GetSourceListAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) GetSourceListAttributes() []string`

GetSourceListAttributes returns the SourceListAttributes field if non-nil, zero value otherwise.

### GetSourceListAttributesOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetSourceListAttributesOk() (*[]string, bool)`

GetSourceListAttributesOk returns a tuple with the SourceListAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceListAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) SetSourceListAttributes(v []string)`

SetSourceListAttributes sets SourceListAttributes field to given value.

### HasSourceListAttributes

`func (o *MultiHostIntegrationsConnectorAttributes) HasSourceListAttributes() bool`

HasSourceListAttributes returns a boolean if a field has been set.

### SetSourceListAttributesNil

`func (o *MultiHostIntegrationsConnectorAttributes) SetSourceListAttributesNil(b bool)`

 SetSourceListAttributesNil sets the value for SourceListAttributes to be an explicit nil

### UnsetSourceListAttributes
`func (o *MultiHostIntegrationsConnectorAttributes) UnsetSourceListAttributes()`

UnsetSourceListAttributes ensures that no value is present for SourceListAttributes, not even an explicit nil
### GetDeleteThresholdPercentage

`func (o *MultiHostIntegrationsConnectorAttributes) GetDeleteThresholdPercentage() int32`

GetDeleteThresholdPercentage returns the DeleteThresholdPercentage field if non-nil, zero value otherwise.

### GetDeleteThresholdPercentageOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetDeleteThresholdPercentageOk() (*int32, bool)`

GetDeleteThresholdPercentageOk returns a tuple with the DeleteThresholdPercentage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeleteThresholdPercentage

`func (o *MultiHostIntegrationsConnectorAttributes) SetDeleteThresholdPercentage(v int32)`

SetDeleteThresholdPercentage sets DeleteThresholdPercentage field to given value.

### HasDeleteThresholdPercentage

`func (o *MultiHostIntegrationsConnectorAttributes) HasDeleteThresholdPercentage() bool`

HasDeleteThresholdPercentage returns a boolean if a field has been set.

### SetDeleteThresholdPercentageNil

`func (o *MultiHostIntegrationsConnectorAttributes) SetDeleteThresholdPercentageNil(b bool)`

 SetDeleteThresholdPercentageNil sets the value for DeleteThresholdPercentage to be an explicit nil

### UnsetDeleteThresholdPercentage
`func (o *MultiHostIntegrationsConnectorAttributes) UnsetDeleteThresholdPercentage()`

UnsetDeleteThresholdPercentage ensures that no value is present for DeleteThresholdPercentage, not even an explicit nil
### GetBeforeProvisioningRule

`func (o *MultiHostIntegrationsConnectorAttributes) GetBeforeProvisioningRule() string`

GetBeforeProvisioningRule returns the BeforeProvisioningRule field if non-nil, zero value otherwise.

### GetBeforeProvisioningRuleOk

`func (o *MultiHostIntegrationsConnectorAttributes) GetBeforeProvisioningRuleOk() (*string, bool)`

GetBeforeProvisioningRuleOk returns a tuple with the BeforeProvisioningRule field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBeforeProvisioningRule

`func (o *MultiHostIntegrationsConnectorAttributes) SetBeforeProvisioningRule(v string)`

SetBeforeProvisioningRule sets BeforeProvisioningRule field to given value.

### HasBeforeProvisioningRule

`func (o *MultiHostIntegrationsConnectorAttributes) HasBeforeProvisioningRule() bool`

HasBeforeProvisioningRule returns a boolean if a field has been set.

### SetBeforeProvisioningRuleNil

`func (o *MultiHostIntegrationsConnectorAttributes) SetBeforeProvisioningRuleNil(b bool)`

 SetBeforeProvisioningRuleNil sets the value for BeforeProvisioningRule to be an explicit nil

### UnsetBeforeProvisioningRule
`func (o *MultiHostIntegrationsConnectorAttributes) UnsetBeforeProvisioningRule()`

UnsetBeforeProvisioningRule ensures that no value is present for BeforeProvisioningRule, not even an explicit nil

