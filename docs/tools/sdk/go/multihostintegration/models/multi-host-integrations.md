# MultiHostIntegrations

# MultiHostIntegrations

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Multi-Host Integration ID. | [readonly] 
**Name** | **string** | Multi-Host Integration's human-readable name. | 
**Description** | **string** | Multi-Host Integration's human-readable description. | 
**Owner** | [**MultiHostIntegrationsOwner**](multi-host-integrations-owner) |  | 
**Cluster** | Pointer to [**NullableMultiHostIntegrationsCluster**](multi-host-integrations-cluster) |  | [optional] 
**AccountCorrelationConfig** | Pointer to [**NullableMultiHostIntegrationsAccountCorrelationConfig**](multi-host-integrations-account-correlation-config) |  | [optional] 
**AccountCorrelationRule** | Pointer to [**NullableMultiHostIntegrationsAccountCorrelationRule**](multi-host-integrations-account-correlation-rule) |  | [optional] 
**ManagerCorrelationMapping** | Pointer to [**NullableManagerCorrelationMapping**](manager-correlation-mapping) | Filter object used during manager correlation to match incoming manager values to an existing manager's account/identity. Null when no manager correlation is configured. | [optional] 
**ManagerCorrelationRule** | Pointer to [**NullableMultiHostIntegrationsManagerCorrelationRule**](multi-host-integrations-manager-correlation-rule) |  | [optional] 
**BeforeProvisioningRule** | Pointer to [**NullableMultiHostIntegrationsBeforeProvisioningRule**](multi-host-integrations-before-provisioning-rule) |  | [optional] 
**Schemas** | Pointer to [**[]MultiHostIntegrationsSchemasInner**](multi-host-integrations-schemas-inner) | List of references to schema objects. | [optional] 
**PasswordPolicies** | Pointer to [**[]MultiHostIntegrationsPasswordPoliciesInner**](multi-host-integrations-password-policies-inner) | List of references to the associated PasswordPolicy objects. | [optional] 
**Features** | Pointer to **[]string** | Optional features that can be supported by a source. Modifying the features array may cause source configuration errors that are unsupportable. It is recommended to not modify this array for SailPoint supported connectors. * AUTHENTICATE: The source supports pass-through authentication. * COMPOSITE: The source supports composite source creation. * DIRECT_PERMISSIONS: The source supports returning DirectPermissions. * DISCOVER_SCHEMA: The source supports discovering schemas for users and groups. * ENABLE The source supports reading if an account is enabled or disabled. * MANAGER_LOOKUP: The source supports looking up managers as they are encountered in a feed. This is the opposite of NO_RANDOM_ACCESS. * NO_RANDOM_ACCESS: The source does not support random access and the getObject() methods should not be called and expected to perform. * PROXY: The source can serve as a proxy for another source. When an source has a proxy, all connector calls made with that source are redirected through the connector for the proxy source. * SEARCH * TEMPLATE * UNLOCK: The source supports reading if an account is locked or unlocked. * UNSTRUCTURED_TARGETS: The source supports returning unstructured Targets. * SHAREPOINT_TARGET: The source supports returning unstructured Target data for SharePoint. It will be typically used by AD, LDAP sources. * PROVISIONING: The source can both read and write accounts. Having this feature implies that the provision() method is implemented. It also means that direct and target permissions can also be provisioned if they can be returned by aggregation. * GROUP_PROVISIONING: The source can both read and write groups. Having this feature implies that the provision() method is implemented. * SYNC_PROVISIONING: The source can provision accounts synchronously. * PASSWORD: The source can provision password changes. Since sources can never read passwords, this is should only be used in conjunction with the PROVISIONING feature. * CURRENT_PASSWORD: Some source types support verification of the current password * ACCOUNT_ONLY_REQUEST: The source supports requesting accounts without entitlements. * ADDITIONAL_ACCOUNT_REQUEST: The source supports requesting additional accounts. * NO_AGGREGATION: A source that does not support aggregation. * GROUPS_HAVE_MEMBERS: The source models group memberships with a member attribute on the group object rather than a groups attribute on the account object. This effects the implementation of delta account aggregation. * NO_PERMISSIONS_PROVISIONING: Indicates that the connector cannot provision direct or target permissions for accounts. When DIRECT_PERMISSIONS and PROVISIONING features are present, it is assumed that the connector can also provision direct permissions. This feature disables that assumption and causes permission request to be converted to work items for accounts. * NO_GROUP_PERMISSIONS_PROVISIONING: Indicates that the connector cannot provision direct or target permissions for groups. When DIRECT_PERMISSIONS and PROVISIONING features are present, it is assumed that the connector can also provision direct permissions. This feature disables that assumption and causes permission request to be converted to work items for groups. * NO_UNSTRUCTURED_TARGETS_PROVISIONING: This string will be replaced by NO_GROUP_PERMISSIONS_PROVISIONING and NO_PERMISSIONS_PROVISIONING. * NO_DIRECT_PERMISSIONS_PROVISIONING: This string will be replaced by NO_GROUP_PERMISSIONS_PROVISIONING and NO_PERMISSIONS_PROVISIONING. * USES_UUID: Connectivity 2.0 flag used to indicate that the connector supports a compound naming structure. * PREFER_UUID: Used in SailPoint Identity Security Provisioning AND Aggregation to decide if it should prefer account.uuid to account.nativeIdentity when data is read in through aggregation OR pushed out through provisioning. * ARM_SECURITY_EXTRACT: Indicates the application supports Security extracts for ARM * ARM_UTILIZATION_EXTRACT: Indicates the application supports Utilization extracts for ARM * ARM_CHANGELOG_EXTRACT: Indicates the application supports Change-log extracts for ARM | [optional] 
**Type** | Pointer to **string** | Specifies the type of system being managed e.g. Workday, Multi-Host - Microsoft SQL Server, etc.. If you are creating a delimited file source, you must set the `provisionasCsv` query parameter to `true`. | [optional] 
**Connector** | **string** | Connector script name. | 
**ConnectorClass** | Pointer to **string** | Fully qualified name of the Java class that implements the connector interface. | [optional] 
**ConnectorAttributes** | Pointer to **MultiHostIntegrationsConnectorAttributes** |  | [optional] 
**DeleteThreshold** | Pointer to **int32** | Number from 0 to 100 that specifies when to skip the delete phase. | [optional] 
**Authoritative** | Pointer to **bool** | When this is true, it indicates that the source is referenced by an identity profile. | [optional] [default to false]
**ManagementWorkgroup** | Pointer to [**NullableMultiHostIntegrationsManagementWorkgroup**](multi-host-integrations-management-workgroup) |  | [optional] 
**Healthy** | Pointer to **NullableBool** | When this is true, it indicates that the source is healthy. | [optional] [default to false]
**Status** | Pointer to **string** | Status of the Multi-Host Integration. The service sets the Multi-Host status (for example `READY`, `PROCESSING` or `DELETE_IN_PROGRESS`); the `SOURCE_STATE_*` values are source health status identifiers. | [optional] 
**Since** | Pointer to **SailPointTime** | Timestamp that shows when a source health check was last performed. | [optional] 
**ConnectorId** | Pointer to **string** | Connector ID | [optional] 
**ConnectorName** | Pointer to **string** | Name of the connector that was chosen during source creation. | [optional] 
**ConnectionType** | Pointer to **string** | Type of connection (direct or file). | [optional] 
**ConnectorImplementationId** | Pointer to **string** | Connector implementation ID. | [optional] 
**Created** | Pointer to **SailPointTime** | Date-time when the source was created | [optional] 
**Modified** | Pointer to **SailPointTime** | Date-time when the source was last modified. | [optional] 
**CredentialProviderEnabled** | Pointer to **bool** | If this is true, it enables a credential provider for the source. If credentialProvider is turned on,  then the source can use credential provider(s) to fetch credentials. | [optional] [default to false]
**Category** | Pointer to **NullableString** | Source category (e.g. null, CredentialProvider). | [optional] 
**AccountsFile** | Pointer to [**NullableMultiHostIntegrationsAccountsFile**](multi-host-integrations-accounts-file) |  | [optional] 
**EntitlementFiles** | Pointer to [**map[string]AggregationFile**](aggregation-file) | The last entitlements files that were uploaded for a delimited file aggregation, by entitlement type (schema object type). This is null when no entitlements file was uploaded. | [optional] [readonly] 
**Meta** | Pointer to [**NullableMultiHostIntegrationsMeta**](multi-host-integrations-meta) |  | [optional] 

