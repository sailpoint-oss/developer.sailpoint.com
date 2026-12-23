# Intelnhichangehistoryeventwire

# Intelnhichangehistoryeventwire

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Unique identifier of the audit event. | 
**Created** | **SailPointTime** | When the event happened. | 
**Action** | **string** | Event type, for example `MACHINE_IDENTITY_CREATED`, `MACHINE_IDENTITY_UPDATED`, or `INTEL_NHI_RESPONSE_ACTION_REQUESTED`. | 
**Name** | **NullableString** | Readable name of the event. | 
**Operation** | **NullableString** | Operation performed, for example `CREATE`, `UPDATE`, or `REQUEST`. | 
**Status** | **NullableString** | Outcome of the operation, for example `PASSED` or `SUBMITTED`. | 
**Actor** | [**NullableIntelnhichangehistoryeventwireActor**](intelnhichangehistoryeventwire-actor) |  | 
**Attributes** | [**IntelnhichangehistoryeventwireAttributes**](intelnhichangehistoryeventwire-attributes) |  | 

## Methods

### NewIntelnhichangehistoryeventwire

`func NewIntelnhichangehistoryeventwire(id string, created SailPointTime, action string, name NullableString, operation NullableString, status NullableString, actor NullableIntelnhichangehistoryeventwireActor, attributes IntelnhichangehistoryeventwireAttributes, ) *Intelnhichangehistoryeventwire`

NewIntelnhichangehistoryeventwire instantiates a new Intelnhichangehistoryeventwire object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIntelnhichangehistoryeventwireWithDefaults

`func NewIntelnhichangehistoryeventwireWithDefaults() *Intelnhichangehistoryeventwire`

NewIntelnhichangehistoryeventwireWithDefaults instantiates a new Intelnhichangehistoryeventwire object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *Intelnhichangehistoryeventwire) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *Intelnhichangehistoryeventwire) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *Intelnhichangehistoryeventwire) SetId(v string)`

SetId sets Id field to given value.


### GetCreated

`func (o *Intelnhichangehistoryeventwire) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *Intelnhichangehistoryeventwire) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *Intelnhichangehistoryeventwire) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.


### GetAction

`func (o *Intelnhichangehistoryeventwire) GetAction() string`

GetAction returns the Action field if non-nil, zero value otherwise.

### GetActionOk

`func (o *Intelnhichangehistoryeventwire) GetActionOk() (*string, bool)`

GetActionOk returns a tuple with the Action field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAction

`func (o *Intelnhichangehistoryeventwire) SetAction(v string)`

SetAction sets Action field to given value.


### GetName

`func (o *Intelnhichangehistoryeventwire) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *Intelnhichangehistoryeventwire) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *Intelnhichangehistoryeventwire) SetName(v string)`

SetName sets Name field to given value.


### SetNameNil

`func (o *Intelnhichangehistoryeventwire) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *Intelnhichangehistoryeventwire) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetOperation

`func (o *Intelnhichangehistoryeventwire) GetOperation() string`

GetOperation returns the Operation field if non-nil, zero value otherwise.

### GetOperationOk

`func (o *Intelnhichangehistoryeventwire) GetOperationOk() (*string, bool)`

GetOperationOk returns a tuple with the Operation field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOperation

`func (o *Intelnhichangehistoryeventwire) SetOperation(v string)`

SetOperation sets Operation field to given value.


### SetOperationNil

`func (o *Intelnhichangehistoryeventwire) SetOperationNil(b bool)`

 SetOperationNil sets the value for Operation to be an explicit nil

### UnsetOperation
`func (o *Intelnhichangehistoryeventwire) UnsetOperation()`

UnsetOperation ensures that no value is present for Operation, not even an explicit nil
### GetStatus

`func (o *Intelnhichangehistoryeventwire) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *Intelnhichangehistoryeventwire) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *Intelnhichangehistoryeventwire) SetStatus(v string)`

SetStatus sets Status field to given value.


### SetStatusNil

`func (o *Intelnhichangehistoryeventwire) SetStatusNil(b bool)`

 SetStatusNil sets the value for Status to be an explicit nil

### UnsetStatus
`func (o *Intelnhichangehistoryeventwire) UnsetStatus()`

UnsetStatus ensures that no value is present for Status, not even an explicit nil
### GetActor

`func (o *Intelnhichangehistoryeventwire) GetActor() IntelnhichangehistoryeventwireActor`

GetActor returns the Actor field if non-nil, zero value otherwise.

### GetActorOk

`func (o *Intelnhichangehistoryeventwire) GetActorOk() (*IntelnhichangehistoryeventwireActor, bool)`

GetActorOk returns a tuple with the Actor field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetActor

`func (o *Intelnhichangehistoryeventwire) SetActor(v IntelnhichangehistoryeventwireActor)`

SetActor sets Actor field to given value.


### SetActorNil

`func (o *Intelnhichangehistoryeventwire) SetActorNil(b bool)`

 SetActorNil sets the value for Actor to be an explicit nil

### UnsetActor
`func (o *Intelnhichangehistoryeventwire) UnsetActor()`

UnsetActor ensures that no value is present for Actor, not even an explicit nil
### GetAttributes

`func (o *Intelnhichangehistoryeventwire) GetAttributes() IntelnhichangehistoryeventwireAttributes`

GetAttributes returns the Attributes field if non-nil, zero value otherwise.

### GetAttributesOk

`func (o *Intelnhichangehistoryeventwire) GetAttributesOk() (*IntelnhichangehistoryeventwireAttributes, bool)`

GetAttributesOk returns a tuple with the Attributes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAttributes

`func (o *Intelnhichangehistoryeventwire) SetAttributes(v IntelnhichangehistoryeventwireAttributes)`

SetAttributes sets Attributes field to given value.



