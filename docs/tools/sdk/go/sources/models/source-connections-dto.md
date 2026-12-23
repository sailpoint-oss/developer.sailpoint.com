# SourceConnectionsDto

# SourceConnectionsDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**IdentityProfiles** | Pointer to [**[]IdentityProfilesConnections**](identity-profiles-connections) | The IdentityProfile attached to this source | [optional] 
**CredentialProfiles** | Pointer to **[]string** | Name of the CredentialProfile attached to this source | [optional] 
**SourceAttributes** | Pointer to **[]string** | The attributes attached to this source | [optional] 
**MappingProfiles** | Pointer to **[]string** | The profiles attached to this source | [optional] 
**DependentCustomTransforms** | Pointer to [**[]TransformRead**](transform-read) | A list of custom transforms associated with this source. A transform will be considered associated with a source if any attributes of the transform specify the source as the sourceName. | [optional] 
**DependentApps** | Pointer to [**[]DependantAppConnections**](dependant-app-connections) |  | [optional] 
**MissingDependents** | Pointer to [**[]DependantConnectionsMissingDto**](dependant-connections-missing-dto) | Dependencies that could not be checked, with the reason. This is null when every dependency was checked. | [optional] 
**AccessProfiles** | Pointer to **[]SourceConnectionsDtoAccessProfilesInner** | Access profiles that use entitlements of this source. | [optional] 
**PendingCisTasks** | Pointer to **[]string** | Pending tasks in the identity cube store (CIS) that use this source. This is null when the pending tasks were not checked. | [optional] 
**ProvisioningPolicies** | Pointer to [**[]SourceConnectionsDtoProvisioningPoliciesInner**](source-connections-dto-provisioning-policies-inner) | Provisioning policies of other sources that refer to this source. | [optional] 
**ActiveCertifications** | Pointer to **[]string** | IDs of active certifications that contain items of this source. This is null when the active certifications were not checked; missingDependents then tells why. | [optional] 

## Methods

### NewSourceConnectionsDto

`func NewSourceConnectionsDto() *SourceConnectionsDto`

NewSourceConnectionsDto instantiates a new SourceConnectionsDto object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceConnectionsDtoWithDefaults

`func NewSourceConnectionsDtoWithDefaults() *SourceConnectionsDto`

NewSourceConnectionsDtoWithDefaults instantiates a new SourceConnectionsDto object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetIdentityProfiles

`func (o *SourceConnectionsDto) GetIdentityProfiles() []IdentityProfilesConnections`

GetIdentityProfiles returns the IdentityProfiles field if non-nil, zero value otherwise.

### GetIdentityProfilesOk

`func (o *SourceConnectionsDto) GetIdentityProfilesOk() (*[]IdentityProfilesConnections, bool)`

GetIdentityProfilesOk returns a tuple with the IdentityProfiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentityProfiles

`func (o *SourceConnectionsDto) SetIdentityProfiles(v []IdentityProfilesConnections)`

SetIdentityProfiles sets IdentityProfiles field to given value.

### HasIdentityProfiles

`func (o *SourceConnectionsDto) HasIdentityProfiles() bool`

HasIdentityProfiles returns a boolean if a field has been set.

### GetCredentialProfiles

`func (o *SourceConnectionsDto) GetCredentialProfiles() []string`

GetCredentialProfiles returns the CredentialProfiles field if non-nil, zero value otherwise.

### GetCredentialProfilesOk

`func (o *SourceConnectionsDto) GetCredentialProfilesOk() (*[]string, bool)`

GetCredentialProfilesOk returns a tuple with the CredentialProfiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCredentialProfiles

`func (o *SourceConnectionsDto) SetCredentialProfiles(v []string)`

SetCredentialProfiles sets CredentialProfiles field to given value.

### HasCredentialProfiles

`func (o *SourceConnectionsDto) HasCredentialProfiles() bool`

HasCredentialProfiles returns a boolean if a field has been set.

### GetSourceAttributes

`func (o *SourceConnectionsDto) GetSourceAttributes() []string`

GetSourceAttributes returns the SourceAttributes field if non-nil, zero value otherwise.

### GetSourceAttributesOk

`func (o *SourceConnectionsDto) GetSourceAttributesOk() (*[]string, bool)`

GetSourceAttributesOk returns a tuple with the SourceAttributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceAttributes

`func (o *SourceConnectionsDto) SetSourceAttributes(v []string)`

SetSourceAttributes sets SourceAttributes field to given value.

### HasSourceAttributes

`func (o *SourceConnectionsDto) HasSourceAttributes() bool`

HasSourceAttributes returns a boolean if a field has been set.

### GetMappingProfiles

`func (o *SourceConnectionsDto) GetMappingProfiles() []string`

GetMappingProfiles returns the MappingProfiles field if non-nil, zero value otherwise.

### GetMappingProfilesOk

`func (o *SourceConnectionsDto) GetMappingProfilesOk() (*[]string, bool)`

GetMappingProfilesOk returns a tuple with the MappingProfiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMappingProfiles

`func (o *SourceConnectionsDto) SetMappingProfiles(v []string)`

SetMappingProfiles sets MappingProfiles field to given value.

### HasMappingProfiles

`func (o *SourceConnectionsDto) HasMappingProfiles() bool`

HasMappingProfiles returns a boolean if a field has been set.

### GetDependentCustomTransforms

`func (o *SourceConnectionsDto) GetDependentCustomTransforms() []TransformRead`

GetDependentCustomTransforms returns the DependentCustomTransforms field if non-nil, zero value otherwise.

### GetDependentCustomTransformsOk

`func (o *SourceConnectionsDto) GetDependentCustomTransformsOk() (*[]TransformRead, bool)`

GetDependentCustomTransformsOk returns a tuple with the DependentCustomTransforms field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDependentCustomTransforms

`func (o *SourceConnectionsDto) SetDependentCustomTransforms(v []TransformRead)`

SetDependentCustomTransforms sets DependentCustomTransforms field to given value.

### HasDependentCustomTransforms

`func (o *SourceConnectionsDto) HasDependentCustomTransforms() bool`

HasDependentCustomTransforms returns a boolean if a field has been set.

### GetDependentApps

`func (o *SourceConnectionsDto) GetDependentApps() []DependantAppConnections`

GetDependentApps returns the DependentApps field if non-nil, zero value otherwise.

### GetDependentAppsOk

`func (o *SourceConnectionsDto) GetDependentAppsOk() (*[]DependantAppConnections, bool)`

GetDependentAppsOk returns a tuple with the DependentApps field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDependentApps

`func (o *SourceConnectionsDto) SetDependentApps(v []DependantAppConnections)`

SetDependentApps sets DependentApps field to given value.

### HasDependentApps

`func (o *SourceConnectionsDto) HasDependentApps() bool`

HasDependentApps returns a boolean if a field has been set.

### GetMissingDependents

`func (o *SourceConnectionsDto) GetMissingDependents() []DependantConnectionsMissingDto`

GetMissingDependents returns the MissingDependents field if non-nil, zero value otherwise.

### GetMissingDependentsOk

`func (o *SourceConnectionsDto) GetMissingDependentsOk() (*[]DependantConnectionsMissingDto, bool)`

GetMissingDependentsOk returns a tuple with the MissingDependents field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMissingDependents

`func (o *SourceConnectionsDto) SetMissingDependents(v []DependantConnectionsMissingDto)`

SetMissingDependents sets MissingDependents field to given value.

### HasMissingDependents

`func (o *SourceConnectionsDto) HasMissingDependents() bool`

HasMissingDependents returns a boolean if a field has been set.

### SetMissingDependentsNil

`func (o *SourceConnectionsDto) SetMissingDependentsNil(b bool)`

 SetMissingDependentsNil sets the value for MissingDependents to be an explicit nil

### UnsetMissingDependents
`func (o *SourceConnectionsDto) UnsetMissingDependents()`

UnsetMissingDependents ensures that no value is present for MissingDependents, not even an explicit nil
### GetAccessProfiles

`func (o *SourceConnectionsDto) GetAccessProfiles() []SourceConnectionsDtoAccessProfilesInner`

GetAccessProfiles returns the AccessProfiles field if non-nil, zero value otherwise.

### GetAccessProfilesOk

`func (o *SourceConnectionsDto) GetAccessProfilesOk() (*[]SourceConnectionsDtoAccessProfilesInner, bool)`

GetAccessProfilesOk returns a tuple with the AccessProfiles field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessProfiles

`func (o *SourceConnectionsDto) SetAccessProfiles(v []SourceConnectionsDtoAccessProfilesInner)`