## Methods

### NewMultiHostIntegrations

`func NewMultiHostIntegrations(id string, name string, description string, owner MultiHostIntegrationsOwner, connector string, ) *MultiHostIntegrations`

NewMultiHostIntegrations instantiates a new MultiHostIntegrations object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMultiHostIntegrationsWithDefaults

`func NewMultiHostIntegrationsWithDefaults() *MultiHostIntegrations`

NewMultiHostIntegrationsWithDefaults instantiates a new MultiHostIntegrations object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *MultiHostIntegrations) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *MultiHostIntegrations) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *MultiHostIntegrations) SetId(v string)`

SetId sets Id field to given value.


### GetName

`func (o *MultiHostIntegrations) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *MultiHostIntegrations) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *MultiHostIntegrations) SetName(v string)`

SetName sets Name field to given value.


### GetDescription

`func (o *MultiHostIntegrations) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *MultiHostIntegrations) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *MultiHostIntegrations) SetDescription(v string)`

SetDescription sets Description field to given value.


### GetOwner

`func (o *MultiHostIntegrations) GetOwner() MultiHostIntegrationsOwner`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *MultiHostIntegrations) GetOwnerOk() (*MultiHostIntegrationsOwner, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *MultiHostIntegrations) SetOwner(v MultiHostIntegrationsOwner)`

