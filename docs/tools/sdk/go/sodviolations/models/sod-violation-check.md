# SodViolationCheck

# SodViolationCheck

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**RequestId** | **string** | The id of the original request | 
**Timestamp** | Pointer to **SailPointTime** | The date-time when the service received this violation check request. | [optional] [readonly] 

## Methods

### NewSodViolationCheck

`func NewSodViolationCheck(requestId string, ) *SodViolationCheck`

NewSodViolationCheck instantiates a new SodViolationCheck object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSodViolationCheckWithDefaults

`func NewSodViolationCheckWithDefaults() *SodViolationCheck`

NewSodViolationCheckWithDefaults instantiates a new SodViolationCheck object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetRequestId

`func (o *SodViolationCheck) GetRequestId() string`

GetRequestId returns the RequestId field if non-nil, zero value otherwise.

### GetRequestIdOk

`func (o *SodViolationCheck) GetRequestIdOk() (*string, bool)`

GetRequestIdOk returns a tuple with the RequestId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestId

`func (o *SodViolationCheck) SetRequestId(v string)`

SetRequestId sets RequestId field to given value.


### GetTimestamp

`func (o *SodViolationCheck) GetTimestamp() SailPointTime`

GetTimestamp returns the Timestamp field if non-nil, zero value otherwise.

### GetTimestampOk

`func (o *SodViolationCheck) GetTimestampOk() (*SailPointTime, bool)`

GetTimestampOk returns a tuple with the Timestamp field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTimestamp

`func (o *SodViolationCheck) SetTimestamp(v SailPointTime)`

SetTimestamp sets Timestamp field to given value.

### HasTimestamp

`func (o *SodViolationCheck) HasTimestamp() bool`

HasTimestamp returns a boolean if a field has been set.


