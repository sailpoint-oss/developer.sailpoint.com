# ManagedClientHealthIndicatorsBody

# ManagedClientHealthIndicatorsBody

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AlertKey** | Pointer to **NullableString** | Health indicator alert key | [optional] [readonly] 
**Id** | **NullableString** | Unique identifier for the health report | 
**ClusterId** | **NullableString** | Cluster ID the health report belongs to | 
**ApiUser** | **NullableString** | API user ID sending the health data | 
**CcgEtag** | Pointer to **NullableString** | ETag value for CCG version control | [optional] 
**CcgPin** | Pointer to **NullableString** | PIN value for CCG validation | [optional] 
**CookbookEtag** | Pointer to **NullableString** | ETag for cookbook version | [optional] 
**Hostname** | **NullableString** | Hostname of the Managed Client | 
**InternalIp** | Pointer to **NullableString** | Internal IP address of the Managed Client | [optional] 
**LastSeen** | Pointer to **NullableString** | Epoch timestamp (in millis) when last seen | [optional] 
**SinceSeen** | Pointer to **NullableString** | Seconds since last seen | [optional] 
**SinceSeenMillis** | Pointer to **NullableString** | Milliseconds since last seen | [optional] 
**LocalDev** | Pointer to **bool** | Indicates if this is a local development instance | [optional] [default to false]
**Stacktrace** | Pointer to **NullableString** | Stacktrace associated with any error, if available | [optional] 
**State** | Pointer to **NullableString** | Optional state value from the client | [optional] 
**Status** | **string** | Status of the client at the time of report | 
**Uuid** | Pointer to **NullableString** | Optional UUID from the client | [optional] 
**Product** | **NullableString** | Product type (e.g., idn) | 
**VaVersion** | Pointer to **NullableString** | VA version installed on the client | [optional] 
**PlatformVersion** | **NullableString** | Version of the platform on which VA is running | 
**OsVersion** | **NullableString** | Operating system version | 
**OsType** | **NullableString** | Operating system type | 
**Hypervisor** | **NullableString** | Virtualization platform used | 
**ConsolidatedHealthIndicatorsStatus** | **NullableString** | Consolidated health indicator status. Null when the client has reported no health indicators. | 
**LastNotifiedCcgVersion** | Pointer to **NullableString** | The last CCG version for which notification was sent | [optional] 
**DeployedProcesses** | Pointer to **[]DeployedProcess** | Information about deployed processes. Null when the client has reported none. | [optional] 
**HealthIndicators** | **NullableManagedClientHealthIndicatorsBodyHealthIndicators** |  | 

## Methods

### NewManagedClientHealthIndicatorsBody

`func NewManagedClientHealthIndicatorsBody(id NullableString, clusterId NullableString, apiUser NullableString, hostname NullableString, status string, product NullableString, platformVersion NullableString, osVersion NullableString, osType NullableString, hypervisor NullableString, consolidatedHealthIndicatorsStatus NullableString, healthIndicators NullableManagedClientHealthIndicatorsBodyHealthIndicators, ) *ManagedClientHealthIndicatorsBody`

NewManagedClientHealthIndicatorsBody instantiates a new ManagedClientHealthIndicatorsBody object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewManagedClientHealthIndicatorsBodyWithDefaults

`func NewManagedClientHealthIndicatorsBodyWithDefaults() *ManagedClientHealthIndicatorsBody`

NewManagedClientHealthIndicatorsBodyWithDefaults instantiates a new ManagedClientHealthIndicatorsBody object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAlertKey

`func (o *ManagedClientHealthIndicatorsBody) GetAlertKey() string`

GetAlertKey returns the AlertKey field if non-nil, zero value otherwise.

### GetAlertKeyOk

`func (o *ManagedClientHealthIndicatorsBody) GetAlertKeyOk() (*string, bool)`

GetAlertKeyOk returns a tuple with the AlertKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAlertKey

