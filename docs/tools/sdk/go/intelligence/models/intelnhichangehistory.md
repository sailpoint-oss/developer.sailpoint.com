# Intelnhichangehistory

# Intelnhichangehistory

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Items** | Pointer to [**[]Intelnhichangehistoryeventwire**](intelnhichangehistoryeventwire) | First page of audit events, up to 10. | [optional] 
**TotalCount** | Pointer to **int32** | Total number of audit events. Omitted when `items` is empty. | [optional] 
**Next** | Pointer to **string** | URL for the next page of audit events. Omitted when everything fits on this page. | [optional] 
**Message** | Pointer to **string** | Set when audit events could not be loaded. `items`, `totalCount`, and `next` are omitted. | [optional] 
**Reason** | Pointer to **Intelenrichmentfailurereason** |  | [optional] 

## Methods

### NewIntelnhichangehistory

`func NewIntelnhichangehistory() *Intelnhichangehistory`

NewIntelnhichangehistory instantiates a new Intelnhichangehistory object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewIntelnhichangehistoryWithDefaults

`func NewIntelnhichangehistoryWithDefaults() *Intelnhichangehistory`

NewIntelnhichangehistoryWithDefaults instantiates a new Intelnhichangehistory object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetItems

`func (o *Intelnhichangehistory) GetItems() []Intelnhichangehistoryeventwire`

GetItems returns the Items field if non-nil, zero value otherwise.

### GetItemsOk

`func (o *Intelnhichangehistory) GetItemsOk() (*[]Intelnhichangehistoryeventwire, bool)`

GetItemsOk returns a tuple with the Items field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetItems

`func (o *Intelnhichangehistory) SetItems(v []Intelnhichangehistoryeventwire)`

SetItems sets Items field to given value.

### HasItems

`func (o *Intelnhichangehistory) HasItems() bool`

HasItems returns a boolean if a field has been set.

### GetTotalCount

`func (o *Intelnhichangehistory) GetTotalCount() int32`

GetTotalCount returns the TotalCount field if non-nil, zero value otherwise.

### GetTotalCountOk

`func (o *Intelnhichangehistory) GetTotalCountOk() (*int32, bool)`

GetTotalCountOk returns a tuple with the TotalCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTotalCount

`func (o *Intelnhichangehistory) SetTotalCount(v int32)`

SetTotalCount sets TotalCount field to given value.

### HasTotalCount

`func (o *Intelnhichangehistory) HasTotalCount() bool`

HasTotalCount returns a boolean if a field has been set.

### GetNext

`func (o *Intelnhichangehistory) GetNext() string`

GetNext returns the Next field if non-nil, zero value otherwise.

### GetNextOk

`func (o *Intelnhichangehistory) GetNextOk() (*string, bool)`

GetNextOk returns a tuple with the Next field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNext

`func (o *Intelnhichangehistory) SetNext(v string)`

SetNext sets Next field to given value.

### HasNext

`func (o *Intelnhichangehistory) HasNext() bool`

HasNext returns a boolean if a field has been set.

### GetMessage

`func (o *Intelnhichangehistory) GetMessage() string`

GetMessage returns the Message field if non-nil, zero value otherwise.

### GetMessageOk

`func (o *Intelnhichangehistory) GetMessageOk() (*string, bool)`

GetMessageOk returns a tuple with the Message field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMessage

`func (o *Intelnhichangehistory) SetMessage(v string)`

SetMessage sets Message field to given value.

### HasMessage

`func (o *Intelnhichangehistory) HasMessage() bool`

HasMessage returns a boolean if a field has been set.

### GetReason

`func (o *Intelnhichangehistory) GetReason() Intelenrichmentfailurereason`

GetReason returns the Reason field if non-nil, zero value otherwise.

### GetReasonOk

`func (o *Intelnhichangehistory) GetReasonOk() (*Intelenrichmentfailurereason, bool)`

GetReasonOk returns a tuple with the Reason field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetReason

`func (o *Intelnhichangehistory) SetReason(v Intelenrichmentfailurereason)`

SetReason sets Reason field to given value.

### HasReason

`func (o *Intelnhichangehistory) HasReason() bool`

HasReason returns a boolean if a field has been set.


