# IdentityV2

# IdentityV2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | Pointer to **NullableString** | System-generated unique ID of the identity. | [optional] 
**Name** | Pointer to **NullableString** | Display name of the identity. | [optional] 
**Alias** | Pointer to **NullableString** | Alternate unique identifier of the identity. Equivalent to the account name on the authoritative source. | [optional] 
**Type** | Pointer to **NullableString** | The identity type. | [optional] 
**EmailAddress** | Pointer to **NullableString** | Email address of the identity. | [optional] 
**IdentityStatus** | Pointer to **NullableString** | The identity's status in the system. | [optional] 
**ProcessingState** | Pointer to **NullableString** | The processing state of the identity. | [optional] 
**Protected** | Pointer to **bool** | Whether the identity is protected from accidental deletion or modification. | [optional] [default to false]
**Correlated** | Pointer to **bool** | Whether the identity is correlated to an authoritative account. | [optional] [default to false]
**Inactive** | Pointer to **bool** | Whether the identity is inactive. | [optional] [default to false]
**IsManager** | Pointer to **bool** | Whether this identity is a manager of another identity. | [optional] [default to false]
**Locked** | Pointer to **bool** | Whether the identity is locked. | [optional] [default to false]
**Disabled** | Pointer to **bool** | Whether the identity is disabled. | [optional] [default to false]
**Manager** | Pointer to [**NullableIdentityV2Manager**](identity-v2-manager) |  | [optional] 
**LifecycleState** | Pointer to [**NullableLifecycleStateDto**](lifecycle-state-dto) | Lifecycle state name and whether that state was set manually. | [optional] 
**Created** | Pointer to **NullableTime** | Creation date of the identity. | [optional] 
**Modified** | Pointer to **NullableTime** | Last modification date of the identity. | [optional] 
**Synced** | Pointer to **NullableTime** | Last time the identity was synchronized to search. | [optional] 
**LastRefresh** | Pointer to **NullableTime** | The last time the identity was refreshed by the system. | [optional] 
**PrivilegeLevel** | Pointer to [**NullableIdentityV2PrivilegeLevel**](identity-v2-privilege-level) |  | [optional] 
**FirstName** | Pointer to **NullableString** | First name of the identity. | [optional] 
**LastName** | Pointer to **NullableString** | Last name of the identity. | [optional] 
**DisplayName** | Pointer to **NullableString** | Display name of the identity. | [optional] 
**Email** | Pointer to **NullableString** | Primary email address of the identity. | [optional] 
**Phone** | Pointer to **NullableString** | Phone number of the identity. | [optional] 
**Status** | Pointer to **NullableString** | Status of the identity in SailPoint. | [optional] 
**EmployeeNumber** | Pointer to **NullableString** | Employee number of the identity. | [optional] 
**AccessCount** | Pointer to **NullableInt32** | Number of access items assigned to the identity. | [optional] 
**EntitlementCount** | Pointer to **NullableInt32** | Number of entitlements assigned to the identity. | [optional] 
**TagsCount** | Pointer to **NullableInt32** | Number of tags on the identity. | [optional] 
**RoleCount** | Pointer to **NullableInt32** | Number of roles assigned to the identity. | [optional] 
**AccountCount** | Pointer to **NullableInt32** | Number of accounts of the identity. | [optional] 
**AccessProfileCount** | Pointer to **NullableInt32** | Number of access profiles assigned to the identity. | [optional] 
**IdentityProfile** | Pointer to [**NullableIdentityV2IdentityProfile**](identity-v2-identity-profile) |  | [optional] 
**Source** | Pointer to [**NullableIdentityV2Source**](identity-v2-source) |  | [optional] 
**Owns** | Pointer to **map[string]interface\{\}** | Objects that the identity owns, grouped by object type (for example sources, entitlements, accessProfiles, roles, apps, governanceGroups). Each group is a list of references. | [optional] 
**Attributes** | Pointer to **map[string]interface\{\}** | Map of the identity attributes of the identity. | [optional] 
**Tags** | Pointer to **[]string** | Tags on the identity. | [optional] 
**Pod** | Pointer to **NullableString** | Name of the pod of the tenant. | [optional] 
**Org** | Pointer to **NullableString** | Name of the tenant. | [optional] 
**VisibleSegments** | Pointer to **[]string** | IDs of the segments that the identity is in. | [optional] 
**Access** | Pointer to **[]map[string]interface\{\}** | Access items (roles, access profiles, entitlements) assigned to the identity. | [optional] 
**Accounts** | Pointer to **[]map[string]interface\{\}** | Accounts of the identity. | [optional] 
**Apps** | Pointer to **[]map[string]interface\{\}** | Applications that the identity has access to. | [optional] 

## Methods

### NewIdentityV2

`func NewIdentityV2() *IdentityV2`

NewIdentityV2 instantiates a new IdentityV2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIdentityV2WithDefaults

`func NewIdentityV2WithDefaults() *IdentityV2`