`func (o *ManagedClientHealthIndicatorsBody) SetAlertKey(v string)`

SetAlertKey sets AlertKey field to given value.

### HasAlertKey

`func (o *ManagedClientHealthIndicatorsBody) HasAlertKey() bool`

HasAlertKey returns a boolean if a field has been set.

### SetAlertKeyNil

`func (o *ManagedClientHealthIndicatorsBody) SetAlertKeyNil(b bool)`

 SetAlertKeyNil sets the value for AlertKey to be an explicit nil

### UnsetAlertKey
`func (o *ManagedClientHealthIndicatorsBody) UnsetAlertKey()`

UnsetAlertKey ensures that no value is present for AlertKey, not even an explicit nil
### GetId

`func (o *ManagedClientHealthIndicatorsBody) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ManagedClientHealthIndicatorsBody) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ManagedClientHealthIndicatorsBody) SetId(v string)`

SetId sets Id field to given value.


### SetIdNil

`func (o *ManagedClientHealthIndicatorsBody) SetIdNil(b bool)`

 SetIdNil sets the value for Id to be an explicit nil

### UnsetId
`func (o *ManagedClientHealthIndicatorsBody) UnsetId()`

UnsetId ensures that no value is present for Id, not even an explicit nil
### GetClusterId

`func (o *ManagedClientHealthIndicatorsBody) GetClusterId() string`

GetClusterId returns the ClusterId field if non-nil, zero value otherwise.

### GetClusterIdOk

`func (o *ManagedClientHealthIndicatorsBody) GetClusterIdOk() (*string, bool)`

GetClusterIdOk returns a tuple with the ClusterId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetClusterId

`func (o *ManagedClientHealthIndicatorsBody) SetClusterId(v string)`

SetClusterId sets ClusterId field to given value.


### SetClusterIdNil

`func (o *ManagedClientHealthIndicatorsBody) SetClusterIdNil(b bool)`

 SetClusterIdNil sets the value for ClusterId to be an explicit nil

### UnsetClusterId
`func (o *ManagedClientHealthIndicatorsBody) UnsetClusterId()`

UnsetClusterId ensures that no value is present for ClusterId, not even an explicit nil
### GetApiUser

`func (o *ManagedClientHealthIndicatorsBody) GetApiUser() string`

GetApiUser returns the ApiUser field if non-nil, zero value otherwise.

### GetApiUserOk

`func (o *ManagedClientHealthIndicatorsBody) GetApiUserOk() (*string, bool)`

GetApiUserOk returns a tuple with the ApiUser field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApiUser

`func (o *ManagedClientHealthIndicatorsBody) SetApiUser(v string)`

SetApiUser sets ApiUser field to given value.


### SetApiUserNil

`func (o *ManagedClientHealthIndicatorsBody) SetApiUserNil(b bool)`

 SetApiUserNil sets the value for ApiUser to be an explicit nil

### UnsetApiUser
`func (o *ManagedClientHealthIndicatorsBody) UnsetApiUser()`

UnsetApiUser ensures that no value is present for ApiUser, not even an explicit nil
### GetCcgEtag

`func (o *ManagedClientHealthIndicatorsBody) GetCcgEtag() string`

GetCcgEtag returns the CcgEtag field if non-nil, zero value otherwise.

### GetCcgEtagOk

`func (o *ManagedClientHealthIndicatorsBody) GetCcgEtagOk() (*string, bool)`

GetCcgEtagOk returns a tuple with the CcgEtag field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCcgEtag

`func (o *ManagedClientHealthIndicatorsBody) SetCcgEtag(v string)`

SetCcgEtag sets CcgEtag field to given value.

### HasCcgEtag

`func (o *ManagedClientHealthIndicatorsBody) HasCcgEtag() bool`

HasCcgEtag returns a boolean if a field has been set.

### SetCcgEtagNil

`func (o *ManagedClientHealthIndicatorsBody) SetCcgEtagNil(b bool)`

 SetCcgEtagNil sets the value for CcgEtag to be an explicit nil