SetOwner sets Owner field to given value.


### GetCluster

`func (o *MultiHostIntegrations) GetCluster() MultiHostIntegrationsCluster`

GetCluster returns the Cluster field if non-nil, zero value otherwise.

### GetClusterOk

`func (o *MultiHostIntegrations) GetClusterOk() (*MultiHostIntegrationsCluster, bool)`

GetClusterOk returns a tuple with the Cluster field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCluster

`func (o *MultiHostIntegrations) SetCluster(v MultiHostIntegrationsCluster)`

SetCluster sets Cluster field to given value.

### HasCluster

`func (o *MultiHostIntegrations) HasCluster() bool`

HasCluster returns a boolean if a field has been set.

### SetClusterNil

`func (o *MultiHostIntegrations) SetClusterNil(b bool)`

 SetClusterNil sets the value for Cluster to be an explicit nil

### UnsetCluster
`func (o *MultiHostIntegrations) UnsetCluster()`

UnsetCluster ensures that no value is present for Cluster, not even an explicit nil
### GetAccountCorrelationConfig

`func (o *MultiHostIntegrations) GetAccountCorrelationConfig() MultiHostIntegrationsAccountCorrelationConfig`

GetAccountCorrelationConfig returns the AccountCorrelationConfig field if non-nil, zero value otherwise.

### GetAccountCorrelationConfigOk

`func (o *MultiHostIntegrations) GetAccountCorrelationConfigOk() (*MultiHostIntegrationsAccountCorrelationConfig, bool)`

GetAccountCorrelationConfigOk returns a tuple with the AccountCorrelationConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountCorrelationConfig

`func (o *MultiHostIntegrations) SetAccountCorrelationConfig(v MultiHostIntegrationsAccountCorrelationConfig)`

SetAccountCorrelationConfig sets AccountCorrelationConfig field to given value.

### HasAccountCorrelationConfig

`func (o *MultiHostIntegrations) HasAccountCorrelationConfig() bool`

HasAccountCorrelationConfig returns a boolean if a field has been set.

### SetAccountCorrelationConfigNil

`func (o *MultiHostIntegrations) SetAccountCorrelationConfigNil(b bool)`

 SetAccountCorrelationConfigNil sets the value for AccountCorrelationConfig to be an explicit nil

### UnsetAccountCorrelationConfig
`func (o *MultiHostIntegrations) UnsetAccountCorrelationConfig()`

UnsetAccountCorrelationConfig ensures that no value is present for AccountCorrelationConfig, not even an explicit nil
### GetAccountCorrelationRule

`func (o *MultiHostIntegrations) GetAccountCorrelationRule() MultiHostIntegrationsAccountCorrelationRule`

GetAccountCorrelationRule returns the AccountCorrelationRule field if non-nil, zero value otherwise.

### GetAccountCorrelationRuleOk

`func (o *MultiHostIntegrations) GetAccountCorrelationRuleOk() (*MultiHostIntegrationsAccountCorrelationRule, bool)`

GetAccountCorrelationRuleOk returns a tuple with the AccountCorrelationRule field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountCorrelationRule

`func (o *MultiHostIntegrations) SetAccountCorrelationRule(v MultiHostIntegrationsAccountCorrelationRule)`

SetAccountCorrelationRule sets AccountCorrelationRule field to given value.

### HasAccountCorrelationRule

`func (o *MultiHostIntegrations) HasAccountCorrelationRule() bool`

HasAccountCorrelationRule returns a boolean if a field has been set.

