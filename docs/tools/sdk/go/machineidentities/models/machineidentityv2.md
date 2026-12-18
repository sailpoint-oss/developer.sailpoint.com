# Machineidentityv2

# Machineidentityv2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **string** | System-generated unique ID of the Object | [optional] [readonly] 
**Name** | **NullableString** | Name of the Object | 
**Created** | Pointer to **SailPointTime** | Creation date of the Object | [optional] [readonly] 
**Modified** | Pointer to **SailPointTime** | Last modification date of the Object | [optional] [readonly] 
**Description** | Pointer to **string** | Description of the machine identity. | [optional] 
**Attributes** | Pointer to **map[string]interface\{\}** | A map of custom machine identity attributes. | [optional] 
**ConnectorAttributes** | Pointer to **map[string]interface\{\}** | A map of attributes sourced from the connector during aggregation. Null when connector attributes are not returned separately from `attributes`, or when the machine identity was created manually. | [optional] 
**ManuallyEdited** | Pointer to **bool** | Indicates if the machine identity has been manually edited. | [optional] [default to false]
**ManuallyCreated** | Pointer to **bool** | Indicates if the machine identity has been manually created. | [optional] [default to false]
**Owners** | Pointer to [**NullableMachineIdentityOwnersV2**](machine-identity-owners-v2) |  | [optional] 
**Subtype** | Pointer to **string** | The subtype value associated to the machine identity. | [optional] 
**SourceId** | Pointer to **string** | The source id associated to the machine identity. | [optional] 
**Uuid** | Pointer to **NullableString** | The UUID associated to the machine identity directly aggregated from a source. Null for machine identities that were created manually. | [optional] 
**NativeIdentity** | Pointer to **string** | The native identity associated to the machine identity directly aggregated from a source. | [optional] 
**DatasetId** | Pointer to **NullableString** | The dataset id associated to the source from which the identity was retrieved. Null for machine identities that were created manually. | [optional] 
**Environment** | Pointer to **NullableString** | The environment the machine identity belongs to. Null when the environment is not known. | [optional] 
**ExistsOnSource** | Pointer to **NullableString** | Indicates whether the machine identity still exists on the source. Manually created machine identities return `FALSE`. | [optional] [readonly] 
**Status** | Pointer to **NullableString** | Operational status read from stored attributes.status; null when absent. | [optional] 
**Resource** | Pointer to [**NullableResourceV2**](resource-v2) |  | [optional] 
**Source** | Pointer to [**MachineIdentityV2Source**](machine-identity-v2-source) |  | [optional] 
**UserEntitlements** | Pointer to [**[]UserEntitlementV2**](user-entitlement-v2) | The user entitlements associated to the machine identity. | [optional] 
**BusinessApplicationRefs** | Pointer to [**[]BusinessApplicationRef**](business-application-ref) | Optional Business Application references associated with this machine identity. Available when Business Applications is enabled for the tenant. On create and patch, at most one reference is allowed and is persisted as a `MANUAL` correlation. When Business Applications is not enabled, this field is null on responses and is rejected (`400`) if supplied on write. | [optional] 
**EffectiveSanctionedStatus** | Pointer to **NullableSanctionedStatus** | Derived sanctioned status from linked Business Applications; `UNKNOWN` when no refs are present. Available when Business Applications is enabled for the tenant; null when it is not enabled. Read-only on create and patch input. | [optional] [readonly] 
**Risk** | Pointer to [**NullableMachineIdentityV2Risk**](machine-identity-v2-risk) |  | [optional] 
**EntroId** | Pointer to **NullableString** | Entro back-reference. Present when Entro enrichment is enabled for the tenant. Null means the identity is not Entro-correlated. Read-only; written only by aggregation. Not returned on older machine-identity versions. | [optional] [readonly] 
**Insights** | Pointer to **[]string** | Entro insights. Null means not Entro-correlated; an empty array means enriched with no insights. Read-only; written only by aggregation. Filter matches a whole element, not a substring. | [optional] [readonly] 
**SessionCount** | Pointer to **NullableInt32** | Entro session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [optional] [readonly] 
**SuspiciousSessionCount** | Pointer to **NullableInt32** | Entro suspicious session count. Null means not Entro-correlated and is not the same as 0. Read-only; written only by aggregation. | [optional] [readonly] 
**PendingLifecycleAction** | Pointer to [**MachineIdentityV2PendingLifecycleAction**](machine-identity-v2-pending-lifecycle-action) |  | [optional] 
**IsPluginInstalled** | Pointer to **NullableBool** | Indicates whether the agent plugin is installed. Null when the value is not known. Read-only; written only by aggregation. | [optional] [readonly] [default to false]
**Kind** | Pointer to **NullableString** | The kind of endpoint agent. Set only for AI agents; null for other subtypes and when the source does not report a known kind. | [optional] [readonly] 
**InstalledAt** | Pointer to **NullableString** | Install time of an `installation` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [optional] [readonly] 
**StartedAt** | Pointer to **NullableString** | Start time of a `process` AI agent, in RFC 3339 format, as reported by the source. Null for other agents and subtypes. | [optional] [readonly] 
**LastSeen** | Pointer to **NullableTime** | Last time the AI agent was seen on the endpoint, in UTC. Set only for AI agents; null when the source does not report it. | [optional] [readonly] 
**PrivilegeLevel** | Pointer to **NullableString** | Privilege level of the machine identity. Null when no privilege level is known. | [optional] [readonly] 