### UnsetCcgEtag
`func (o *ManagedClientHealthIndicatorsBody) UnsetCcgEtag()`

UnsetCcgEtag ensures that no value is present for CcgEtag, not even an explicit nil
### GetCcgPin

`func (o *ManagedClientHealthIndicatorsBody) GetCcgPin() string`

GetCcgPin returns the CcgPin field if non-nil, zero value otherwise.

### GetCcgPinOk

`func (o *ManagedClientHealthIndicatorsBody) GetCcgPinOk() (*string, bool)`

GetCcgPinOk returns a tuple with the CcgPin field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCcgPin

`func (o *ManagedClientHealthIndicatorsBody) SetCcgPin(v string)`

SetCcgPin sets CcgPin field to given value.

### HasCcgPin

`func (o *ManagedClientHealthIndicatorsBody) HasCcgPin() bool`

HasCcgPin returns a boolean if a field has been set.

### SetCcgPinNil

`func (o *ManagedClientHealthIndicatorsBody) SetCcgPinNil(b bool)`

 SetCcgPinNil sets the value for CcgPin to be an explicit nil

### UnsetCcgPin
`func (o *ManagedClientHealthIndicatorsBody) UnsetCcgPin()`

UnsetCcgPin ensures that no value is present for CcgPin, not even an explicit nil
### GetCookbookEtag

`func (o *ManagedClientHealthIndicatorsBody) GetCookbookEtag() string`

GetCookbookEtag returns the CookbookEtag field if non-nil, zero value otherwise.

### GetCookbookEtagOk

`func (o *ManagedClientHealthIndicatorsBody) GetCookbookEtagOk() (*string, bool)`

GetCookbookEtagOk returns a tuple with the CookbookEtag field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCookbookEtag

`func (o *ManagedClientHealthIndicatorsBody) SetCookbookEtag(v string)`

SetCookbookEtag sets CookbookEtag field to given value.

### HasCookbookEtag

`func (o *ManagedClientHealthIndicatorsBody) HasCookbookEtag() bool`

HasCookbookEtag returns a boolean if a field has been set.

### SetCookbookEtagNil

`func (o *ManagedClientHealthIndicatorsBody) SetCookbookEtagNil(b bool)`

 SetCookbookEtagNil sets the value for CookbookEtag to be an explicit nil

### UnsetCookbookEtag
`func (o *ManagedClientHealthIndicatorsBody) UnsetCookbookEtag()`

UnsetCookbookEtag ensures that no value is present for CookbookEtag, not even an explicit nil
### GetHostname

`func (o *ManagedClientHealthIndicatorsBody) GetHostname() string`

GetHostname returns the Hostname field if non-nil, zero value otherwise.

### GetHostnameOk

`func (o *ManagedClientHealthIndicatorsBody) GetHostnameOk() (*string, bool)`

GetHostnameOk returns a tuple with the Hostname field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHostname

`func (o *ManagedClientHealthIndicatorsBody) SetHostname(v string)`

SetHostname sets Hostname field to given value.


### SetHostnameNil

`func (o *ManagedClientHealthIndicatorsBody) SetHostnameNil(b bool)`

 SetHostnameNil sets the value for Hostname to be an explicit nil

### UnsetHostname
`func (o *ManagedClientHealthIndicatorsBody) UnsetHostname()`

UnsetHostname ensures that no value is present for Hostname, not even an explicit nil
### GetInternalIp

`func (o *ManagedClientHealthIndicatorsBody) GetInternalIp() string`

GetInternalIp returns the InternalIp field if non-nil, zero value otherwise.

### GetInternalIpOk

`func (o *ManagedClientHealthIndicatorsBody) GetInternalIpOk() (*string, bool)`

GetInternalIpOk returns a tuple with the InternalIp field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalIp

`func (o *ManagedClientHealthIndicatorsBody) SetInternalIp(v string)`