NewIdentityV2WithDefaults instantiates a new IdentityV2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *IdentityV2) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *IdentityV2) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *IdentityV2) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *IdentityV2) HasId() bool`

HasId returns a boolean if a field has been set.

### SetIdNil

`func (o *IdentityV2) SetIdNil(b bool)`

 SetIdNil sets the value for Id to be an explicit nil

### UnsetId
`func (o *IdentityV2) UnsetId()`

UnsetId ensures that no value is present for Id, not even an explicit nil
### GetName

`func (o *IdentityV2) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *IdentityV2) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *IdentityV2) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *IdentityV2) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *IdentityV2) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *IdentityV2) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetAlias

`func (o *IdentityV2) GetAlias() string`

GetAlias returns the Alias field if non-nil, zero value otherwise.

### GetAliasOk

`func (o *IdentityV2) GetAliasOk() (*string, bool)`

GetAliasOk returns a tuple with the Alias field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAlias

`func (o *IdentityV2) SetAlias(v string)`

SetAlias sets Alias field to given value.

### HasAlias

`func (o *IdentityV2) HasAlias() bool`

HasAlias returns a boolean if a field has been set.

### SetAliasNil

`func (o *IdentityV2) SetAliasNil(b bool)`

 SetAliasNil sets the value for Alias to be an explicit nil

### UnsetAlias
`func (o *IdentityV2) UnsetAlias()`

UnsetAlias ensures that no value is present for Alias, not even an explicit nil
### GetType

`func (o *IdentityV2) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *IdentityV2) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *IdentityV2) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *IdentityV2) HasType() bool`

HasType returns a boolean if a field has been set.

### SetTypeNil

`func (o *IdentityV2) SetTypeNil(b bool)`

 SetTypeNil sets the value for Type to be an explicit nil

### UnsetType
`func (o *IdentityV2) UnsetType()`

UnsetType ensures that no value is present for Type, not even an explicit nil
### GetEmailAddress

`func (o *IdentityV2) GetEmailAddress() string`

GetEmailAddress returns the EmailAddress field if non-nil, zero value otherwise.

### GetEmailAddressOk

`func (o *IdentityV2) GetEmailAddressOk() (*string, bool)`

GetEmailAddressOk returns a tuple with the EmailAddress field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmailAddress

`func (o *IdentityV2) SetEmailAddress(v string)`

SetEmailAddress sets EmailAddress field to given value.

### HasEmailAddress

`func (o *IdentityV2) HasEmailAddress() bool`

HasEmailAddress returns a boolean if a field has been set.

### SetEmailAddressNil

`func (o *IdentityV2) SetEmailAddressNil(b bool)`

 SetEmailAddressNil sets the value for EmailAddress to be an explicit nil

### UnsetEmailAddress
`func (o *IdentityV2) UnsetEmailAddress()`

UnsetEmailAddress ensures that no value is present for EmailAddress, not even an explicit nil
### GetIdentityStatus

`func (o *IdentityV2) GetIdentityStatus() string`

GetIdentityStatus returns the IdentityStatus field if non-nil, zero value otherwise.

### GetIdentityStatusOk

`func (o *IdentityV2) GetIdentityStatusOk() (*string, bool)`

GetIdentityStatusOk returns a tuple with the IdentityStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentityStatus

`func (o *IdentityV2) SetIdentityStatus(v string)`

SetIdentityStatus sets IdentityStatus field to given value.

### HasIdentityStatus

`func (o *IdentityV2) HasIdentityStatus() bool`

HasIdentityStatus returns a boolean if a field has been set.

### SetIdentityStatusNil

`func (o *IdentityV2) SetIdentityStatusNil(b bool)`

 SetIdentityStatusNil sets the value for IdentityStatus to be an explicit nil

### UnsetIdentityStatus
`func (o *IdentityV2) UnsetIdentityStatus()`

UnsetIdentityStatus ensures that no value is present for IdentityStatus, not even an explicit nil
### GetProcessingState

`func (o *IdentityV2) GetProcessingState() string`

GetProcessingState returns the ProcessingState field if non-nil, zero value otherwise.

### GetProcessingStateOk

`func (o *IdentityV2) GetProcessingStateOk() (*string, bool)`

GetProcessingStateOk returns a tuple with the ProcessingState field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProcessingState

`func (o *IdentityV2) SetProcessingState(v string)`

SetProcessingState sets ProcessingState field to given value.

### HasProcessingState

`func (o *IdentityV2) HasProcessingState() bool`

HasProcessingState returns a boolean if a field has been set.

### SetProcessingStateNil

`func (o *IdentityV2) SetProcessingStateNil(b bool)`

 SetProcessingStateNil sets the value for ProcessingState to be an explicit nil

### UnsetProcessingState
`func (o *IdentityV2) UnsetProcessingState()`

UnsetProcessingState ensures that no value is present for ProcessingState, not even an explicit nil
### GetProtected

`func (o *IdentityV2) GetProtected() bool`

GetProtected returns the Protected field if non-nil, zero value otherwise.

### GetProtectedOk

`func (o *IdentityV2) GetProtectedOk() (*bool, bool)`

GetProtectedOk returns a tuple with the Protected field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProtected

`func (o *IdentityV2) SetProtected(v bool)`

SetProtected sets Protected field to given value.

### HasProtected

`func (o *IdentityV2) HasProtected() bool`

HasProtected returns a boolean if a field has been set.

### GetCorrelated

`func (o *IdentityV2) GetCorrelated() bool`

GetCorrelated returns the Correlated field if non-nil, zero value otherwise.

### GetCorrelatedOk

`func (o *IdentityV2) GetCorrelatedOk() (*bool, bool)`

GetCorrelatedOk returns a tuple with the Correlated field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCorrelated

`func (o *IdentityV2) SetCorrelated(v bool)`

SetCorrelated sets Correlated field to given value.

### HasCorrelated

`func (o *IdentityV2) HasCorrelated() bool`

HasCorrelated returns a boolean if a field has been set.

### GetInactive

`func (o *IdentityV2) GetInactive() bool`

GetInactive returns the Inactive field if non-nil, zero value otherwise.

### GetInactiveOk

`func (o *IdentityV2) GetInactiveOk() (*bool, bool)`

GetInactiveOk returns a tuple with the Inactive field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInactive

`func (o *IdentityV2) SetInactive(v bool)`

SetInactive sets Inactive field to given value.

### HasInactive

`func (o *IdentityV2) HasInactive() bool`

HasInactive returns a boolean if a field has been set.

### GetIsManager

`func (o *IdentityV2) GetIsManager() bool`

GetIsManager returns the IsManager field if non-nil, zero value otherwise.

### GetIsManagerOk

`func (o *IdentityV2) GetIsManagerOk() (*bool, bool)`

GetIsManagerOk returns a tuple with the IsManager field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsManager

`func (o *IdentityV2) SetIsManager(v bool)`

SetIsManager sets IsManager field to given value.

### HasIsManager

`func (o *IdentityV2) HasIsManager() bool`

HasIsManager returns a boolean if a field has been set.

### GetLocked

`func (o *IdentityV2) GetLocked() bool`

GetLocked returns the Locked field if non-nil, zero value otherwise.

### GetLockedOk

`func (o *IdentityV2) GetLockedOk() (*bool, bool)`

GetLockedOk returns a tuple with the Locked field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLocked

`func (o *IdentityV2) SetLocked(v bool)`

SetLocked sets Locked field to given value.

### HasLocked

`func (o *IdentityV2) HasLocked() bool`

HasLocked returns a boolean if a field has been set.

### GetDisabled

`func (o *IdentityV2) GetDisabled() bool`

GetDisabled returns the Disabled field if non-nil, zero value otherwise.

### GetDisabledOk

`func (o *IdentityV2) GetDisabledOk() (*bool, bool)`

GetDisabledOk returns a tuple with the Disabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisabled

`func (o *IdentityV2) SetDisabled(v bool)`

SetDisabled sets Disabled field to given value.

### HasDisabled

`func (o *IdentityV2) HasDisabled() bool`

HasDisabled returns a boolean if a field has been set.

### GetManager

`func (o *IdentityV2) GetManager() IdentityV2Manager`

GetManager returns the Manager field if non-nil, zero value otherwise.

### GetManagerOk

`func (o *IdentityV2) GetManagerOk() (*IdentityV2Manager, bool)`

GetManagerOk returns a tuple with the Manager field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetManager

`func (o *IdentityV2) SetManager(v IdentityV2Manager)`

SetManager sets Manager field to given value.

### HasManager

`func (o *IdentityV2) HasManager() bool`

HasManager returns a boolean if a field has been set.

### SetManagerNil

`func (o *IdentityV2) SetManagerNil(b bool)`

 SetManagerNil sets the value for Manager to be an explicit nil

### UnsetManager
`func (o *IdentityV2) UnsetManager()`

UnsetManager ensures that no value is present for Manager, not even an explicit nil
### GetLifecycleState

`func (o *IdentityV2) GetLifecycleState() LifecycleStateDto`

GetLifecycleState returns the LifecycleState field if non-nil, zero value otherwise.

### GetLifecycleStateOk

`func (o *IdentityV2) GetLifecycleStateOk() (*LifecycleStateDto, bool)`

GetLifecycleStateOk returns a tuple with the LifecycleState field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLifecycleState

`func (o *IdentityV2) SetLifecycleState(v LifecycleStateDto)`

SetLifecycleState sets LifecycleState field to given value.

### HasLifecycleState

`func (o *IdentityV2) HasLifecycleState() bool`

HasLifecycleState returns a boolean if a field has been set.

### SetLifecycleStateNil

`func (o *IdentityV2) SetLifecycleStateNil(b bool)`

 SetLifecycleStateNil sets the value for LifecycleState to be an explicit nil

### UnsetLifecycleState
`func (o *IdentityV2) UnsetLifecycleState()`

UnsetLifecycleState ensures that no value is present for LifecycleState, not even an explicit nil
### GetCreated