## Methods

### NewMachineidentityv2

`func NewMachineidentityv2(name NullableString, ) *Machineidentityv2`

NewMachineidentityv2 instantiates a new Machineidentityv2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewMachineidentityv2WithDefaults

`func NewMachineidentityv2WithDefaults() *Machineidentityv2`

NewMachineidentityv2WithDefaults instantiates a new Machineidentityv2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *Machineidentityv2) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *Machineidentityv2) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *Machineidentityv2) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *Machineidentityv2) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *Machineidentityv2) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *Machineidentityv2) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *Machineidentityv2) SetName(v string)`

SetName sets Name field to given value.


### SetNameNil

`func (o *Machineidentityv2) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *Machineidentityv2) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetCreated

`func (o *Machineidentityv2) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *Machineidentityv2) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *Machineidentityv2) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *Machineidentityv2) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### GetModified

`func (o *Machineidentityv2) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *Machineidentityv2) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *Machineidentityv2) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *Machineidentityv2) HasModified() bool`

HasModified returns a boolean if a field has been set.

### GetDescription

`func (o *Machineidentityv2) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *Machineidentityv2) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *Machineidentityv2) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *Machineidentityv2) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### GetAttributes

`func (o *Machineidentityv2) GetAttributes() map[string]interface{}`

GetAttributes returns the Attributes field if non-nil, zero value otherwise.

### GetAttributesOk

`func (o *Machineidentityv2) GetAttributesOk() (*map[string]interface{}, bool)`

GetAttributesOk returns a tuple with the Attributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributes

`func (o *Machineidentityv2) SetAttributes(v map[string]interface{})`

SetAttributes sets Attributes field to given value.

### HasAttributes

`func (o *Machineidentityv2) HasAttributes() bool`

HasAttributes returns a boolean if a field has been set.

### GetConnectorAttributes

`func (o *Machineidentityv2) GetConnectorAttributes() map[string]interface{}`

GetConnectorAttributes returns the ConnectorAttributes field if non-nil, zero value otherwise.

### GetConnectorAttributesOk

`func (o *Machineidentityv2) GetConnectorAttributesOk() (*map[string]interface{}, bool)`

GetConnectorAttributesOk returns a tuple with the ConnectorAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorAttributes

`func (o *Machineidentityv2) SetConnectorAttributes(v map[string]interface{})`

SetConnectorAttributes sets ConnectorAttributes field to given value.

### HasConnectorAttributes

`func (o *Machineidentityv2) HasConnectorAttributes() bool`

HasConnectorAttributes returns a boolean if a field has been set.

### SetConnectorAttributesNil

`func (o *Machineidentityv2) SetConnectorAttributesNil(b bool)`

 SetConnectorAttributesNil sets the value for ConnectorAttributes to be an explicit nil

### UnsetConnectorAttributes
`func (o *Machineidentityv2) UnsetConnectorAttributes()`

UnsetConnectorAttributes ensures that no value is present for ConnectorAttributes, not even an explicit nil
### GetManuallyEdited

`func (o *Machineidentityv2) GetManuallyEdited() bool`