SetInternalIp sets InternalIp field to given value.

### HasInternalIp

`func (o *ManagedClientHealthIndicatorsBody) HasInternalIp() bool`

HasInternalIp returns a boolean if a field has been set.

### SetInternalIpNil

`func (o *ManagedClientHealthIndicatorsBody) SetInternalIpNil(b bool)`

 SetInternalIpNil sets the value for InternalIp to be an explicit nil

### UnsetInternalIp
`func (o *ManagedClientHealthIndicatorsBody) UnsetInternalIp()`

UnsetInternalIp ensures that no value is present for InternalIp, not even an explicit nil
### GetLastSeen

`func (o *ManagedClientHealthIndicatorsBody) GetLastSeen() string`

GetLastSeen returns the LastSeen field if non-nil, zero value otherwise.

### GetLastSeenOk

`func (o *ManagedClientHealthIndicatorsBody) GetLastSeenOk() (*string, bool)`

GetLastSeenOk returns a tuple with the LastSeen field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastSeen

`func (o *ManagedClientHealthIndicatorsBody) SetLastSeen(v string)`

SetLastSeen sets LastSeen field to given value.

### HasLastSeen

`func (o *ManagedClientHealthIndicatorsBody) HasLastSeen() bool`

HasLastSeen returns a boolean if a field has been set.

### SetLastSeenNil

`func (o *ManagedClientHealthIndicatorsBody) SetLastSeenNil(b bool)`

 SetLastSeenNil sets the value for LastSeen to be an explicit nil

### UnsetLastSeen
`func (o *ManagedClientHealthIndicatorsBody) UnsetLastSeen()`

UnsetLastSeen ensures that no value is present for LastSeen, not even an explicit nil
### GetSinceSeen

`func (o *ManagedClientHealthIndicatorsBody) GetSinceSeen() string`

GetSinceSeen returns the SinceSeen field if non-nil, zero value otherwise.

### GetSinceSeenOk

`func (o *ManagedClientHealthIndicatorsBody) GetSinceSeenOk() (*string, bool)`

GetSinceSeenOk returns a tuple with the SinceSeen field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSinceSeen

`func (o *ManagedClientHealthIndicatorsBody) SetSinceSeen(v string)`

SetSinceSeen sets SinceSeen field to given value.

### HasSinceSeen

`func (o *ManagedClientHealthIndicatorsBody) HasSinceSeen() bool`

HasSinceSeen returns a boolean if a field has been set.

### SetSinceSeenNil

`func (o *ManagedClientHealthIndicatorsBody) SetSinceSeenNil(b bool)`

 SetSinceSeenNil sets the value for SinceSeen to be an explicit nil

### UnsetSinceSeen
`func (o *ManagedClientHealthIndicatorsBody) UnsetSinceSeen()`

UnsetSinceSeen ensures that no value is present for SinceSeen, not even an explicit nil
### GetSinceSeenMillis

`func (o *ManagedClientHealthIndicatorsBody) GetSinceSeenMillis() string`

GetSinceSeenMillis returns the SinceSeenMillis field if non-nil, zero value otherwise.

### GetSinceSeenMillisOk

`func (o *ManagedClientHealthIndicatorsBody) GetSinceSeenMillisOk() (*string, bool)`

GetSinceSeenMillisOk returns a tuple with the SinceSeenMillis field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSinceSeenMillis

`func (o *ManagedClientHealthIndicatorsBody) SetSinceSeenMillis(v string)`

SetSinceSeenMillis sets SinceSeenMillis field to given value.

### HasSinceSeenMillis

`func (o *ManagedClientHealthIndicatorsBody) HasSinceSeenMillis() bool`

HasSinceSeenMillis returns a boolean if a field has been set.

### SetSinceSeenMillisNil

`func (o *ManagedClientHealthIndicatorsBody) SetSinceSeenMillisNil(b bool)`

 SetSinceSeenMillisNil sets the value for SinceSeenMillis to be an explicit nil