### SetAccountCorrelationRuleNil

`func (o *MultiHostIntegrations) SetAccountCorrelationRuleNil(b bool)`

 SetAccountCorrelationRuleNil sets the value for AccountCorrelationRule to be an explicit nil

### UnsetAccountCorrelationRule
`func (o *MultiHostIntegrations) UnsetAccountCorrelationRule()`

UnsetAccountCorrelationRule ensures that no value is present for AccountCorrelationRule, not even an explicit nil
### GetManagerCorrelationMapping

`func (o *MultiHostIntegrations) GetManagerCorrelationMapping() ManagerCorrelationMapping`

GetManagerCorrelationMapping returns the ManagerCorrelationMapping field if non-nil, zero value otherwise.

### GetManagerCorrelationMappingOk

`func (o *MultiHostIntegrations) GetManagerCorrelationMappingOk() (*ManagerCorrelationMapping, bool)`

GetManagerCorrelationMappingOk returns a tuple with the ManagerCorrelationMapping field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManagerCorrelationMapping

`func (o *MultiHostIntegrations) SetManagerCorrelationMapping(v ManagerCorrelationMapping)`

SetManagerCorrelationMapping sets ManagerCorrelationMapping field to given value.

### HasManagerCorrelationMapping

`func (o *MultiHostIntegrations) HasManagerCorrelationMapping() bool`

HasManagerCorrelationMapping returns a boolean if a field has been set.

### SetManagerCorrelationMappingNil

`func (o *MultiHostIntegrations) SetManagerCorrelationMappingNil(b bool)`

 SetManagerCorrelationMappingNil sets the value for ManagerCorrelationMapping to be an explicit nil

### UnsetManagerCorrelationMapping
`func (o *MultiHostIntegrations) UnsetManagerCorrelationMapping()`

UnsetManagerCorrelationMapping ensures that no value is present for ManagerCorrelationMapping, not even an explicit nil
### GetManagerCorrelationRule

`func (o *MultiHostIntegrations) GetManagerCorrelationRule() MultiHostIntegrationsManagerCorrelationRule`

GetManagerCorrelationRule returns the ManagerCorrelationRule field if non-nil, zero value otherwise.

### GetManagerCorrelationRuleOk

`func (o *MultiHostIntegrations) GetManagerCorrelationRuleOk() (*MultiHostIntegrationsManagerCorrelationRule, bool)`

GetManagerCorrelationRuleOk returns a tuple with the ManagerCorrelationRule field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManagerCorrelationRule

`func (o *MultiHostIntegrations) SetManagerCorrelationRule(v MultiHostIntegrationsManagerCorrelationRule)`

SetManagerCorrelationRule sets ManagerCorrelationRule field to given value.

### HasManagerCorrelationRule

`func (o *MultiHostIntegrations) HasManagerCorrelationRule() bool`

HasManagerCorrelationRule returns a boolean if a field has been set.

### SetManagerCorrelationRuleNil

`func (o *MultiHostIntegrations) SetManagerCorrelationRuleNil(b bool)`

 SetManagerCorrelationRuleNil sets the value for ManagerCorrelationRule to be an explicit nil

### UnsetManagerCorrelationRule
`func (o *MultiHostIntegrations) UnsetManagerCorrelationRule()`

UnsetManagerCorrelationRule ensures that no value is present for ManagerCorrelationRule, not even an explicit nil
### GetBeforeProvisioningRule

`func (o *MultiHostIntegrations) GetBeforeProvisioningRule() MultiHostIntegrationsBeforeProvisioningRule`

GetBeforeProvisioningRule returns the BeforeProvisioningRule field if non-nil, zero value otherwise.

### GetBeforeProvisioningRuleOk

`func (o *MultiHostIntegrations) GetBeforeProvisioningRuleOk() (*MultiHostIntegrationsBeforeProvisioningRule, bool)`

GetBeforeProvisioningRuleOk returns a tuple with the BeforeProvisioningRule field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBeforeProvisioningRule

`func (o *MultiHostIntegrations) SetBeforeProvisioningRule(v MultiHostIntegrationsBeforeProvisioningRule)`

SetBeforeProvisioningRule sets BeforeProvisioningRule field to given value.

### HasBeforeProvisioningRule

`func (o *MultiHostIntegrations) HasBeforeProvisioningRule() bool`

HasBeforeProvisioningRule returns a boolean if a field has been set.

### SetBeforeProvisioningRuleNil