`func (o *IdentityV2) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *IdentityV2) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *IdentityV2) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *IdentityV2) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### SetCreatedNil

`func (o *IdentityV2) SetCreatedNil(b bool)`

 SetCreatedNil sets the value for Created to be an explicit nil

### UnsetCreated
`func (o *IdentityV2) UnsetCreated()`

UnsetCreated ensures that no value is present for Created, not even an explicit nil
### GetModified

`func (o *IdentityV2) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *IdentityV2) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *IdentityV2) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *IdentityV2) HasModified() bool`

HasModified returns a boolean if a field has been set.

### SetModifiedNil

`func (o *IdentityV2) SetModifiedNil(b bool)`

 SetModifiedNil sets the value for Modified to be an explicit nil

### UnsetModified
`func (o *IdentityV2) UnsetModified()`

UnsetModified ensures that no value is present for Modified, not even an explicit nil
### GetSynced

`func (o *IdentityV2) GetSynced() SailPointTime`

GetSynced returns the Synced field if non-nil, zero value otherwise.

### GetSyncedOk

`func (o *IdentityV2) GetSyncedOk() (*SailPointTime, bool)`

GetSyncedOk returns a tuple with the Synced field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSynced

`func (o *IdentityV2) SetSynced(v SailPointTime)`

SetSynced sets Synced field to given value.

### HasSynced

`func (o *IdentityV2) HasSynced() bool`

HasSynced returns a boolean if a field has been set.

### SetSyncedNil

`func (o *IdentityV2) SetSyncedNil(b bool)`

 SetSyncedNil sets the value for Synced to be an explicit nil

### UnsetSynced
`func (o *IdentityV2) UnsetSynced()`

UnsetSynced ensures that no value is present for Synced, not even an explicit nil
### GetLastRefresh

`func (o *IdentityV2) GetLastRefresh() SailPointTime`

GetLastRefresh returns the LastRefresh field if non-nil, zero value otherwise.

### GetLastRefreshOk

`func (o *IdentityV2) GetLastRefreshOk() (*SailPointTime, bool)`

GetLastRefreshOk returns a tuple with the LastRefresh field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastRefresh

`func (o *IdentityV2) SetLastRefresh(v SailPointTime)`

SetLastRefresh sets LastRefresh field to given value.

### HasLastRefresh

`func (o *IdentityV2) HasLastRefresh() bool`

HasLastRefresh returns a boolean if a field has been set.

### SetLastRefreshNil

`func (o *IdentityV2) SetLastRefreshNil(b bool)`

 SetLastRefreshNil sets the value for LastRefresh to be an explicit nil

### UnsetLastRefresh
`func (o *IdentityV2) UnsetLastRefresh()`

UnsetLastRefresh ensures that no value is present for LastRefresh, not even an explicit nil
### GetPrivilegeLevel

`func (o *IdentityV2) GetPrivilegeLevel() IdentityV2PrivilegeLevel`

GetPrivilegeLevel returns the PrivilegeLevel field if non-nil, zero value otherwise.

### GetPrivilegeLevelOk

`func (o *IdentityV2) GetPrivilegeLevelOk() (*IdentityV2PrivilegeLevel, bool)`

GetPrivilegeLevelOk returns a tuple with the PrivilegeLevel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrivilegeLevel

`func (o *IdentityV2) SetPrivilegeLevel(v IdentityV2PrivilegeLevel)`

SetPrivilegeLevel sets PrivilegeLevel field to given value.

### HasPrivilegeLevel

`func (o *IdentityV2) HasPrivilegeLevel() bool`

HasPrivilegeLevel returns a boolean if a field has been set.

### SetPrivilegeLevelNil

`func (o *IdentityV2) SetPrivilegeLevelNil(b bool)`

 SetPrivilegeLevelNil sets the value for PrivilegeLevel to be an explicit nil

### UnsetPrivilegeLevel
`func (o *IdentityV2) UnsetPrivilegeLevel()`

UnsetPrivilegeLevel ensures that no value is present for PrivilegeLevel, not even an explicit nil
### GetFirstName

`func (o *IdentityV2) GetFirstName() string`

GetFirstName returns the FirstName field if non-nil, zero value otherwise.

### GetFirstNameOk

`func (o *IdentityV2) GetFirstNameOk() (*string, bool)`

GetFirstNameOk returns a tuple with the FirstName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFirstName

`func (o *IdentityV2) SetFirstName(v string)`

SetFirstName sets FirstName field to given value.

### HasFirstName

`func (o *IdentityV2) HasFirstName() bool`

HasFirstName returns a boolean if a field has been set.

### SetFirstNameNil

`func (o *IdentityV2) SetFirstNameNil(b bool)`

 SetFirstNameNil sets the value for FirstName to be an explicit nil

### UnsetFirstName
`func (o *IdentityV2) UnsetFirstName()`

UnsetFirstName ensures that no value is present for FirstName, not even an explicit nil
### GetLastName

`func (o *IdentityV2) GetLastName() string`

GetLastName returns the LastName field if non-nil, zero value otherwise.

### GetLastNameOk

`func (o *IdentityV2) GetLastNameOk() (*string, bool)`

GetLastNameOk returns a tuple with the LastName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastName

`func (o *IdentityV2) SetLastName(v string)`

SetLastName sets LastName field to given value.

### HasLastName

`func (o *IdentityV2) HasLastName() bool`

HasLastName returns a boolean if a field has been set.

### SetLastNameNil

`func (o *IdentityV2) SetLastNameNil(b bool)`

 SetLastNameNil sets the value for LastName to be an explicit nil

### UnsetLastName
`func (o *IdentityV2) UnsetLastName()`

UnsetLastName ensures that no value is present for LastName, not even an explicit nil
### GetDisplayName

`func (o *IdentityV2) GetDisplayName() string`

GetDisplayName returns the DisplayName field if non-nil, zero value otherwise.

### GetDisplayNameOk

`func (o *IdentityV2) GetDisplayNameOk() (*string, bool)`

GetDisplayNameOk returns a tuple with the DisplayName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisplayName

`func (o *IdentityV2) SetDisplayName(v string)`

SetDisplayName sets DisplayName field to given value.

### HasDisplayName

`func (o *IdentityV2) HasDisplayName() bool`

HasDisplayName returns a boolean if a field has been set.

### SetDisplayNameNil

`func (o *IdentityV2) SetDisplayNameNil(b bool)`

 SetDisplayNameNil sets the value for DisplayName to be an explicit nil

### UnsetDisplayName
`func (o *IdentityV2) UnsetDisplayName()`

UnsetDisplayName ensures that no value is present for DisplayName, not even an explicit nil
### GetEmail

`func (o *IdentityV2) GetEmail() string`

GetEmail returns the Email field if non-nil, zero value otherwise.

### GetEmailOk

`func (o *IdentityV2) GetEmailOk() (*string, bool)`

GetEmailOk returns a tuple with the Email field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmail

`func (o *IdentityV2) SetEmail(v string)`

SetEmail sets Email field to given value.

### HasEmail

`func (o *IdentityV2) HasEmail() bool`

HasEmail returns a boolean if a field has been set.

### SetEmailNil

`func (o *IdentityV2) SetEmailNil(b bool)`

 SetEmailNil sets the value for Email to be an explicit nil

### UnsetEmail
`func (o *IdentityV2) UnsetEmail()`

UnsetEmail ensures that no value is present for Email, not even an explicit nil
### GetPhone

`func (o *IdentityV2) GetPhone() string`

GetPhone returns the Phone field if non-nil, zero value otherwise.

### GetPhoneOk

`func (o *IdentityV2) GetPhoneOk() (*string, bool)`

GetPhoneOk returns a tuple with the Phone field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPhone

`func (o *IdentityV2) SetPhone(v string)`

SetPhone sets Phone field to given value.

### HasPhone

`func (o *IdentityV2) HasPhone() bool`

HasPhone returns a boolean if a field has been set.

### SetPhoneNil

`func (o *IdentityV2) SetPhoneNil(b bool)`

 SetPhoneNil sets the value for Phone to be an explicit nil

### UnsetPhone
`func (o *IdentityV2) UnsetPhone()`

UnsetPhone ensures that no value is present for Phone, not even an explicit nil
### GetStatus

`func (o *IdentityV2) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *IdentityV2) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *IdentityV2) SetStatus(v string)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *IdentityV2) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### SetStatusNil