### UnsetSinceSeenMillis
`func (o *ManagedClientHealthIndicatorsBody) UnsetSinceSeenMillis()`

UnsetSinceSeenMillis ensures that no value is present for SinceSeenMillis, not even an explicit nil
### GetLocalDev

`func (o *ManagedClientHealthIndicatorsBody) GetLocalDev() bool`

GetLocalDev returns the LocalDev field if non-nil, zero value otherwise.

### GetLocalDevOk

`func (o *ManagedClientHealthIndicatorsBody) GetLocalDevOk() (*bool, bool)`

GetLocalDevOk returns a tuple with the LocalDev field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLocalDev

`func (o *ManagedClientHealthIndicatorsBody) SetLocalDev(v bool)`

SetLocalDev sets LocalDev field to given value.

### HasLocalDev

`func (o *ManagedClientHealthIndicatorsBody) HasLocalDev() bool`

HasLocalDev returns a boolean if a field has been set.

### GetStacktrace

`func (o *ManagedClientHealthIndicatorsBody) GetStacktrace() string`

GetStacktrace returns the Stacktrace field if non-nil, zero value otherwise.

### GetStacktraceOk

`func (o *ManagedClientHealthIndicatorsBody) GetStacktraceOk() (*string, bool)`

GetStacktraceOk returns a tuple with the Stacktrace field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStacktrace

`func (o *ManagedClientHealthIndicatorsBody) SetStacktrace(v string)`

SetStacktrace sets Stacktrace field to given value.

### HasStacktrace

`func (o *ManagedClientHealthIndicatorsBody) HasStacktrace() bool`

HasStacktrace returns a boolean if a field has been set.

### SetStacktraceNil

`func (o *ManagedClientHealthIndicatorsBody) SetStacktraceNil(b bool)`

 SetStacktraceNil sets the value for Stacktrace to be an explicit nil

### UnsetStacktrace
`func (o *ManagedClientHealthIndicatorsBody) UnsetStacktrace()`

UnsetStacktrace ensures that no value is present for Stacktrace, not even an explicit nil
### GetState

`func (o *ManagedClientHealthIndicatorsBody) GetState() string`

GetState returns the State field if non-nil, zero value otherwise.

### GetStateOk

`func (o *ManagedClientHealthIndicatorsBody) GetStateOk() (*string, bool)`

GetStateOk returns a tuple with the State field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetState

`func (o *ManagedClientHealthIndicatorsBody) SetState(v string)`

SetState sets State field to given value.

### HasState

`func (o *ManagedClientHealthIndicatorsBody) HasState() bool`

HasState returns a boolean if a field has been set.

### SetStateNil

`func (o *ManagedClientHealthIndicatorsBody) SetStateNil(b bool)`

 SetStateNil sets the value for State to be an explicit nil

### UnsetState
`func (o *ManagedClientHealthIndicatorsBody) UnsetState()`

UnsetState ensures that no value is present for State, not even an explicit nil
### GetStatus

`func (o *ManagedClientHealthIndicatorsBody) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ManagedClientHealthIndicatorsBody) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ManagedClientHealthIndicatorsBody) SetStatus(v string)`

SetStatus sets Status field to given value.


### GetUuid

`func (o *ManagedClientHealthIndicatorsBody) GetUuid() string`

GetUuid returns the Uuid field if non-nil, zero value otherwise.

### GetUuidOk

`func (o *ManagedClientHealthIndicatorsBody) GetUuidOk() (*string, bool)`

GetUuidOk returns a tuple with the Uuid field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUuid

`func (o *ManagedClientHealthIndicatorsBody) SetUuid(v string)`

SetUuid sets Uuid field to given value.

### HasUuid

`func (o *ManagedClientHealthIndicatorsBody) HasUuid() bool`

HasUuid returns a boolean if a field has been set.

### SetUuidNil

