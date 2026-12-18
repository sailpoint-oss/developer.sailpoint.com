# ClientLogConfigurationDurationMinutes

# ClientLogConfigurationDurationMinutes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ClientId** | Pointer to **NullableString** | Log configuration's client ID. Null when the log configuration applies to all clients of the cluster. | [optional] 
**DurationMinutes** | Pointer to **int32** | Duration in minutes for log configuration to remain in effect before resetting to defaults. | [optional] [default to 240]
**RootLevel** | **StandardLevel** |  | 
**LogLevels** | Pointer to **map[string]StandardLevel** | Mapping of identifiers to Standard Log Level values | [optional] 

## Methods

### NewClientLogConfigurationDurationMinutes

`func NewClientLogConfigurationDurationMinutes(rootLevel StandardLevel, ) *ClientLogConfigurationDurationMinutes`

NewClientLogConfigurationDurationMinutes instantiates a new ClientLogConfigurationDurationMinutes object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewClientLogConfigurationDurationMinutesWithDefaults

`func NewClientLogConfigurationDurationMinutesWithDefaults() *ClientLogConfigurationDurationMinutes`

NewClientLogConfigurationDurationMinutesWithDefaults instantiates a new ClientLogConfigurationDurationMinutes object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetClientId

`func (o *ClientLogConfigurationDurationMinutes) GetClientId() string`

GetClientId returns the ClientId field if non-nil, zero value otherwise.

### GetClientIdOk

`func (o *ClientLogConfigurationDurationMinutes) GetClientIdOk() (*string, bool)`

GetClientIdOk returns a tuple with the ClientId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetClientId

`func (o *ClientLogConfigurationDurationMinutes) SetClientId(v string)`

SetClientId sets ClientId field to given value.

### HasClientId

`func (o *ClientLogConfigurationDurationMinutes) HasClientId() bool`

HasClientId returns a boolean if a field has been set.

### SetClientIdNil

`func (o *ClientLogConfigurationDurationMinutes) SetClientIdNil(b bool)`

 SetClientIdNil sets the value for ClientId to be an explicit nil

### UnsetClientId
`func (o *ClientLogConfigurationDurationMinutes) UnsetClientId()`

UnsetClientId ensures that no value is present for ClientId, not even an explicit nil
### GetDurationMinutes

`func (o *ClientLogConfigurationDurationMinutes) GetDurationMinutes() int32`

GetDurationMinutes returns the DurationMinutes field if non-nil, zero value otherwise.

### GetDurationMinutesOk

`func (o *ClientLogConfigurationDurationMinutes) GetDurationMinutesOk() (*int32, bool)`

GetDurationMinutesOk returns a tuple with the DurationMinutes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDurationMinutes

`func (o *ClientLogConfigurationDurationMinutes) SetDurationMinutes(v int32)`

SetDurationMinutes sets DurationMinutes field to given value.

### HasDurationMinutes

`func (o *ClientLogConfigurationDurationMinutes) HasDurationMinutes() bool`

HasDurationMinutes returns a boolean if a field has been set.

### GetRootLevel

`func (o *ClientLogConfigurationDurationMinutes) GetRootLevel() StandardLevel`

GetRootLevel returns the RootLevel field if non-nil, zero value otherwise.

### GetRootLevelOk

`func (o *ClientLogConfigurationDurationMinutes) GetRootLevelOk() (*StandardLevel, bool)`

GetRootLevelOk returns a tuple with the RootLevel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRootLevel

`func (o *ClientLogConfigurationDurationMinutes) SetRootLevel(v StandardLevel)`

SetRootLevel sets RootLevel field to given value.


### GetLogLevels

`func (o *ClientLogConfigurationDurationMinutes) GetLogLevels() map[string]StandardLevel`

GetLogLevels returns the LogLevels field if non-nil, zero value otherwise.

### GetLogLevelsOk

`func (o *ClientLogConfigurationDurationMinutes) GetLogLevelsOk() (*map[string]StandardLevel, bool)`

GetLogLevelsOk returns a tuple with the LogLevels field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLogLevels

`func (o *ClientLogConfigurationDurationMinutes) SetLogLevels(v map[string]StandardLevel)`

SetLogLevels sets LogLevels field to given value.

### HasLogLevels

`func (o *ClientLogConfigurationDurationMinutes) HasLogLevels() bool`

HasLogLevels returns a boolean if a field has been set.