GetManuallyEdited returns the ManuallyEdited field if non-nil, zero value otherwise.

### GetManuallyEditedOk

`func (o *Machineidentityv2) GetManuallyEditedOk() (*bool, bool)`

GetManuallyEditedOk returns a tuple with the ManuallyEdited field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManuallyEdited

`func (o *Machineidentityv2) SetManuallyEdited(v bool)`

SetManuallyEdited sets ManuallyEdited field to given value.

### HasManuallyEdited

`func (o *Machineidentityv2) HasManuallyEdited() bool`

HasManuallyEdited returns a boolean if a field has been set.

### GetManuallyCreated

`func (o *Machineidentityv2) GetManuallyCreated() bool`

GetManuallyCreated returns the ManuallyCreated field if non-nil, zero value otherwise.

### GetManuallyCreatedOk

`func (o *Machineidentityv2) GetManuallyCreatedOk() (*bool, bool)`

GetManuallyCreatedOk returns a tuple with the ManuallyCreated field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManuallyCreated

`func (o *Machineidentityv2) SetManuallyCreated(v bool)`

SetManuallyCreated sets ManuallyCreated field to given value.

### HasManuallyCreated

`func (o *Machineidentityv2) HasManuallyCreated() bool`

HasManuallyCreated returns a boolean if a field has been set.

### GetOwners

`func (o *Machineidentityv2) GetOwners() MachineIdentityOwnersV2`

GetOwners returns the Owners field if non-nil, zero value otherwise.

### GetOwnersOk

`func (o *Machineidentityv2) GetOwnersOk() (*MachineIdentityOwnersV2, bool)`

GetOwnersOk returns a tuple with the Owners field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwners

`func (o *Machineidentityv2) SetOwners(v MachineIdentityOwnersV2)`

SetOwners sets Owners field to given value.

### HasOwners

`func (o *Machineidentityv2) HasOwners() bool`

HasOwners returns a boolean if a field has been set.

### SetOwnersNil

`func (o *Machineidentityv2) SetOwnersNil(b bool)`

 SetOwnersNil sets the value for Owners to be an explicit nil

### UnsetOwners
`func (o *Machineidentityv2) UnsetOwners()`

UnsetOwners ensures that no value is present for Owners, not even an explicit nil
### GetSubtype

`func (o *Machineidentityv2) GetSubtype() string`

GetSubtype returns the Subtype field if non-nil, zero value otherwise.

### GetSubtypeOk

`func (o *Machineidentityv2) GetSubtypeOk() (*string, bool)`

GetSubtypeOk returns a tuple with the Subtype field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubtype

`func (o *Machineidentityv2) SetSubtype(v string)`

SetSubtype sets Subtype field to given value.

### HasSubtype

`func (o *Machineidentityv2) HasSubtype() bool`

HasSubtype returns a boolean if a field has been set.

### GetSourceId

`func (o *Machineidentityv2) GetSourceId() string`

GetSourceId returns the SourceId field if non-nil, zero value otherwise.

### GetSourceIdOk

`func (o *Machineidentityv2) GetSourceIdOk() (*string, bool)`

GetSourceIdOk returns a tuple with the SourceId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceId

`func (o *Machineidentityv2) SetSourceId(v string)`

SetSourceId sets SourceId field to given value.

### HasSourceId

`func (o *Machineidentityv2) HasSourceId() bool`

HasSourceId returns a boolean if a field has been set.

### GetUuid

`func (o *Machineidentityv2) GetUuid() string`

GetUuid returns the Uuid field if non-nil, zero value otherwise.

### GetUuidOk

`func (o *Machineidentityv2) GetUuidOk() (*string, bool)`

GetUuidOk returns a tuple with the Uuid field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUuid

`func (o *Machineidentityv2) SetUuid(v string)`

SetUuid sets Uuid field to given value.

### HasUuid

`func (o *Machineidentityv2) HasUuid() bool`

HasUuid returns a boolean if a field has been set.

### SetUuidNil

`func (o *Machineidentityv2) SetUuidNil(b bool)`

 SetUuidNil sets the value for Uuid to be an explicit nil

### UnsetUuid
`func (o *Machineidentityv2) UnsetUuid()`