`func (o *ManagedClientHealthIndicatorsBody) SetUuidNil(b bool)`

 SetUuidNil sets the value for Uuid to be an explicit nil

### UnsetUuid
`func (o *ManagedClientHealthIndicatorsBody) UnsetUuid()`

UnsetUuid ensures that no value is present for Uuid, not even an explicit nil
### GetProduct

`func (o *ManagedClientHealthIndicatorsBody) GetProduct() string`

GetProduct returns the Product field if non-nil, zero value otherwise.

### GetProductOk

`func (o *ManagedClientHealthIndicatorsBody) GetProductOk() (*string, bool)`

GetProductOk returns a tuple with the Product field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProduct

`func (o *ManagedClientHealthIndicatorsBody) SetProduct(v string)`

SetProduct sets Product field to given value.


### SetProductNil

`func (o *ManagedClientHealthIndicatorsBody) SetProductNil(b bool)`

 SetProductNil sets the value for Product to be an explicit nil

### UnsetProduct
`func (o *ManagedClientHealthIndicatorsBody) UnsetProduct()`

UnsetProduct ensures that no value is present for Product, not even an explicit nil
### GetVaVersion

`func (o *ManagedClientHealthIndicatorsBody) GetVaVersion() string`

GetVaVersion returns the VaVersion field if non-nil, zero value otherwise.

### GetVaVersionOk

`func (o *ManagedClientHealthIndicatorsBody) GetVaVersionOk() (*string, bool)`

GetVaVersionOk returns a tuple with the VaVersion field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVaVersion

`func (o *ManagedClientHealthIndicatorsBody) SetVaVersion(v string)`

SetVaVersion sets VaVersion field to given value.

### HasVaVersion

`func (o *ManagedClientHealthIndicatorsBody) HasVaVersion() bool`

HasVaVersion returns a boolean if a field has been set.

### SetVaVersionNil

`func (o *ManagedClientHealthIndicatorsBody) SetVaVersionNil(b bool)`

 SetVaVersionNil sets the value for VaVersion to be an explicit nil

### UnsetVaVersion
`func (o *ManagedClientHealthIndicatorsBody) UnsetVaVersion()`

UnsetVaVersion ensures that no value is present for VaVersion, not even an explicit nil
### GetPlatformVersion

`func (o *ManagedClientHealthIndicatorsBody) GetPlatformVersion() string`

GetPlatformVersion returns the PlatformVersion field if non-nil, zero value otherwise.

### GetPlatformVersionOk

`func (o *ManagedClientHealthIndicatorsBody) GetPlatformVersionOk() (*string, bool)`

GetPlatformVersionOk returns a tuple with the PlatformVersion field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPlatformVersion

`func (o *ManagedClientHealthIndicatorsBody) SetPlatformVersion(v string)`

SetPlatformVersion sets PlatformVersion field to given value.


### SetPlatformVersionNil

`func (o *ManagedClientHealthIndicatorsBody) SetPlatformVersionNil(b bool)`

 SetPlatformVersionNil sets the value for PlatformVersion to be an explicit nil

### UnsetPlatformVersion
`func (o *ManagedClientHealthIndicatorsBody) UnsetPlatformVersion()`

UnsetPlatformVersion ensures that no value is present for PlatformVersion, not even an explicit nil
### GetOsVersion

`func (o *ManagedClientHealthIndicatorsBody) GetOsVersion() string`

GetOsVersion returns the OsVersion field if non-nil, zero value otherwise.

### GetOsVersionOk

`func (o *ManagedClientHealthIndicatorsBody) GetOsVersionOk() (*string, bool)`

GetOsVersionOk returns a tuple with the OsVersion field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOsVersion

`func (o *ManagedClientHealthIndicatorsBody) SetOsVersion(v string)`

SetOsVersion sets OsVersion field to given value.


### SetOsVersionNil