`func (o *IdentityV2) SetStatusNil(b bool)`

 SetStatusNil sets the value for Status to be an explicit nil

### UnsetStatus
`func (o *IdentityV2) UnsetStatus()`

UnsetStatus ensures that no value is present for Status, not even an explicit nil
### GetEmployeeNumber

`func (o *IdentityV2) GetEmployeeNumber() string`

GetEmployeeNumber returns the EmployeeNumber field if non-nil, zero value otherwise.

### GetEmployeeNumberOk

`func (o *IdentityV2) GetEmployeeNumberOk() (*string, bool)`

GetEmployeeNumberOk returns a tuple with the EmployeeNumber field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEmployeeNumber

`func (o *IdentityV2) SetEmployeeNumber(v string)`

SetEmployeeNumber sets EmployeeNumber field to given value.

### HasEmployeeNumber

`func (o *IdentityV2) HasEmployeeNumber() bool`

HasEmployeeNumber returns a boolean if a field has been set.

### SetEmployeeNumberNil

`func (o *IdentityV2) SetEmployeeNumberNil(b bool)`

 SetEmployeeNumberNil sets the value for EmployeeNumber to be an explicit nil

### UnsetEmployeeNumber
`func (o *IdentityV2) UnsetEmployeeNumber()`

UnsetEmployeeNumber ensures that no value is present for EmployeeNumber, not even an explicit nil
### GetAccessCount

`func (o *IdentityV2) GetAccessCount() int32`

GetAccessCount returns the AccessCount field if non-nil, zero value otherwise.

### GetAccessCountOk

`func (o *IdentityV2) GetAccessCountOk() (*int32, bool)`

GetAccessCountOk returns a tuple with the AccessCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessCount

`func (o *IdentityV2) SetAccessCount(v int32)`

SetAccessCount sets AccessCount field to given value.

### HasAccessCount