`func (o *MultiHostIntegrations) SetBeforeProvisioningRuleNil(b bool)`

 SetBeforeProvisioningRuleNil sets the value for BeforeProvisioningRule to be an explicit nil

### UnsetBeforeProvisioningRule
`func (o *MultiHostIntegrations) UnsetBeforeProvisioningRule()`

UnsetBeforeProvisioningRule ensures that no value is present for BeforeProvisioningRule, not even an explicit nil
### GetSchemas

`func (o *MultiHostIntegrations) GetSchemas() []MultiHostIntegrationsSchemasInner`

GetSchemas returns the Schemas field if non-nil, zero value otherwise.

### GetSchemasOk

`func (o *MultiHostIntegrations) GetSchemasOk() (*[]MultiHostIntegrationsSchemasInner, bool)`

GetSchemasOk returns a tuple with the Schemas field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSchemas

`func (o *MultiHostIntegrations) SetSchemas(v []MultiHostIntegrationsSchemasInner)`

SetSchemas sets Schemas field to given value.

### HasSchemas

`func (o *MultiHostIntegrations) HasSchemas() bool`

HasSchemas returns a boolean if a field has been set.

### GetPasswordPolicies

`func (o *MultiHostIntegrations) GetPasswordPolicies() []MultiHostIntegrationsPasswordPoliciesInner`

GetPasswordPolicies returns the PasswordPolicies field if non-nil, zero value otherwise.

### GetPasswordPoliciesOk

`func (o *MultiHostIntegrations) GetPasswordPoliciesOk() (*[]MultiHostIntegrationsPasswordPoliciesInner, bool)`

GetPasswordPoliciesOk returns a tuple with the PasswordPolicies field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPasswordPolicies

`func (o *MultiHostIntegrations) SetPasswordPolicies(v []MultiHostIntegrationsPasswordPoliciesInner)`

SetPasswordPolicies sets PasswordPolicies field to given value.

### HasPasswordPolicies

`func (o *MultiHostIntegrations) HasPasswordPolicies() bool`

HasPasswordPolicies returns a boolean if a field has been set.

### SetPasswordPoliciesNil

`func (o *MultiHostIntegrations) SetPasswordPoliciesNil(b bool)`

 SetPasswordPoliciesNil sets the value for PasswordPolicies to be an explicit nil

### UnsetPasswordPolicies
`func (o *MultiHostIntegrations) UnsetPasswordPolicies()`

UnsetPasswordPolicies ensures that no value is present for PasswordPolicies, not even an explicit nil
### GetFeatures

`func (o *MultiHostIntegrations) GetFeatures() []string`

GetFeatures returns the Features field if non-nil, zero value otherwise.

### GetFeaturesOk

`func (o *MultiHostIntegrations) GetFeaturesOk() (*[]string, bool)`

GetFeaturesOk returns a tuple with the Features field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFeatures

`func (o *MultiHostIntegrations) SetFeatures(v []string)`

SetFeatures sets Features field to given value.

### HasFeatures

`func (o *MultiHostIntegrations) HasFeatures() bool`

HasFeatures returns a boolean if a field has been set.

### GetType

`func (o *MultiHostIntegrations) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *MultiHostIntegrations) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *MultiHostIntegrations) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *MultiHostIntegrations) HasType() bool`

HasType returns a boolean if a field has been set.

### GetConnector

`func (o *MultiHostIntegrations) GetConnector() string`

GetConnector returns the Connector field if non-nil, zero value otherwise.

### GetConnectorOk

`func (o *MultiHostIntegrations) GetConnectorOk() (*string, bool)`

GetConnectorOk returns a tuple with the Connector field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnector

`func (o *MultiHostIntegrations) SetConnector(v string)`

SetConnector sets Connector field to given value.


### GetConnectorClass

`func (o *MultiHostIntegrations) GetConnectorClass() string`

GetConnectorClass returns the ConnectorClass field if non-nil, zero value otherwise.

### GetConnectorClassOk

`func (o *MultiHostIntegrations) GetConnectorClassOk() (*string, bool)`

GetConnectorClassOk returns a tuple with the ConnectorClass field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorClass

`func (o *MultiHostIntegrations) SetConnectorClass(v string)`

SetConnectorClass sets ConnectorClass field to given value.

### HasConnectorClass

`func (o *MultiHostIntegrations) HasConnectorClass() bool`

HasConnectorClass returns a boolean if a field has been set.

### GetConnectorAttributes

`func (o *MultiHostIntegrations) GetConnectorAttributes() MultiHostIntegrationsConnectorAttributes`