`func (o *ManagedClientHealthIndicatorsBody) SetOsVersionNil(b bool)`

 SetOsVersionNil sets the value for OsVersion to be an explicit nil

### UnsetOsVersion
`func (o *ManagedClientHealthIndicatorsBody) UnsetOsVersion()`

UnsetOsVersion ensures that no value is present for OsVersion, not even an explicit nil
### GetOsType

`func (o *ManagedClientHealthIndicatorsBody) GetOsType() string`

GetOsType returns the OsType field if non-nil, zero value otherwise.

### GetOsTypeOk

`func (o *ManagedClientHealthIndicatorsBody) GetOsTypeOk() (*string, bool)`

GetOsTypeOk returns a tuple with the OsType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOsType

`func (o *ManagedClientHealthIndicatorsBody) SetOsType(v string)`

SetOsType sets OsType field to given value.


### SetOsTypeNil

`func (o *ManagedClientHealthIndicatorsBody) SetOsTypeNil(b bool)`

 SetOsTypeNil sets the value for OsType to be an explicit nil

### UnsetOsType
`func (o *ManagedClientHealthIndicatorsBody) UnsetOsType()`

UnsetOsType ensures that no value is present for OsType, not even an explicit nil
### GetHypervisor

`func (o *ManagedClientHealthIndicatorsBody) GetHypervisor() string`

GetHypervisor returns the Hypervisor field if non-nil, zero value otherwise.

### GetHypervisorOk

`func (o *ManagedClientHealthIndicatorsBody) GetHypervisorOk() (*string, bool)`

GetHypervisorOk returns a tuple with the Hypervisor field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHypervisor

`func (o *ManagedClientHealthIndicatorsBody) SetHypervisor(v string)`

SetHypervisor sets Hypervisor field to given value.


### SetHypervisorNil

`func (o *ManagedClientHealthIndicatorsBody) SetHypervisorNil(b bool)`

 SetHypervisorNil sets the value for Hypervisor to be an explicit nil

### UnsetHypervisor
`func (o *ManagedClientHealthIndicatorsBody) UnsetHypervisor()`

UnsetHypervisor ensures that no value is present for Hypervisor, not even an explicit nil
### GetConsolidatedHealthIndicatorsStatus

`func (o *ManagedClientHealthIndicatorsBody) GetConsolidatedHealthIndicatorsStatus() string`

GetConsolidatedHealthIndicatorsStatus returns the ConsolidatedHealthIndicatorsStatus field if non-nil, zero value otherwise.

### GetConsolidatedHealthIndicatorsStatusOk

`func (o *ManagedClientHealthIndicatorsBody) GetConsolidatedHealthIndicatorsStatusOk() (*string, bool)`

GetConsolidatedHealthIndicatorsStatusOk returns a tuple with the ConsolidatedHealthIndicatorsStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConsolidatedHealthIndicatorsStatus

`func (o *ManagedClientHealthIndicatorsBody) SetConsolidatedHealthIndicatorsStatus(v string)`

SetConsolidatedHealthIndicatorsStatus sets ConsolidatedHealthIndicatorsStatus field to given value.


### SetConsolidatedHealthIndicatorsStatusNil

`func (o *ManagedClientHealthIndicatorsBody) SetConsolidatedHealthIndicatorsStatusNil(b bool)`

 SetConsolidatedHealthIndicatorsStatusNil sets the value for ConsolidatedHealthIndicatorsStatus to be an explicit nil

### UnsetConsolidatedHealthIndicatorsStatus
`func (o *ManagedClientHealthIndicatorsBody) UnsetConsolidatedHealthIndicatorsStatus()`

UnsetConsolidatedHealthIndicatorsStatus ensures that no value is present for ConsolidatedHealthIndicatorsStatus, not even an explicit nil
### GetLastNotifiedCcgVersion

`func (o *ManagedClientHealthIndicatorsBody) GetLastNotifiedCcgVersion() string`

GetLastNotifiedCcgVersion returns the LastNotifiedCcgVersion field if non-nil, zero value otherwise.

