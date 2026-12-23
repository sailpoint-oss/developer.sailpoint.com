# HumanAccountRequestPhase

# HumanAccountRequestPhase

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | Phase of the request. | [optional] 
**State** | Pointer to **string** | State of this phase. | [optional] 
**Started** | Pointer to **NullableTime** | Date and time this phase started. Null when the phase has not started. | [optional] [readonly] 
**Finished** | Pointer to **NullableTime** | Date and time this phase finished. Null when the phase has not finished. | [optional] [readonly] 

## Methods

### NewHumanAccountRequestPhase

`func NewHumanAccountRequestPhase() *HumanAccountRequestPhase`

NewHumanAccountRequestPhase instantiates a new HumanAccountRequestPhase object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHumanAccountRequestPhaseWithDefaults

`func NewHumanAccountRequestPhaseWithDefaults() *HumanAccountRequestPhase`

NewHumanAccountRequestPhaseWithDefaults instantiates a new HumanAccountRequestPhase object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *HumanAccountRequestPhase) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *HumanAccountRequestPhase) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *HumanAccountRequestPhase) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *HumanAccountRequestPhase) HasName() bool`

HasName returns a boolean if a field has been set.

### GetState

`func (o *HumanAccountRequestPhase) GetState() string`

GetState returns the State field if non-nil, zero value otherwise.

### GetStateOk

`func (o *HumanAccountRequestPhase) GetStateOk() (*string, bool)`

GetStateOk returns a tuple with the State field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetState

`func (o *HumanAccountRequestPhase) SetState(v string)`

SetState sets State field to given value.

### HasState

`func (o *HumanAccountRequestPhase) HasState() bool`

HasState returns a boolean if a field has been set.

### GetStarted

`func (o *HumanAccountRequestPhase) GetStarted() SailPointTime`

GetStarted returns the Started field if non-nil, zero value otherwise.

### GetStartedOk

`func (o *HumanAccountRequestPhase) GetStartedOk() (*SailPointTime, bool)`

GetStartedOk returns a tuple with the Started field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStarted

`func (o *HumanAccountRequestPhase) SetStarted(v SailPointTime)`

SetStarted sets Started field to given value.

### HasStarted

`func (o *HumanAccountRequestPhase) HasStarted() bool`

HasStarted returns a boolean if a field has been set.

### SetStartedNil

`func (o *HumanAccountRequestPhase) SetStartedNil(b bool)`

 SetStartedNil sets the value for Started to be an explicit nil

### UnsetStarted
`func (o *HumanAccountRequestPhase) UnsetStarted()`

UnsetStarted ensures that no value is present for Started, not even an explicit nil
### GetFinished

`func (o *HumanAccountRequestPhase) GetFinished() SailPointTime`

GetFinished returns the Finished field if non-nil, zero value otherwise.

### GetFinishedOk

`func (o *HumanAccountRequestPhase) GetFinishedOk() (*SailPointTime, bool)`

GetFinishedOk returns a tuple with the Finished field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFinished

`func (o *HumanAccountRequestPhase) SetFinished(v SailPointTime)`

SetFinished sets Finished field to given value.

### HasFinished

`func (o *HumanAccountRequestPhase) HasFinished() bool`

HasFinished returns a boolean if a field has been set.

### SetFinishedNil

`func (o *HumanAccountRequestPhase) SetFinishedNil(b bool)`

 SetFinishedNil sets the value for Finished to be an explicit nil

### UnsetFinished
`func (o *HumanAccountRequestPhase) UnsetFinished()`

UnsetFinished ensures that no value is present for Finished, not even an explicit nil

