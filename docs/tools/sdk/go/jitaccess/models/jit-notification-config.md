# JITNotificationConfig

# JITNotificationConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Notification configuration id. | 
**Type** | **string** | Record type stored on the notification config. New rows use notification. | 
**SubType** | **string** | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. The service also persists other strings.  | 
**SendTo** | **[]string** | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Unknown values are stored and ignored when mail is sent.  | 
**Identities** | Pointer to **[]string** | Identity ids used when sendTo contains identity. | [optional] 
**GovernanceGroups** | Pointer to **[]string** | Governance group ids used when sendTo contains governanceGroup. | [optional] 
**Enabled** | Pointer to **bool** | Send toggle. Explicit false suppresses the notification. True means the notification is sent. A stored row with no value is returned as true.  | [optional] [default to true]
**CreatedAt** | Pointer to **NullableTime** | Time the row was created (ISO-8601). | [optional] 
**UpdatedAt** | Pointer to **NullableTime** | Time the row was last updated (ISO-8601). | [optional] 

## Methods

### NewJITNotificationConfig

`func NewJITNotificationConfig(id string, type_ string, subType string, sendTo []*string, ) *JITNotificationConfig`

NewJITNotificationConfig instantiates a new JITNotificationConfig object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITNotificationConfigWithDefaults

`func NewJITNotificationConfigWithDefaults() *JITNotificationConfig`

NewJITNotificationConfigWithDefaults instantiates a new JITNotificationConfig object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *JITNotificationConfig) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *JITNotificationConfig) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *JITNotificationConfig) SetId(v string)`

SetId sets Id field to given value.


### GetType

`func (o *JITNotificationConfig) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *JITNotificationConfig) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *JITNotificationConfig) SetType(v string)`

SetType sets Type field to given value.


### GetSubType

`func (o *JITNotificationConfig) GetSubType() string`

GetSubType returns the SubType field if non-nil, zero value otherwise.

### GetSubTypeOk

`func (o *JITNotificationConfig) GetSubTypeOk() (*string, bool)`

GetSubTypeOk returns a tuple with the SubType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubType

`func (o *JITNotificationConfig) SetSubType(v string)`

SetSubType sets SubType field to given value.


### GetSendTo

`func (o *JITNotificationConfig) GetSendTo() []*string`

GetSendTo returns the SendTo field if non-nil, zero value otherwise.

### GetSendToOk

`func (o *JITNotificationConfig) GetSendToOk() (*[]*string, bool)`

GetSendToOk returns a tuple with the SendTo field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSendTo

`func (o *JITNotificationConfig) SetSendTo(v []*string)`

SetSendTo sets SendTo field to given value.


### GetIdentities

`func (o *JITNotificationConfig) GetIdentities() []*string`

GetIdentities returns the Identities field if non-nil, zero value otherwise.

### GetIdentitiesOk

`func (o *JITNotificationConfig) GetIdentitiesOk() (*[]*string, bool)`

GetIdentitiesOk returns a tuple with the Identities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentities

`func (o *JITNotificationConfig) SetIdentities(v []*string)`

SetIdentities sets Identities field to given value.

### HasIdentities

`func (o *JITNotificationConfig) HasIdentities() bool`

HasIdentities returns a boolean if a field has been set.

### SetIdentitiesNil

`func (o *JITNotificationConfig) SetIdentitiesNil(b bool)`

 SetIdentitiesNil sets the value for Identities to be an explicit nil

### UnsetIdentities
`func (o *JITNotificationConfig) UnsetIdentities()`

UnsetIdentities ensures that no value is present for Identities, not even an explicit nil
### GetGovernanceGroups

`func (o *JITNotificationConfig) GetGovernanceGroups() []*string`

GetGovernanceGroups returns the GovernanceGroups field if non-nil, zero value otherwise.

### GetGovernanceGroupsOk

`func (o *JITNotificationConfig) GetGovernanceGroupsOk() (*[]*string, bool)`

GetGovernanceGroupsOk returns a tuple with the GovernanceGroups field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGovernanceGroups

`func (o *JITNotificationConfig) SetGovernanceGroups(v []*string)`

SetGovernanceGroups sets GovernanceGroups field to given value.

### HasGovernanceGroups

`func (o *JITNotificationConfig) HasGovernanceGroups() bool`

HasGovernanceGroups returns a boolean if a field has been set.

### SetGovernanceGroupsNil

`func (o *JITNotificationConfig) SetGovernanceGroupsNil(b bool)`

 SetGovernanceGroupsNil sets the value for GovernanceGroups to be an explicit nil

### UnsetGovernanceGroups
`func (o *JITNotificationConfig) UnsetGovernanceGroups()`

UnsetGovernanceGroups ensures that no value is present for GovernanceGroups, not even an explicit nil
### GetEnabled

`func (o *JITNotificationConfig) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *JITNotificationConfig) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *JITNotificationConfig) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *JITNotificationConfig) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.

### GetCreatedAt

`func (o *JITNotificationConfig) GetCreatedAt() SailPointTime`

GetCreatedAt returns the CreatedAt field if non-nil, zero value otherwise.

### GetCreatedAtOk

`func (o *JITNotificationConfig) GetCreatedAtOk() (*SailPointTime, bool)`

GetCreatedAtOk returns a tuple with the CreatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedAt

`func (o *JITNotificationConfig) SetCreatedAt(v SailPointTime)`

SetCreatedAt sets CreatedAt field to given value.

### HasCreatedAt

`func (o *JITNotificationConfig) HasCreatedAt() bool`

HasCreatedAt returns a boolean if a field has been set.

### SetCreatedAtNil

`func (o *JITNotificationConfig) SetCreatedAtNil(b bool)`

 SetCreatedAtNil sets the value for CreatedAt to be an explicit nil

### UnsetCreatedAt
`func (o *JITNotificationConfig) UnsetCreatedAt()`

UnsetCreatedAt ensures that no value is present for CreatedAt, not even an explicit nil
### GetUpdatedAt

`func (o *JITNotificationConfig) GetUpdatedAt() SailPointTime`

GetUpdatedAt returns the UpdatedAt field if non-nil, zero value otherwise.

### GetUpdatedAtOk

`func (o *JITNotificationConfig) GetUpdatedAtOk() (*SailPointTime, bool)`

GetUpdatedAtOk returns a tuple with the UpdatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdatedAt

`func (o *JITNotificationConfig) SetUpdatedAt(v SailPointTime)`

SetUpdatedAt sets UpdatedAt field to given value.

### HasUpdatedAt

`func (o *JITNotificationConfig) HasUpdatedAt() bool`

HasUpdatedAt returns a boolean if a field has been set.

### SetUpdatedAtNil

`func (o *JITNotificationConfig) SetUpdatedAtNil(b bool)`

 SetUpdatedAtNil sets the value for UpdatedAt to be an explicit nil

### UnsetUpdatedAt
`func (o *JITNotificationConfig) UnsetUpdatedAt()`

UnsetUpdatedAt ensures that no value is present for UpdatedAt, not even an explicit nil

