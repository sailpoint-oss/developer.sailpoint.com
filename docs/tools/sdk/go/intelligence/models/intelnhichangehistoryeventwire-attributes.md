# IntelnhichangehistoryeventwireAttributes

# IntelnhichangehistoryeventwireAttributes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**OwnerUpdateReason** | **NullableString** | Why the owners changed. Set on owner changes only. | 
**SourceName** | **NullableString** | On a response action, the security product that raised the alert, for example `CROWDSTRIKE`. On an AI agent's creation, aggregation, or deletion, the name of the agent's source.  | 
**ActionType** | **NullableString** | Response action that was requested. Set on response actions only. | 
**Reason** | **NullableString** | Reason given for the response action. Set on response actions only. | 
**ExternalAlertId** | **NullableString** | Alert identifier in the security product that raised the alert. Set on response actions only. | 
**RequestId** | **NullableString** | Identifier of the response action request. Use it with the response action status endpoint. Set on response actions only. | 

## Methods

### NewIntelnhichangehistoryeventwireAttributes

`func NewIntelnhichangehistoryeventwireAttributes(ownerUpdateReason NullableString, sourceName NullableString, actionType NullableString, reason NullableString, externalAlertId NullableString, requestId NullableString, ) *IntelnhichangehistoryeventwireAttributes`

NewIntelnhichangehistoryeventwireAttributes instantiates a new IntelnhichangehistoryeventwireAttributes object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIntelnhichangehistoryeventwireAttributesWithDefaults

`func NewIntelnhichangehistoryeventwireAttributesWithDefaults() *IntelnhichangehistoryeventwireAttributes`

NewIntelnhichangehistoryeventwireAttributesWithDefaults instantiates a new IntelnhichangehistoryeventwireAttributes object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetOwnerUpdateReason

`func (o *IntelnhichangehistoryeventwireAttributes) GetOwnerUpdateReason() string`

GetOwnerUpdateReason returns the OwnerUpdateReason field if non-nil, zero value otherwise.

### GetOwnerUpdateReasonOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetOwnerUpdateReasonOk() (*string, bool)`

GetOwnerUpdateReasonOk returns a tuple with the OwnerUpdateReason field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwnerUpdateReason

`func (o *IntelnhichangehistoryeventwireAttributes) SetOwnerUpdateReason(v string)`

SetOwnerUpdateReason sets OwnerUpdateReason field to given value.


### SetOwnerUpdateReasonNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetOwnerUpdateReasonNil(b bool)`

 SetOwnerUpdateReasonNil sets the value for OwnerUpdateReason to be an explicit nil

### UnsetOwnerUpdateReason
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetOwnerUpdateReason()`

UnsetOwnerUpdateReason ensures that no value is present for OwnerUpdateReason, not even an explicit nil
### GetSourceName

`func (o *IntelnhichangehistoryeventwireAttributes) GetSourceName() string`

GetSourceName returns the SourceName field if non-nil, zero value otherwise.

### GetSourceNameOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetSourceNameOk() (*string, bool)`

GetSourceNameOk returns a tuple with the SourceName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSourceName

`func (o *IntelnhichangehistoryeventwireAttributes) SetSourceName(v string)`

SetSourceName sets SourceName field to given value.


### SetSourceNameNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetSourceNameNil(b bool)`

 SetSourceNameNil sets the value for SourceName to be an explicit nil

### UnsetSourceName
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetSourceName()`

UnsetSourceName ensures that no value is present for SourceName, not even an explicit nil
### GetActionType

`func (o *IntelnhichangehistoryeventwireAttributes) GetActionType() string`

GetActionType returns the ActionType field if non-nil, zero value otherwise.

### GetActionTypeOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetActionTypeOk() (*string, bool)`

GetActionTypeOk returns a tuple with the ActionType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetActionType

`func (o *IntelnhichangehistoryeventwireAttributes) SetActionType(v string)`

SetActionType sets ActionType field to given value.


### SetActionTypeNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetActionTypeNil(b bool)`

 SetActionTypeNil sets the value for ActionType to be an explicit nil

### UnsetActionType
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetActionType()`

UnsetActionType ensures that no value is present for ActionType, not even an explicit nil
### GetReason

`func (o *IntelnhichangehistoryeventwireAttributes) GetReason() string`

GetReason returns the Reason field if non-nil, zero value otherwise.

### GetReasonOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetReasonOk() (*string, bool)`

GetReasonOk returns a tuple with the Reason field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReason

`func (o *IntelnhichangehistoryeventwireAttributes) SetReason(v string)`

SetReason sets Reason field to given value.


### SetReasonNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetReasonNil(b bool)`

 SetReasonNil sets the value for Reason to be an explicit nil

### UnsetReason
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetReason()`

UnsetReason ensures that no value is present for Reason, not even an explicit nil
### GetExternalAlertId

`func (o *IntelnhichangehistoryeventwireAttributes) GetExternalAlertId() string`

GetExternalAlertId returns the ExternalAlertId field if non-nil, zero value otherwise.

### GetExternalAlertIdOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetExternalAlertIdOk() (*string, bool)`

GetExternalAlertIdOk returns a tuple with the ExternalAlertId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExternalAlertId

`func (o *IntelnhichangehistoryeventwireAttributes) SetExternalAlertId(v string)`

SetExternalAlertId sets ExternalAlertId field to given value.


### SetExternalAlertIdNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetExternalAlertIdNil(b bool)`

 SetExternalAlertIdNil sets the value for ExternalAlertId to be an explicit nil

### UnsetExternalAlertId
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetExternalAlertId()`

UnsetExternalAlertId ensures that no value is present for ExternalAlertId, not even an explicit nil
### GetRequestId

`func (o *IntelnhichangehistoryeventwireAttributes) GetRequestId() string`

GetRequestId returns the RequestId field if non-nil, zero value otherwise.

### GetRequestIdOk

`func (o *IntelnhichangehistoryeventwireAttributes) GetRequestIdOk() (*string, bool)`

GetRequestIdOk returns a tuple with the RequestId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestId

`func (o *IntelnhichangehistoryeventwireAttributes) SetRequestId(v string)`

SetRequestId sets RequestId field to given value.


### SetRequestIdNil

`func (o *IntelnhichangehistoryeventwireAttributes) SetRequestIdNil(b bool)`

 SetRequestIdNil sets the value for RequestId to be an explicit nil

### UnsetRequestId
`func (o *IntelnhichangehistoryeventwireAttributes) UnsetRequestId()`

UnsetRequestId ensures that no value is present for RequestId, not even an explicit nil