`func (o *IdentityV2) HasAccessCount() bool`

HasAccessCount returns a boolean if a field has been set.

### SetAccessCountNil

`func (o *IdentityV2) SetAccessCountNil(b bool)`

 SetAccessCountNil sets the value for AccessCount to be an explicit nil

### UnsetAccessCount
`func (o *IdentityV2) UnsetAccessCount()`

UnsetAccessCount ensures that no value is present for AccessCount, not even an explicit nil
### GetEntitlementCount

`func (o *IdentityV2) GetEntitlementCount() int32`

GetEntitlementCount returns the EntitlementCount field if non-nil, zero value otherwise.

### GetEntitlementCountOk

`func (o *IdentityV2) GetEntitlementCountOk() (*int32, bool)`

GetEntitlementCountOk returns a tuple with the EntitlementCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEntitlementCount

`func (o *IdentityV2) SetEntitlementCount(v int32)`

SetEntitlementCount sets EntitlementCount field to given value.

### HasEntitlementCount

`func (o *IdentityV2) HasEntitlementCount() bool`

HasEntitlementCount returns a boolean if a field has been set.

### SetEntitlementCountNil

`func (o *IdentityV2) SetEntitlementCountNil(b bool)`

 SetEntitlementCountNil sets the value for EntitlementCount to be an explicit nil

### UnsetEntitlementCount
`func (o *IdentityV2) UnsetEntitlementCount()`

UnsetEntitlementCount ensures that no value is present for EntitlementCount, not even an explicit nil
### GetTagsCount

`func (o *IdentityV2) GetTagsCount() int32`

GetTagsCount returns the TagsCount field if non-nil, zero value otherwise.

### GetTagsCountOk

`func (o *IdentityV2) GetTagsCountOk() (*int32, bool)`

GetTagsCountOk returns a tuple with the TagsCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTagsCount

`func (o *IdentityV2) SetTagsCount(v int32)`

SetTagsCount sets TagsCount field to given value.

### HasTagsCount

`func (o *IdentityV2) HasTagsCount() bool`

HasTagsCount returns a boolean if a field has been set.

### SetTagsCountNil

`func (o *IdentityV2) SetTagsCountNil(b bool)`

 SetTagsCountNil sets the value for TagsCount to be an explicit nil

### UnsetTagsCount
`func (o *IdentityV2) UnsetTagsCount()`

UnsetTagsCount ensures that no value is present for TagsCount, not even an explicit nil
### GetRoleCount

`func (o *IdentityV2) GetRoleCount() int32`

GetRoleCount returns the RoleCount field if non-nil, zero value otherwise.

### GetRoleCountOk

`func (o *IdentityV2) GetRoleCountOk() (*int32, bool)`

GetRoleCountOk returns a tuple with the RoleCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRoleCount

`func (o *IdentityV2) SetRoleCount(v int32)`

SetRoleCount sets RoleCount field to given value.

### HasRoleCount

`func (o *IdentityV2) HasRoleCount() bool`

HasRoleCount returns a boolean if a field has been set.

### SetRoleCountNil

`func (o *IdentityV2) SetRoleCountNil(b bool)`

 SetRoleCountNil sets the value for RoleCount to be an explicit nil

### UnsetRoleCount
`func (o *IdentityV2) UnsetRoleCount()`

UnsetRoleCount ensures that no value is present for RoleCount, not even an explicit nil
### GetAccountCount

`func (o *IdentityV2) GetAccountCount() int32`

GetAccountCount returns the AccountCount field if non-nil, zero value otherwise.

### GetAccountCountOk

`func (o *IdentityV2) GetAccountCountOk() (*int32, bool)`

GetAccountCountOk returns a tuple with the AccountCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccountCount

`func (o *IdentityV2) SetAccountCount(v int32)`

SetAccountCount sets AccountCount field to given value.

### HasAccountCount

`func (o *IdentityV2) HasAccountCount() bool`

HasAccountCount returns a boolean if a field has been set.

### SetAccountCountNil

`func (o *IdentityV2) SetAccountCountNil(b bool)`

 SetAccountCountNil sets the value for AccountCount to be an explicit nil

### UnsetAccountCount
`func (o *IdentityV2) UnsetAccountCount()`

UnsetAccountCount ensures that no value is present for AccountCount, not even an explicit nil
### GetAccessProfileCount

`func (o *IdentityV2) GetAccessProfileCount() int32`

GetAccessProfileCount returns the AccessProfileCount field if non-nil, zero value otherwise.

### GetAccessProfileCountOk

`func (o *IdentityV2) GetAccessProfileCountOk() (*int32, bool)`

GetAccessProfileCountOk returns a tuple with the AccessProfileCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccessProfileCount

`func (o *IdentityV2) SetAccessProfileCount(v int32)`

SetAccessProfileCount sets AccessProfileCount field to given value.

### HasAccessProfileCount

`func (o *IdentityV2) HasAccessProfileCount() bool`

HasAccessProfileCount returns a boolean if a field has been set.

### SetAccessProfileCountNil