GetConnectorAttributes returns the ConnectorAttributes field if non-nil, zero value otherwise.

### GetConnectorAttributesOk

`func (o *MultiHostIntegrations) GetConnectorAttributesOk() (*MultiHostIntegrationsConnectorAttributes, bool)`

GetConnectorAttributesOk returns a tuple with the ConnectorAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorAttributes

`func (o *MultiHostIntegrations) SetConnectorAttributes(v MultiHostIntegrationsConnectorAttributes)`

SetConnectorAttributes sets ConnectorAttributes field to given value.

### HasConnectorAttributes

`func (o *MultiHostIntegrations) HasConnectorAttributes() bool`

HasConnectorAttributes returns a boolean if a field has been set.

### GetDeleteThreshold

`func (o *MultiHostIntegrations) GetDeleteThreshold() int32`

GetDeleteThreshold returns the DeleteThreshold field if non-nil, zero value otherwise.

### GetDeleteThresholdOk

`func (o *MultiHostIntegrations) GetDeleteThresholdOk() (*int32, bool)`

GetDeleteThresholdOk returns a tuple with the DeleteThreshold field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeleteThreshold

`func (o *MultiHostIntegrations) SetDeleteThreshold(v int32)`

SetDeleteThreshold sets DeleteThreshold field to given value.

### HasDeleteThreshold

`func (o *MultiHostIntegrations) HasDeleteThreshold() bool`

HasDeleteThreshold returns a boolean if a field has been set.

### GetAuthoritative

`func (o *MultiHostIntegrations) GetAuthoritative() bool`

GetAuthoritative returns the Authoritative field if non-nil, zero value otherwise.

### GetAuthoritativeOk

`func (o *MultiHostIntegrations) GetAuthoritativeOk() (*bool, bool)`

GetAuthoritativeOk returns a tuple with the Authoritative field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthoritative

`func (o *MultiHostIntegrations) SetAuthoritative(v bool)`

SetAuthoritative sets Authoritative field to given value.

### HasAuthoritative

`func (o *MultiHostIntegrations) HasAuthoritative() bool`

HasAuthoritative returns a boolean if a field has been set.

### GetManagementWorkgroup

`func (o *MultiHostIntegrations) GetManagementWorkgroup() MultiHostIntegrationsManagementWorkgroup`

GetManagementWorkgroup returns the ManagementWorkgroup field if non-nil, zero value otherwise.

### GetManagementWorkgroupOk

`func (o *MultiHostIntegrations) GetManagementWorkgroupOk() (*MultiHostIntegrationsManagementWorkgroup, bool)`

GetManagementWorkgroupOk returns a tuple with the ManagementWorkgroup field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManagementWorkgroup

`func (o *MultiHostIntegrations) SetManagementWorkgroup(v MultiHostIntegrationsManagementWorkgroup)`

SetManagementWorkgroup sets ManagementWorkgroup field to given value.

### HasManagementWorkgroup

`func (o *MultiHostIntegrations) HasManagementWorkgroup() bool`

HasManagementWorkgroup returns a boolean if a field has been set.

### SetManagementWorkgroupNil

`func (o *MultiHostIntegrations) SetManagementWorkgroupNil(b bool)`

 SetManagementWorkgroupNil sets the value for ManagementWorkgroup to be an explicit nil

### UnsetManagementWorkgroup
`func (o *MultiHostIntegrations) UnsetManagementWorkgroup()`

UnsetManagementWorkgroup ensures that no value is present for ManagementWorkgroup, not even an explicit nil
### GetHealthy

`func (o *MultiHostIntegrations) GetHealthy() bool`

GetHealthy returns the Healthy field if non-nil, zero value otherwise.

### GetHealthyOk

`func (o *MultiHostIntegrations) GetHealthyOk() (*bool, bool)`

GetHealthyOk returns a tuple with the Healthy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHealthy

`func (o *MultiHostIntegrations) SetHealthy(v bool)`

SetHealthy sets Healthy field to given value.

### HasHealthy

`func (o *MultiHostIntegrations) HasHealthy() bool`

HasHealthy returns a boolean if a field has been set.

### SetHealthyNil

`func (o *MultiHostIntegrations) SetHealthyNil(b bool)`

 SetHealthyNil sets the value for Healthy to be an explicit nil

### UnsetHealthy
`func (o *MultiHostIntegrations) UnsetHealthy()`