SetAccessProfiles sets AccessProfiles field to given value.

### HasAccessProfiles

`func (o *SourceConnectionsDto) HasAccessProfiles() bool`

HasAccessProfiles returns a boolean if a field has been set.

### SetAccessProfilesNil

`func (o *SourceConnectionsDto) SetAccessProfilesNil(b bool)`

 SetAccessProfilesNil sets the value for AccessProfiles to be an explicit nil

### UnsetAccessProfiles
`func (o *SourceConnectionsDto) UnsetAccessProfiles()`

UnsetAccessProfiles ensures that no value is present for AccessProfiles, not even an explicit nil
### GetPendingCisTasks

`func (o *SourceConnectionsDto) GetPendingCisTasks() []string`

GetPendingCisTasks returns the PendingCisTasks field if non-nil, zero value otherwise.

### GetPendingCisTasksOk

`func (o *SourceConnectionsDto) GetPendingCisTasksOk() (*[]string, bool)`

GetPendingCisTasksOk returns a tuple with the PendingCisTasks field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPendingCisTasks

`func (o *SourceConnectionsDto) SetPendingCisTasks(v []string)`

SetPendingCisTasks sets PendingCisTasks field to given value.

### HasPendingCisTasks

`func (o *SourceConnectionsDto) HasPendingCisTasks() bool`

HasPendingCisTasks returns a boolean if a field has been set.

### SetPendingCisTasksNil

`func (o *SourceConnectionsDto) SetPendingCisTasksNil(b bool)`

 SetPendingCisTasksNil sets the value for PendingCisTasks to be an explicit nil

### UnsetPendingCisTasks
`func (o *SourceConnectionsDto) UnsetPendingCisTasks()`

UnsetPendingCisTasks ensures that no value is present for PendingCisTasks, not even an explicit nil
### GetProvisioningPolicies

`func (o *SourceConnectionsDto) GetProvisioningPolicies() []SourceConnectionsDtoProvisioningPoliciesInner`

GetProvisioningPolicies returns the ProvisioningPolicies field if non-nil, zero value otherwise.

### GetProvisioningPoliciesOk

`func (o *SourceConnectionsDto) GetProvisioningPoliciesOk() (*[]SourceConnectionsDtoProvisioningPoliciesInner, bool)`

GetProvisioningPoliciesOk returns a tuple with the ProvisioningPolicies field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProvisioningPolicies

`func (o *SourceConnectionsDto) SetProvisioningPolicies(v []SourceConnectionsDtoProvisioningPoliciesInner)`

SetProvisioningPolicies sets ProvisioningPolicies field to given value.

### HasProvisioningPolicies

`func (o *SourceConnectionsDto) HasProvisioningPolicies() bool`

HasProvisioningPolicies returns a boolean if a field has been set.

### SetProvisioningPoliciesNil

`func (o *SourceConnectionsDto) SetProvisioningPoliciesNil(b bool)`

 SetProvisioningPoliciesNil sets the value for ProvisioningPolicies to be an explicit nil

### UnsetProvisioningPolicies
`func (o *SourceConnectionsDto) UnsetProvisioningPolicies()`

UnsetProvisioningPolicies ensures that no value is present for ProvisioningPolicies, not even an explicit nil
### GetActiveCertifications

`func (o *SourceConnectionsDto) GetActiveCertifications() []string`

GetActiveCertifications returns the ActiveCertifications field if non-nil, zero value otherwise.

### GetActiveCertificationsOk

`func (o *SourceConnectionsDto) GetActiveCertificationsOk() (*[]string, bool)`

GetActiveCertificationsOk returns a tuple with the ActiveCertifications field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetActiveCertifications

`func (o *SourceConnectionsDto) SetActiveCertifications(v []string)`

SetActiveCertifications sets ActiveCertifications field to given value.

### HasActiveCertifications

`func (o *SourceConnectionsDto) HasActiveCertifications() bool`

HasActiveCertifications returns a boolean if a field has been set.

### SetActiveCertificationsNil

`func (o *SourceConnectionsDto) SetActiveCertificationsNil(b bool)`

 SetActiveCertificationsNil sets the value for ActiveCertifications to be an explicit nil

### UnsetActiveCertifications
`func (o *SourceConnectionsDto) UnsetActiveCertifications()`

UnsetActiveCertifications ensures that no value is present for ActiveCertifications, not even an explicit nil