`func (o *IdentityV2) SetAccessProfileCountNil(b bool)`

 SetAccessProfileCountNil sets the value for AccessProfileCount to be an explicit nil

### UnsetAccessProfileCount
`func (o *IdentityV2) UnsetAccessProfileCount()`

UnsetAccessProfileCount ensures that no value is present for AccessProfileCount, not even an explicit nil
### GetIdentityProfile

`func (o *IdentityV2) GetIdentityProfile() IdentityV2IdentityProfile`

GetIdentityProfile returns the IdentityProfile field if non-nil, zero value otherwise.

### GetIdentityProfileOk

`func (o *IdentityV2) GetIdentityProfileOk() (*IdentityV2IdentityProfile, bool)`

GetIdentityProfileOk returns a tuple with the IdentityProfile field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentityProfile

`func (o *IdentityV2) SetIdentityProfile(v IdentityV2IdentityProfile)`

SetIdentityProfile sets IdentityProfile field to given value.

### HasIdentityProfile

`func (o *IdentityV2) HasIdentityProfile() bool`

HasIdentityProfile returns a boolean if a field has been set.

### SetIdentityProfileNil

`func (o *IdentityV2) SetIdentityProfileNil(b bool)`

 SetIdentityProfileNil sets the value for IdentityProfile to be an explicit nil

### UnsetIdentityProfile
`func (o *IdentityV2) UnsetIdentityProfile()`

UnsetIdentityProfile ensures that no value is present for IdentityProfile, not even an explicit nil
### GetSource

`func (o *IdentityV2) GetSource() IdentityV2Source`

GetSource returns the Source field if non-nil, zero value otherwise.

### GetSourceOk

`func (o *IdentityV2) GetSourceOk() (*IdentityV2Source, bool)`

GetSourceOk returns a tuple with the Source field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSource

`func (o *IdentityV2) SetSource(v IdentityV2Source)`

SetSource sets Source field to given value.

### HasSource

`func (o *IdentityV2) HasSource() bool`

HasSource returns a boolean if a field has been set.

### SetSourceNil

`func (o *IdentityV2) SetSourceNil(b bool)`

 SetSourceNil sets the value for Source to be an explicit nil

### UnsetSource
`func (o *IdentityV2) UnsetSource()`

UnsetSource ensures that no value is present for Source, not even an explicit nil
### GetOwns

`func (o *IdentityV2) GetOwns() map[string]interface{}`

GetOwns returns the Owns field if non-nil, zero value otherwise.

### GetOwnsOk

`func (o *IdentityV2) GetOwnsOk() (*map[string]interface{}, bool)`

GetOwnsOk returns a tuple with the Owns field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwns

`func (o *IdentityV2) SetOwns(v map[string]interface{})`

SetOwns sets Owns field to given value.

### HasOwns

`func (o *IdentityV2) HasOwns() bool`

HasOwns returns a boolean if a field has been set.

### SetOwnsNil

`func (o *IdentityV2) SetOwnsNil(b bool)`

 SetOwnsNil sets the value for Owns to be an explicit nil

### UnsetOwns
`func (o *IdentityV2) UnsetOwns()`

UnsetOwns ensures that no value is present for Owns, not even an explicit nil
### GetAttributes

`func (o *IdentityV2) GetAttributes() map[string]interface{}`

GetAttributes returns the Attributes field if non-nil, zero value otherwise.

### GetAttributesOk

`func (o *IdentityV2) GetAttributesOk() (*map[string]interface{}, bool)`

GetAttributesOk returns a tuple with the Attributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributes

`func (o *IdentityV2) SetAttributes(v map[string]interface{})`

SetAttributes sets Attributes field to given value.

### HasAttributes

`func (o *IdentityV2) HasAttributes() bool`

HasAttributes returns a boolean if a field has been set.

### SetAttributesNil

`func (o *IdentityV2) SetAttributesNil(b bool)`

 SetAttributesNil sets the value for Attributes to be an explicit nil

### UnsetAttributes
`func (o *IdentityV2) UnsetAttributes()`

UnsetAttributes ensures that no value is present for Attributes, not even an explicit nil
### GetTags

`func (o *IdentityV2) GetTags() []string`

GetTags returns the Tags field if non-nil, zero value otherwise.

### GetTagsOk

`func (o *IdentityV2) GetTagsOk() (*[]string, bool)`

GetTagsOk returns a tuple with the Tags field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTags

`func (o *IdentityV2) SetTags(v []string)`

SetTags sets Tags field to given value.

### HasTags

`func (o *IdentityV2) HasTags() bool`

HasTags returns a boolean if a field has been set.

### SetTagsNil

`func (o *IdentityV2) SetTagsNil(b bool)`

 SetTagsNil sets the value for Tags to be an explicit nil

### UnsetTags
`func (o *IdentityV2) UnsetTags()`

UnsetTags ensures that no value is present for Tags, not even an explicit nil
### GetPod

`func (o *IdentityV2) GetPod() string`

GetPod returns the Pod field if non-nil, zero value otherwise.

### GetPodOk

`func (o *IdentityV2) GetPodOk() (*string, bool)`