UnsetHealthy ensures that no value is present for Healthy, not even an explicit nil
### GetStatus

`func (o *MultiHostIntegrations) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *MultiHostIntegrations) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *MultiHostIntegrations) SetStatus(v string)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *MultiHostIntegrations) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### GetSince

`func (o *MultiHostIntegrations) GetSince() SailPointTime`

GetSince returns the Since field if non-nil, zero value otherwise.

### GetSinceOk

`func (o *MultiHostIntegrations) GetSinceOk() (*SailPointTime, bool)`

GetSinceOk returns a tuple with the Since field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSince

`func (o *MultiHostIntegrations) SetSince(v SailPointTime)`

SetSince sets Since field to given value.

### HasSince

`func (o *MultiHostIntegrations) HasSince() bool`

HasSince returns a boolean if a field has been set.

### GetConnectorId

`func (o *MultiHostIntegrations) GetConnectorId() string`

GetConnectorId returns the ConnectorId field if non-nil, zero value otherwise.

### GetConnectorIdOk

`func (o *MultiHostIntegrations) GetConnectorIdOk() (*string, bool)`

GetConnectorIdOk returns a tuple with the ConnectorId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorId

`func (o *MultiHostIntegrations) SetConnectorId(v string)`

SetConnectorId sets ConnectorId field to given value.

### HasConnectorId

`func (o *MultiHostIntegrations) HasConnectorId() bool`

HasConnectorId returns a boolean if a field has been set.

### GetConnectorName

`func (o *MultiHostIntegrations) GetConnectorName() string`

GetConnectorName returns the ConnectorName field if non-nil, zero value otherwise.

### GetConnectorNameOk

`func (o *MultiHostIntegrations) GetConnectorNameOk() (*string, bool)`

GetConnectorNameOk returns a tuple with the ConnectorName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorName

`func (o *MultiHostIntegrations) SetConnectorName(v string)`

SetConnectorName sets ConnectorName field to given value.

### HasConnectorName

`func (o *MultiHostIntegrations) HasConnectorName() bool`

HasConnectorName returns a boolean if a field has been set.

### GetConnectionType

`func (o *MultiHostIntegrations) GetConnectionType() string`

GetConnectionType returns the ConnectionType field if non-nil, zero value otherwise.

### GetConnectionTypeOk

`func (o *MultiHostIntegrations) GetConnectionTypeOk() (*string, bool)`

GetConnectionTypeOk returns a tuple with the ConnectionType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectionType

`func (o *MultiHostIntegrations) SetConnectionType(v string)`

SetConnectionType sets ConnectionType field to given value.

### HasConnectionType

`func (o *MultiHostIntegrations) HasConnectionType() bool`

HasConnectionType returns a boolean if a field has been set.

### GetConnectorImplementationId

`func (o *MultiHostIntegrations) GetConnectorImplementationId() string`

GetConnectorImplementationId returns the ConnectorImplementationId field if non-nil, zero value otherwise.

### GetConnectorImplementationIdOk

`func (o *MultiHostIntegrations) GetConnectorImplementationIdOk() (*string, bool)`

GetConnectorImplementationIdOk returns a tuple with the ConnectorImplementationId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorImplementationId

`func (o *MultiHostIntegrations) SetConnectorImplementationId(v string)`

SetConnectorImplementationId sets ConnectorImplementationId field to given value.

### HasConnectorImplementationId

`func (o *MultiHostIntegrations) HasConnectorImplementationId() bool`

HasConnectorImplementationId returns a boolean if a field has been set.

### GetCreated

`func (o *MultiHostIntegrations) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *MultiHostIntegrations) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *MultiHostIntegrations) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *MultiHostIntegrations) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### GetModified

`func (o *MultiHostIntegrations) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *MultiHostIntegrations) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *MultiHostIntegrations) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *MultiHostIntegrations) HasModified() bool`

HasModified returns a boolean if a field has been set.

### GetCredentialProviderEnabled

`func (o *MultiHostIntegrations) GetCredentialProviderEnabled() bool`

GetCredentialProviderEnabled returns the CredentialProviderEnabled field if non-nil, zero value otherwise.

### GetCredentialProviderEnabledOk

`func (o *MultiHostIntegrations) GetCredentialProviderEnabledOk() (*bool, bool)`

GetCredentialProviderEnabledOk returns a tuple with the CredentialProviderEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCredentialProviderEnabled

`func (o *MultiHostIntegrations) SetCredentialProviderEnabled(v bool)`

SetCredentialProviderEnabled sets CredentialProviderEnabled field to given value.

