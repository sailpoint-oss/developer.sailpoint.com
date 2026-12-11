# JITNotificationConfigCreateRequest

# JITNotificationConfigCreateRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SubType** | Pointer to **NullableString** | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. Other strings are stored. When this field is omitted or null, the service stores JITActivationEmail.  | [optional] 
**SendTo** | Pointer to **[]string** | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Omit the field or send an empty array. The service stores an empty list.  | [optional] [default to []]
**Identities** | Pointer to **[]string** | Identity ids used when sendTo contains identity. Omitted is stored as null. | [optional] 
**GovernanceGroups** | Pointer to **[]string** | Governance group ids used when sendTo contains governanceGroup. Omitted is stored as null. | [optional] 
**Enabled** | Pointer to **bool** | Send toggle. Explicit false suppresses the notification. Omit the field to leave it active. The service stores true when the field is omitted.  | [optional] [default to true]

## Methods

### NewJITNotificationConfigCreateRequest

`func NewJITNotificationConfigCreateRequest() *JITNotificationConfigCreateRequest`

NewJITNotificationConfigCreateRequest instantiates a new JITNotificationConfigCreateRequest object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITNotificationConfigCreateRequestWithDefaults

`func NewJITNotificationConfigCreateRequestWithDefaults() *JITNotificationConfigCreateRequest`

NewJITNotificationConfigCreateRequestWithDefaults instantiates a new JITNotificationConfigCreateRequest object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetSubType

`func (o *JITNotificationConfigCreateRequest) GetSubType() string`

GetSubType returns the SubType field if non-nil, zero value otherwise.

### GetSubTypeOk

`func (o *JITNotificationConfigCreateRequest) GetSubTypeOk() (*string, bool)`

GetSubTypeOk returns a tuple with the SubType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubType

`func (o *JITNotificationConfigCreateRequest) SetSubType(v string)`

SetSubType sets SubType field to given value.

### HasSubType

`func (o *JITNotificationConfigCreateRequest) HasSubType() bool`

HasSubType returns a boolean if a field has been set.

### SetSubTypeNil

`func (o *JITNotificationConfigCreateRequest) SetSubTypeNil(b bool)`

 SetSubTypeNil sets the value for SubType to be an explicit nil

### UnsetSubType
`func (o *JITNotificationConfigCreateRequest) UnsetSubType()`

UnsetSubType ensures that no value is present for SubType, not even an explicit nil
### GetSendTo

`func (o *JITNotificationConfigCreateRequest) GetSendTo() []*string`

GetSendTo returns the SendTo field if non-nil, zero value otherwise.

### GetSendToOk

`func (o *JITNotificationConfigCreateRequest) GetSendToOk() (*[]*string, bool)`

GetSendToOk returns a tuple with the SendTo field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSendTo

`func (o *JITNotificationConfigCreateRequest) SetSendTo(v []*string)`

SetSendTo sets SendTo field to given value.

### HasSendTo

`func (o *JITNotificationConfigCreateRequest) HasSendTo() bool`

HasSendTo returns a boolean if a field has been set.

### GetIdentities

`func (o *JITNotificationConfigCreateRequest) GetIdentities() []*string`

GetIdentities returns the Identities field if non-nil, zero value otherwise.

### GetIdentitiesOk

`func (o *JITNotificationConfigCreateRequest) GetIdentitiesOk() (*[]*string, bool)`

GetIdentitiesOk returns a tuple with the Identities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIdentities

`func (o *JITNotificationConfigCreateRequest) SetIdentities(v []*string)`

SetIdentities sets Identities field to given value.

### HasIdentities

`func (o *JITNotificationConfigCreateRequest) HasIdentities() bool`

HasIdentities returns a boolean if a field has been set.

### SetIdentitiesNil

`func (o *JITNotificationConfigCreateRequest) SetIdentitiesNil(b bool)`

 SetIdentitiesNil sets the value for Identities to be an explicit nil

### UnsetIdentities
`func (o *JITNotificationConfigCreateRequest) UnsetIdentities()`

UnsetIdentities ensures that no value is present for Identities, not even an explicit nil
### GetGovernanceGroups

`func (o *JITNotificationConfigCreateRequest) GetGovernanceGroups() []*string`

GetGovernanceGroups returns the GovernanceGroups field if non-nil, zero value otherwise.

### GetGovernanceGroupsOk

`func (o *JITNotificationConfigCreateRequest) GetGovernanceGroupsOk() (*[]*string, bool)`

GetGovernanceGroupsOk returns a tuple with the GovernanceGroups field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGovernanceGroups

`func (o *JITNotificationConfigCreateRequest) SetGovernanceGroups(v []*string)`

SetGovernanceGroups sets GovernanceGroups field to given value.

### HasGovernanceGroups

`func (o *JITNotificationConfigCreateRequest) HasGovernanceGroups() bool`

HasGovernanceGroups returns a boolean if a field has been set.

### SetGovernanceGroupsNil

`func (o *JITNotificationConfigCreateRequest) SetGovernanceGroupsNil(b bool)`

 SetGovernanceGroupsNil sets the value for GovernanceGroups to be an explicit nil

### UnsetGovernanceGroups
`func (o *JITNotificationConfigCreateRequest) UnsetGovernanceGroups()`

UnsetGovernanceGroups ensures that no value is present for GovernanceGroups, not even an explicit nil
### GetEnabled

`func (o *JITNotificationConfigCreateRequest) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *JITNotificationConfigCreateRequest) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *JITNotificationConfigCreateRequest) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.

### HasEnabled

`func (o *JITNotificationConfigCreateRequest) HasEnabled() bool`

HasEnabled returns a boolean if a field has been set.