UnsetUuid ensures that no value is present for Uuid, not even an explicit nil
### GetNativeIdentity

`func (o *Machineidentityv2) GetNativeIdentity() string`

GetNativeIdentity returns the NativeIdentity field if non-nil, zero value otherwise.

### GetNativeIdentityOk

`func (o *Machineidentityv2) GetNativeIdentityOk() (*string, bool)`

GetNativeIdentityOk returns a tuple with the NativeIdentity field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNativeIdentity

`func (o *Machineidentityv2) SetNativeIdentity(v string)`

SetNativeIdentity sets NativeIdentity field to given value.

### HasNativeIdentity

`func (o *Machineidentityv2) HasNativeIdentity() bool`

HasNativeIdentity returns a boolean if a field has been set.

### GetDatasetId

`func (o *Machineidentityv2) GetDatasetId() string`

GetDatasetId returns the DatasetId field if non-nil, zero value otherwise.

### GetDatasetIdOk

`func (o *Machineidentityv2) GetDatasetIdOk() (*string, bool)`

GetDatasetIdOk returns a tuple with the DatasetId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDatasetId

`func (o *Machineidentityv2) SetDatasetId(v string)`

SetDatasetId sets DatasetId field to given value.

### HasDatasetId

`func (o *Machineidentityv2) HasDatasetId() bool`

HasDatasetId returns a boolean if a field has been set.

### SetDatasetIdNil

`func (o *Machineidentityv2) SetDatasetIdNil(b bool)`

 SetDatasetIdNil sets the value for DatasetId to be an explicit nil

### UnsetDatasetId
`func (o *Machineidentityv2) UnsetDatasetId()`

UnsetDatasetId ensures that no value is present for DatasetId, not even an explicit nil
### GetEnvironment

`func (o *Machineidentityv2) GetEnvironment() string`

GetEnvironment returns the Environment field if non-nil, zero value otherwise.

### GetEnvironmentOk

`func (o *Machineidentityv2) GetEnvironmentOk() (*string, bool)`

GetEnvironmentOk returns a tuple with the Environment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnvironment

`func (o *Machineidentityv2) SetEnvironment(v string)`

SetEnvironment sets Environment field to given value.

### HasEnvironment

`func (o *Machineidentityv2) HasEnvironment() bool`

HasEnvironment returns a boolean if a field has been set.

### SetEnvironmentNil

`func (o *Machineidentityv2) SetEnvironmentNil(b bool)`

 SetEnvironmentNil sets the value for Environment to be an explicit nil

### UnsetEnvironment
`func (o *Machineidentityv2) UnsetEnvironment()`

UnsetEnvironment ensures that no value is present for Environment, not even an explicit nil
### GetExistsOnSource

`func (o *Machineidentityv2) GetExistsOnSource() string`

GetExistsOnSource returns the ExistsOnSource field if non-nil, zero value otherwise.

### GetExistsOnSourceOk

`func (o *Machineidentityv2) GetExistsOnSourceOk() (*string, bool)`

GetExistsOnSourceOk returns a tuple with the ExistsOnSource field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExistsOnSource

`func (o *Machineidentityv2) SetExistsOnSource(v string)`

SetExistsOnSource sets ExistsOnSource field to given value.

### HasExistsOnSource

`func (o *Machineidentityv2) HasExistsOnSource() bool`

HasExistsOnSource returns a boolean if a field has been set.

### SetExistsOnSourceNil

`func (o *Machineidentityv2) SetExistsOnSourceNil(b bool)`

 SetExistsOnSourceNil sets the value for ExistsOnSource to be an explicit nil

### UnsetExistsOnSource
`func (o *Machineidentityv2) UnsetExistsOnSource()`

UnsetExistsOnSource ensures that no value is present for ExistsOnSource, not even an explicit nil
### GetStatus