### HasCredentialProviderEnabled

`func (o *MultiHostIntegrations) HasCredentialProviderEnabled() bool`

HasCredentialProviderEnabled returns a boolean if a field has been set.

### GetCategory

`func (o *MultiHostIntegrations) GetCategory() string`

GetCategory returns the Category field if non-nil, zero value otherwise.

### GetCategoryOk

`func (o *MultiHostIntegrations) GetCategoryOk() (*string, bool)`

GetCategoryOk returns a tuple with the Category field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCategory

`func (o *MultiHostIntegrations) SetCategory(v string)`

SetCategory sets Category field to given value.

### HasCategory

`func (o *MultiHostIntegrations) HasCategory() bool`

HasCategory returns a boolean if a field has been set.

### SetCategoryNil

`func (o *MultiHostIntegrations) SetCategoryNil(b bool)`

 SetCategoryNil sets the value for Category to be an explicit nil

### UnsetCategory
`func (o *MultiHostIntegrations) UnsetCategory()`

UnsetCategory ensures that no value is present for Category, not even an explicit nil
### GetAccountsFile

`func (o *MultiHostIntegrations) GetAccountsFile() MultiHostIntegrationsAccountsFile`

GetAccountsFile returns the AccountsFile field if non-nil, zero value otherwise.

### GetAccountsFileOk

`func (o *MultiHostIntegrations) GetAccountsFileOk() (*MultiHostIntegrationsAccountsFile, bool)`

GetAccountsFileOk returns a tuple with the AccountsFile field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountsFile

`func (o *MultiHostIntegrations) SetAccountsFile(v MultiHostIntegrationsAccountsFile)`

SetAccountsFile sets AccountsFile field to given value.

### HasAccountsFile

`func (o *MultiHostIntegrations) HasAccountsFile() bool`

HasAccountsFile returns a boolean if a field has been set.

### SetAccountsFileNil

`func (o *MultiHostIntegrations) SetAccountsFileNil(b bool)`

 SetAccountsFileNil sets the value for AccountsFile to be an explicit nil

### UnsetAccountsFile
`func (o *MultiHostIntegrations) UnsetAccountsFile()`

UnsetAccountsFile ensures that no value is present for AccountsFile, not even an explicit nil
### GetEntitlementFiles

`func (o *MultiHostIntegrations) GetEntitlementFiles() map[string]AggregationFile`

GetEntitlementFiles returns the EntitlementFiles field if non-nil, zero value otherwise.

### GetEntitlementFilesOk

`func (o *MultiHostIntegrations) GetEntitlementFilesOk() (*map[string]AggregationFile, bool)`

GetEntitlementFilesOk returns a tuple with the EntitlementFiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEntitlementFiles

`func (o *MultiHostIntegrations) SetEntitlementFiles(v map[string]AggregationFile)`

SetEntitlementFiles sets EntitlementFiles field to given value.

### HasEntitlementFiles

`func (o *MultiHostIntegrations) HasEntitlementFiles() bool`

HasEntitlementFiles returns a boolean if a field has been set.

### SetEntitlementFilesNil

`func (o *MultiHostIntegrations) SetEntitlementFilesNil(b bool)`

 SetEntitlementFilesNil sets the value for EntitlementFiles to be an explicit nil

### UnsetEntitlementFiles
`func (o *MultiHostIntegrations) UnsetEntitlementFiles()`

UnsetEntitlementFiles ensures that no value is present for EntitlementFiles, not even an explicit nil
### GetMeta

`func (o *MultiHostIntegrations) GetMeta() MultiHostIntegrationsMeta`

GetMeta returns the Meta field if non-nil, zero value otherwise.

### GetMetaOk

`func (o *MultiHostIntegrations) GetMetaOk() (*MultiHostIntegrationsMeta, bool)`

GetMetaOk returns a tuple with the Meta field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMeta

`func (o *MultiHostIntegrations) SetMeta(v MultiHostIntegrationsMeta)`

SetMeta sets Meta field to given value.

### HasMeta

`func (o *MultiHostIntegrations) HasMeta() bool`

HasMeta returns a boolean if a field has been set.

### SetMetaNil

`func (o *MultiHostIntegrations) SetMetaNil(b bool)`

 SetMetaNil sets the value for Meta to be an explicit nil

### UnsetMeta
`func (o *MultiHostIntegrations) UnsetMeta()`

UnsetMeta ensures that no value is present for Meta, not even an explicit nil