GetPodOk returns a tuple with the Pod field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPod

`func (o *IdentityV2) SetPod(v string)`

SetPod sets Pod field to given value.

### HasPod

`func (o *IdentityV2) HasPod() bool`

HasPod returns a boolean if a field has been set.

### SetPodNil

`func (o *IdentityV2) SetPodNil(b bool)`

 SetPodNil sets the value for Pod to be an explicit nil

### UnsetPod
`func (o *IdentityV2) UnsetPod()`

UnsetPod ensures that no value is present for Pod, not even an explicit nil
### GetOrg

`func (o *IdentityV2) GetOrg() string`

GetOrg returns the Org field if non-nil, zero value otherwise.

### GetOrgOk

`func (o *IdentityV2) GetOrgOk() (*string, bool)`

GetOrgOk returns a tuple with the Org field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOrg

`func (o *IdentityV2) SetOrg(v string)`

SetOrg sets Org field to given value.

### HasOrg

`func (o *IdentityV2) HasOrg() bool`

HasOrg returns a boolean if a field has been set.

### SetOrgNil

`func (o *IdentityV2) SetOrgNil(b bool)`

 SetOrgNil sets the value for Org to be an explicit nil

### UnsetOrg
`func (o *IdentityV2) UnsetOrg()`

UnsetOrg ensures that no value is present for Org, not even an explicit nil
### GetVisibleSegments

`func (o *IdentityV2) GetVisibleSegments() []string`

GetVisibleSegments returns the VisibleSegments field if non-nil, zero value otherwise.

### GetVisibleSegmentsOk

`func (o *IdentityV2) GetVisibleSegmentsOk() (*[]string, bool)`

GetVisibleSegmentsOk returns a tuple with the VisibleSegments field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVisibleSegments

`func (o *IdentityV2) SetVisibleSegments(v []string)`

SetVisibleSegments sets VisibleSegments field to given value.

### HasVisibleSegments

`func (o *IdentityV2) HasVisibleSegments() bool`

HasVisibleSegments returns a boolean if a field has been set.

### SetVisibleSegmentsNil

`func (o *IdentityV2) SetVisibleSegmentsNil(b bool)`

 SetVisibleSegmentsNil sets the value for VisibleSegments to be an explicit nil

### UnsetVisibleSegments
`func (o *IdentityV2) UnsetVisibleSegments()`

UnsetVisibleSegments ensures that no value is present for VisibleSegments, not even an explicit nil
### GetAccess

`func (o *IdentityV2) GetAccess() []map[string]interface{}`

GetAccess returns the Access field if non-nil, zero value otherwise.

### GetAccessOk

`func (o *IdentityV2) GetAccessOk() (*[]map[string]interface{}, bool)`

GetAccessOk returns a tuple with the Access field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccess

`func (o *IdentityV2) SetAccess(v []map[string]interface{})`

SetAccess sets Access field to given value.

### HasAccess

`func (o *IdentityV2) HasAccess() bool`

HasAccess returns a boolean if a field has been set.

### SetAccessNil

`func (o *IdentityV2) SetAccessNil(b bool)`

 SetAccessNil sets the value for Access to be an explicit nil

### UnsetAccess
`func (o *IdentityV2) UnsetAccess()`

UnsetAccess ensures that no value is present for Access, not even an explicit nil
### GetAccounts

`func (o *IdentityV2) GetAccounts() []map[string]interface{}`

GetAccounts returns the Accounts field if non-nil, zero value otherwise.

### GetAccountsOk

`func (o *IdentityV2) GetAccountsOk() (*[]map[string]interface{}, bool)`

GetAccountsOk returns a tuple with the Accounts field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAccounts

`func (o *IdentityV2) SetAccounts(v []map[string]interface{})`

SetAccounts sets Accounts field to given value.

### HasAccounts

`func (o *IdentityV2) HasAccounts() bool`

HasAccounts returns a boolean if a field has been set.

### SetAccountsNil

`func (o *IdentityV2) SetAccountsNil(b bool)`

 SetAccountsNil sets the value for Accounts to be an explicit nil

### UnsetAccounts
`func (o *IdentityV2) UnsetAccounts()`

UnsetAccounts ensures that no value is present for Accounts, not even an explicit nil
### GetApps

`func (o *IdentityV2) GetApps() []map[string]interface{}`

GetApps returns the Apps field if non-nil, zero value otherwise.

### GetAppsOk

`func (o *IdentityV2) GetAppsOk() (*[]map[string]interface{}, bool)`

GetAppsOk returns a tuple with the Apps field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApps

`func (o *IdentityV2) SetApps(v []map[string]interface{})`

SetApps sets Apps field to given value.

### HasApps

`func (o *IdentityV2) HasApps() bool`

HasApps returns a boolean if a field has been set.

### SetAppsNil

`func (o *IdentityV2) SetAppsNil(b bool)`

 SetAppsNil sets the value for Apps to be an explicit nil

### UnsetApps
`func (o *IdentityV2) UnsetApps()`

UnsetApps ensures that no value is present for Apps, not even an explicit nil