`func (o *Machineidentityv2) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *Machineidentityv2) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *Machineidentityv2) SetStatus(v string)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *Machineidentityv2) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### SetStatusNil

`func (o *Machineidentityv2) SetStatusNil(b bool)`

 SetStatusNil sets the value for Status to be an explicit nil

### UnsetStatus
`func (o *Machineidentityv2) UnsetStatus()`

UnsetStatus ensures that no value is present for Status, not even an explicit nil
### GetResource

`func (o *Machineidentityv2) GetResource() ResourceV2`

GetResource returns the Resource field if non-nil, zero value otherwise.

### GetResourceOk

`func (o *Machineidentityv2) GetResourceOk() (*ResourceV2, bool)`

GetResourceOk returns a tuple with the Resource field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetResource

`func (o *Machineidentityv2) SetResource(v ResourceV2)`

SetResource sets Resource field to given value.

### HasResource

`func (o *Machineidentityv2) HasResource() bool`

HasResource returns a boolean if a field has been set.

### SetResourceNil

`func (o *Machineidentityv2) SetResourceNil(b bool)`

 SetResourceNil sets the value for Resource to be an explicit nil

### UnsetResource
`func (o *Machineidentityv2) UnsetResource()`

UnsetResource ensures that no value is present for Resource, not even an explicit nil
### GetSource

`func (o *Machineidentityv2) GetSource() MachineIdentityV2Source`

GetSource returns the Source field if non-nil, zero value otherwise.

### GetSourceOk

`func (o *Machineidentityv2) GetSourceOk() (*MachineIdentityV2Source, bool)`

GetSourceOk returns a tuple with the Source field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSource

`func (o *Machineidentityv2) SetSource(v MachineIdentityV2Source)`

SetSource sets Source field to given value.

### HasSource

`func (o *Machineidentityv2) HasSource() bool`

HasSource returns a boolean if a field has been set.

### GetUserEntitlements

`func (o *Machineidentityv2) GetUserEntitlements() []UserEntitlementV2`

GetUserEntitlements returns the UserEntitlements field if non-nil, zero value otherwise.

### GetUserEntitlementsOk

`func (o *Machineidentityv2) GetUserEntitlementsOk() (*[]UserEntitlementV2, bool)`

GetUserEntitlementsOk returns a tuple with the UserEntitlements field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUserEntitlements

`func (o *Machineidentityv2) SetUserEntitlements(v []UserEntitlementV2)`

SetUserEntitlements sets UserEntitlements field to given value.

### HasUserEntitlements

`func (o *Machineidentityv2) HasUserEntitlements() bool`

HasUserEntitlements returns a boolean if a field has been set.

### GetBusinessApplicationRefs

`func (o *Machineidentityv2) GetBusinessApplicationRefs() []BusinessApplicationRef`

GetBusinessApplicationRefs returns the BusinessApplicationRefs field if non-nil, zero value otherwise.

### GetBusinessApplicationRefsOk

`func (o *Machineidentityv2) GetBusinessApplicationRefsOk() (*[]BusinessApplicationRef, bool)`

GetBusinessApplicationRefsOk returns a tuple with the BusinessApplicationRefs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBusinessApplicationRefs

`func (o *Machineidentityv2) SetBusinessApplicationRefs(v []BusinessApplicationRef)`

SetBusinessApplicationRefs sets BusinessApplicationRefs field to given value.

### HasBusinessApplicationRefs

`func (o *Machineidentityv2) HasBusinessApplicationRefs() bool`

HasBusinessApplicationRefs returns a boolean if a field has been set.

### SetBusinessApplicationRefsNil

`func (o *Machineidentityv2) SetBusinessApplicationRefsNil(b bool)`

 SetBusinessApplicationRefsNil sets the value for BusinessApplicationRefs to be an explicit nil

### UnsetBusinessApplicationRefs
`func (o *Machineidentityv2) UnsetBusinessApplicationRefs()`

UnsetBusinessApplicationRefs ensures that no value is present for BusinessApplicationRefs, not even an explicit nil
### GetEffectiveSanctionedStatus

`func (o *Machineidentityv2) GetEffectiveSanctionedStatus() SanctionedStatus`

GetEffectiveSanctionedStatus returns the EffectiveSanctionedStatus field if non-nil, zero value otherwise.

### GetEffectiveSanctionedStatusOk

`func (o *Machineidentityv2) GetEffectiveSanctionedStatusOk() (*SanctionedStatus, bool)`

GetEffectiveSanctionedStatusOk returns a tuple with the EffectiveSanctionedStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEffectiveSanctionedStatus

`func (o *Machineidentityv2) SetEffectiveSanctionedStatus(v SanctionedStatus)`

SetEffectiveSanctionedStatus sets EffectiveSanctionedStatus field to given value.

### HasEffectiveSanctionedStatus

`func (o *Machineidentityv2) HasEffectiveSanctionedStatus() bool`

HasEffectiveSanctionedStatus returns a boolean if a field has been set.

### SetEffectiveSanctionedStatusNil

`func (o *Machineidentityv2) SetEffectiveSanctionedStatusNil(b bool)`

 SetEffectiveSanctionedStatusNil sets the value for EffectiveSanctionedStatus to be an explicit nil

### UnsetEffectiveSanctionedStatus
`func (o *Machineidentityv2) UnsetEffectiveSanctionedStatus()`

UnsetEffectiveSanctionedStatus ensures that no value is present for EffectiveSanctionedStatus, not even an explicit nil
### GetRisk

`func (o *Machineidentityv2) GetRisk() MachineIdentityV2Risk`

GetRisk returns the Risk field if non-nil, zero value otherwise.

### GetRiskOk

`func (o *Machineidentityv2) GetRiskOk() (*MachineIdentityV2Risk, bool)`

GetRiskOk returns a tuple with the Risk field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRisk

`func (o *Machineidentityv2) SetRisk(v MachineIdentityV2Risk)`

SetRisk sets Risk field to given value.

### HasRisk

`func (o *Machineidentityv2) HasRisk() bool`

HasRisk returns a boolean if a field has been set.

### SetRiskNil

`func (o *Machineidentityv2) SetRiskNil(b bool)`

 SetRiskNil sets the value for Risk to be an explicit nil

### UnsetRisk
`func (o *Machineidentityv2) UnsetRisk()`

UnsetRisk ensures that no value is present for Risk, not even an explicit nil
### GetEntroId

`func (o *Machineidentityv2) GetEntroId() string`

GetEntroId returns the EntroId field if non-nil, zero value otherwise.

### GetEntroIdOk

`func (o *Machineidentityv2) GetEntroIdOk() (*string, bool)`

GetEntroIdOk returns a tuple with the EntroId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEntroId

`func (o *Machineidentityv2) SetEntroId(v string)`

SetEntroId sets EntroId field to given value.

### HasEntroId

`func (o *Machineidentityv2) HasEntroId() bool`

HasEntroId returns a boolean if a field has been set.

### SetEntroIdNil

`func (o *Machineidentityv2) SetEntroIdNil(b bool)`

 SetEntroIdNil sets the value for EntroId to be an explicit nil

### UnsetEntroId
`func (o *Machineidentityv2) UnsetEntroId()`

UnsetEntroId ensures that no value is present for EntroId, not even an explicit nil
### GetInsights

`func (o *Machineidentityv2) GetInsights() []string`

GetInsights returns the Insights field if non-nil, zero value otherwise.

### GetInsightsOk

`func (o *Machineidentityv2) GetInsightsOk() (*[]string, bool)`

GetInsightsOk returns a tuple with the Insights field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInsights

`func (o *Machineidentityv2) SetInsights(v []string)`

SetInsights sets Insights field to given value.

### HasInsights

`func (o *Machineidentityv2) HasInsights() bool`

HasInsights returns a boolean if a field has been set.

### SetInsightsNil

`func (o *Machineidentityv2) SetInsightsNil(b bool)`

 SetInsightsNil sets the value for Insights to be an explicit nil

### UnsetInsights
`func (o *Machineidentityv2) UnsetInsights()`

UnsetInsights ensures that no value is present for Insights, not even an explicit nil
### GetSessionCount

`func (o *Machineidentityv2) GetSessionCount() int32`

GetSessionCount returns the SessionCount field if non-nil, zero value otherwise.

### GetSessionCountOk

`func (o *Machineidentityv2) GetSessionCountOk() (*int32, bool)`

GetSessionCountOk returns a tuple with the SessionCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSessionCount

`func (o *Machineidentityv2) SetSessionCount(v int32)`

SetSessionCount sets SessionCount field to given value.

### HasSessionCount

`func (o *Machineidentityv2) HasSessionCount() bool`

HasSessionCount returns a boolean if a field has been set.

### SetSessionCountNil

`func (o *Machineidentityv2) SetSessionCountNil(b bool)`

 SetSessionCountNil sets the value for SessionCount to be an explicit nil

### UnsetSessionCount
`func (o *Machineidentityv2) UnsetSessionCount()`

UnsetSessionCount ensures that no value is present for SessionCount, not even an explicit nil
### GetSuspiciousSessionCount

`func (o *Machineidentityv2) GetSuspiciousSessionCount() int32`

GetSuspiciousSessionCount returns the SuspiciousSessionCount field if non-nil, zero value otherwise.

### GetSuspiciousSessionCountOk

`func (o *Machineidentityv2) GetSuspiciousSessionCountOk() (*int32, bool)`

GetSuspiciousSessionCountOk returns a tuple with the SuspiciousSessionCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSuspiciousSessionCount

`func (o *Machineidentityv2) SetSuspiciousSessionCount(v int32)`

SetSuspiciousSessionCount sets SuspiciousSessionCount field to given value.

### HasSuspiciousSessionCount

`func (o *Machineidentityv2) HasSuspiciousSessionCount() bool`

HasSuspiciousSessionCount returns a boolean if a field has been set.

### SetSuspiciousSessionCountNil

`func (o *Machineidentityv2) SetSuspiciousSessionCountNil(b bool)`

 SetSuspiciousSessionCountNil sets the value for SuspiciousSessionCount to be an explicit nil

### UnsetSuspiciousSessionCount
`func (o *Machineidentityv2) UnsetSuspiciousSessionCount()`

UnsetSuspiciousSessionCount ensures that no value is present for SuspiciousSessionCount, not even an explicit nil
### GetPendingLifecycleAction

`func (o *Machineidentityv2) GetPendingLifecycleAction() MachineIdentityV2PendingLifecycleAction`

GetPendingLifecycleAction returns the PendingLifecycleAction field if non-nil, zero value otherwise.

### GetPendingLifecycleActionOk

`func (o *Machineidentityv2) GetPendingLifecycleActionOk() (*MachineIdentityV2PendingLifecycleAction, bool)`

GetPendingLifecycleActionOk returns a tuple with the PendingLifecycleAction field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPendingLifecycleAction

`func (o *Machineidentityv2) SetPendingLifecycleAction(v MachineIdentityV2PendingLifecycleAction)`

SetPendingLifecycleAction sets PendingLifecycleAction field to given value.

### HasPendingLifecycleAction

`func (o *Machineidentityv2) HasPendingLifecycleAction() bool`

HasPendingLifecycleAction returns a boolean if a field has been set.

### GetIsPluginInstalled

`func (o *Machineidentityv2) GetIsPluginInstalled() bool`

GetIsPluginInstalled returns the IsPluginInstalled field if non-nil, zero value otherwise.

### GetIsPluginInstalledOk

`func (o *Machineidentityv2) GetIsPluginInstalledOk() (*bool, bool)`

GetIsPluginInstalledOk returns a tuple with the IsPluginInstalled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsPluginInstalled

`func (o *Machineidentityv2) SetIsPluginInstalled(v bool)`

SetIsPluginInstalled sets IsPluginInstalled field to given value.

### HasIsPluginInstalled

`func (o *Machineidentityv2) HasIsPluginInstalled() bool`

HasIsPluginInstalled returns a boolean if a field has been set.

### SetIsPluginInstalledNil

`func (o *Machineidentityv2) SetIsPluginInstalledNil(b bool)`

 SetIsPluginInstalledNil sets the value for IsPluginInstalled to be an explicit nil

### UnsetIsPluginInstalled
`func (o *Machineidentityv2) UnsetIsPluginInstalled()`

UnsetIsPluginInstalled ensures that no value is present for IsPluginInstalled, not even an explicit nil
### GetKind

`func (o *Machineidentityv2) GetKind() string`

GetKind returns the Kind field if non-nil, zero value otherwise.

### GetKindOk

`func (o *Machineidentityv2) GetKindOk() (*string, bool)`

GetKindOk returns a tuple with the Kind field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetKind

`func (o *Machineidentityv2) SetKind(v string)`

SetKind sets Kind field to given value.

### HasKind

`func (o *Machineidentityv2) HasKind() bool`

HasKind returns a boolean if a field has been set.

### SetKindNil

`func (o *Machineidentityv2) SetKindNil(b bool)`

 SetKindNil sets the value for Kind to be an explicit nil

### UnsetKind
`func (o *Machineidentityv2) UnsetKind()`

UnsetKind ensures that no value is present for Kind, not even an explicit nil
### GetInstalledAt

`func (o *Machineidentityv2) GetInstalledAt() string`

GetInstalledAt returns the InstalledAt field if non-nil, zero value otherwise.

### GetInstalledAtOk

`func (o *Machineidentityv2) GetInstalledAtOk() (*string, bool)`

GetInstalledAtOk returns a tuple with the InstalledAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInstalledAt

`func (o *Machineidentityv2) SetInstalledAt(v string)`

SetInstalledAt sets InstalledAt field to given value.

### HasInstalledAt

`func (o *Machineidentityv2) HasInstalledAt() bool`

HasInstalledAt returns a boolean if a field has been set.

### SetInstalledAtNil

`func (o *Machineidentityv2) SetInstalledAtNil(b bool)`

 SetInstalledAtNil sets the value for InstalledAt to be an explicit nil

### UnsetInstalledAt
`func (o *Machineidentityv2) UnsetInstalledAt()`

UnsetInstalledAt ensures that no value is present for InstalledAt, not even an explicit nil
### GetStartedAt

`func (o *Machineidentityv2) GetStartedAt() string`

GetStartedAt returns the StartedAt field if non-nil, zero value otherwise.

### GetStartedAtOk

`func (o *Machineidentityv2) GetStartedAtOk() (*string, bool)`

GetStartedAtOk returns a tuple with the StartedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStartedAt

`func (o *Machineidentityv2) SetStartedAt(v string)`

SetStartedAt sets StartedAt field to given value.

### HasStartedAt

`func (o *Machineidentityv2) HasStartedAt() bool`

HasStartedAt returns a boolean if a field has been set.

### SetStartedAtNil

`func (o *Machineidentityv2) SetStartedAtNil(b bool)`

 SetStartedAtNil sets the value for StartedAt to be an explicit nil

### UnsetStartedAt
`func (o *Machineidentityv2) UnsetStartedAt()`

UnsetStartedAt ensures that no value is present for StartedAt, not even an explicit nil
### GetLastSeen

`func (o *Machineidentityv2) GetLastSeen() SailPointTime`

GetLastSeen returns the LastSeen field if non-nil, zero value otherwise.

### GetLastSeenOk

`func (o *Machineidentityv2) GetLastSeenOk() (*SailPointTime, bool)`

GetLastSeenOk returns a tuple with the LastSeen field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastSeen

`func (o *Machineidentityv2) SetLastSeen(v SailPointTime)`

SetLastSeen sets LastSeen field to given value.

### HasLastSeen

`func (o *Machineidentityv2) HasLastSeen() bool`

HasLastSeen returns a boolean if a field has been set.

### SetLastSeenNil

`func (o *Machineidentityv2) SetLastSeenNil(b bool)`

 SetLastSeenNil sets the value for LastSeen to be an explicit nil

### UnsetLastSeen
`func (o *Machineidentityv2) UnsetLastSeen()`

UnsetLastSeen ensures that no value is present for LastSeen, not even an explicit nil
### GetPrivilegeLevel

`func (o *Machineidentityv2) GetPrivilegeLevel() string`

GetPrivilegeLevel returns the PrivilegeLevel field if non-nil, zero value otherwise.

### GetPrivilegeLevelOk

`func (o *Machineidentityv2) GetPrivilegeLevelOk() (*string, bool)`

GetPrivilegeLevelOk returns a tuple with the PrivilegeLevel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrivilegeLevel

`func (o *Machineidentityv2) SetPrivilegeLevel(v string)`

SetPrivilegeLevel sets PrivilegeLevel field to given value.

### HasPrivilegeLevel

`func (o *Machineidentityv2) HasPrivilegeLevel() bool`

HasPrivilegeLevel returns a boolean if a field has been set.

### SetPrivilegeLevelNil

`func (o *Machineidentityv2) SetPrivilegeLevelNil(b bool)`

 SetPrivilegeLevelNil sets the value for PrivilegeLevel to be an explicit nil

### UnsetPrivilegeLevel
`func (o *Machineidentityv2) UnsetPrivilegeLevel()`

UnsetPrivilegeLevel ensures that no value is present for PrivilegeLevel, not even an explicit nil