### GetLastNotifiedCcgVersionOk

`func (o *ManagedClientHealthIndicatorsBody) GetLastNotifiedCcgVersionOk() (*string, bool)`

GetLastNotifiedCcgVersionOk returns a tuple with the LastNotifiedCcgVersion field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLastNotifiedCcgVersion

`func (o *ManagedClientHealthIndicatorsBody) SetLastNotifiedCcgVersion(v string)`

SetLastNotifiedCcgVersion sets LastNotifiedCcgVersion field to given value.

### HasLastNotifiedCcgVersion

`func (o *ManagedClientHealthIndicatorsBody) HasLastNotifiedCcgVersion() bool`

HasLastNotifiedCcgVersion returns a boolean if a field has been set.

### SetLastNotifiedCcgVersionNil

`func (o *ManagedClientHealthIndicatorsBody) SetLastNotifiedCcgVersionNil(b bool)`

 SetLastNotifiedCcgVersionNil sets the value for LastNotifiedCcgVersion to be an explicit nil

### UnsetLastNotifiedCcgVersion
`func (o *ManagedClientHealthIndicatorsBody) UnsetLastNotifiedCcgVersion()`

UnsetLastNotifiedCcgVersion ensures that no value is present for LastNotifiedCcgVersion, not even an explicit nil
### GetDeployedProcesses

`func (o *ManagedClientHealthIndicatorsBody) GetDeployedProcesses() []DeployedProcess`

GetDeployedProcesses returns the DeployedProcesses field if non-nil, zero value otherwise.

### GetDeployedProcessesOk

`func (o *ManagedClientHealthIndicatorsBody) GetDeployedProcessesOk() (*[]DeployedProcess, bool)`

GetDeployedProcessesOk returns a tuple with the DeployedProcesses field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeployedProcesses

`func (o *ManagedClientHealthIndicatorsBody) SetDeployedProcesses(v []DeployedProcess)`

SetDeployedProcesses sets DeployedProcesses field to given value.

### HasDeployedProcesses

`func (o *ManagedClientHealthIndicatorsBody) HasDeployedProcesses() bool`

HasDeployedProcesses returns a boolean if a field has been set.

### SetDeployedProcessesNil

`func (o *ManagedClientHealthIndicatorsBody) SetDeployedProcessesNil(b bool)`

 SetDeployedProcessesNil sets the value for DeployedProcesses to be an explicit nil

### UnsetDeployedProcesses
`func (o *ManagedClientHealthIndicatorsBody) UnsetDeployedProcesses()`

UnsetDeployedProcesses ensures that no value is present for DeployedProcesses, not even an explicit nil
### GetHealthIndicators

`func (o *ManagedClientHealthIndicatorsBody) GetHealthIndicators() ManagedClientHealthIndicatorsBodyHealthIndicators`

GetHealthIndicators returns the HealthIndicators field if non-nil, zero value otherwise.

### GetHealthIndicatorsOk

`func (o *ManagedClientHealthIndicatorsBody) GetHealthIndicatorsOk() (*ManagedClientHealthIndicatorsBodyHealthIndicators, bool)`

GetHealthIndicatorsOk returns a tuple with the HealthIndicators field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHealthIndicators

`func (o *ManagedClientHealthIndicatorsBody) SetHealthIndicators(v ManagedClientHealthIndicatorsBodyHealthIndicators)`

SetHealthIndicators sets HealthIndicators field to given value.


### SetHealthIndicatorsNil

`func (o *ManagedClientHealthIndicatorsBody) SetHealthIndicatorsNil(b bool)`

 SetHealthIndicatorsNil sets the value for HealthIndicators to be an explicit nil

### UnsetHealthIndicators
`func (o *ManagedClientHealthIndicatorsBody) UnsetHealthIndicators()`

UnsetHealthIndicators ensures that no value is present for HealthIndicators, not even an explicit nil

