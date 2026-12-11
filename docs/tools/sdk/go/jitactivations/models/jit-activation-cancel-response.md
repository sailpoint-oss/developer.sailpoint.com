# JITActivationCancelResponse

# JITActivationCancelResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Temporal workflow id. The service builds it as JitActivation-\{dashlessTenantId\}#\{connectionId\}.  | 
**ActivationId** | Pointer to **NullableString** | JIT-P 1.5 activation id. Omitted when the workflow has none. | [optional] 
**ConnectionId** | **string** | Connection id from the request. | 
**Status** | **string** | Status after the cancel signal is accepted. | 
**StartTime** | Pointer to **NullableTime** | Workflow creation time (ISO-8601). Null when it cannot be read. | [optional] 

## Methods

### NewJITActivationCancelResponse

`func NewJITActivationCancelResponse(id string, connectionId string, status string, ) *JITActivationCancelResponse`

NewJITActivationCancelResponse instantiates a new JITActivationCancelResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITActivationCancelResponseWithDefaults

`func NewJITActivationCancelResponseWithDefaults() *JITActivationCancelResponse`

NewJITActivationCancelResponseWithDefaults instantiates a new JITActivationCancelResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *JITActivationCancelResponse) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *JITActivationCancelResponse) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *JITActivationCancelResponse) SetId(v string)`

SetId sets Id field to given value.


### GetActivationId

`func (o *JITActivationCancelResponse) GetActivationId() string`

GetActivationId returns the ActivationId field if non-nil, zero value otherwise.

### GetActivationIdOk

`func (o *JITActivationCancelResponse) GetActivationIdOk() (*string, bool)`

GetActivationIdOk returns a tuple with the ActivationId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetActivationId

`func (o *JITActivationCancelResponse) SetActivationId(v string)`

SetActivationId sets ActivationId field to given value.

### HasActivationId

`func (o *JITActivationCancelResponse) HasActivationId() bool`

HasActivationId returns a boolean if a field has been set.

### SetActivationIdNil

`func (o *JITActivationCancelResponse) SetActivationIdNil(b bool)`

 SetActivationIdNil sets the value for ActivationId to be an explicit nil

### UnsetActivationId
`func (o *JITActivationCancelResponse) UnsetActivationId()`

UnsetActivationId ensures that no value is present for ActivationId, not even an explicit nil
### GetConnectionId

`func (o *JITActivationCancelResponse) GetConnectionId() string`

GetConnectionId returns the ConnectionId field if non-nil, zero value otherwise.

### GetConnectionIdOk

`func (o *JITActivationCancelResponse) GetConnectionIdOk() (*string, bool)`

GetConnectionIdOk returns a tuple with the ConnectionId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectionId

`func (o *JITActivationCancelResponse) SetConnectionId(v string)`

SetConnectionId sets ConnectionId field to given value.


### GetStatus

`func (o *JITActivationCancelResponse) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *JITActivationCancelResponse) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *JITActivationCancelResponse) SetStatus(v string)`

SetStatus sets Status field to given value.


### GetStartTime

`func (o *JITActivationCancelResponse) GetStartTime() SailPointTime`

GetStartTime returns the StartTime field if non-nil, zero value otherwise.

### GetStartTimeOk

`func (o *JITActivationCancelResponse) GetStartTimeOk() (*SailPointTime, bool)`

GetStartTimeOk returns a tuple with the StartTime field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStartTime

`func (o *JITActivationCancelResponse) SetStartTime(v SailPointTime)`

SetStartTime sets StartTime field to given value.

### HasStartTime

`func (o *JITActivationCancelResponse) HasStartTime() bool`

HasStartTime returns a boolean if a field has been set.

### SetStartTimeNil

`func (o *JITActivationCancelResponse) SetStartTimeNil(b bool)`

 SetStartTimeNil sets the value for StartTime to be an explicit nil

### UnsetStartTime
`func (o *JITActivationCancelResponse) UnsetStartTime()`

UnsetStartTime ensures that no value is present for StartTime, not even an explicit nil

