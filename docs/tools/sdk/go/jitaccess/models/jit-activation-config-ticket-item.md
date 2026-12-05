# JITActivationConfigTicketItem

# JITActivationConfigTicketItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** | Config kind. This entry is the ticket configuration. | 
**Config** | [**[]JITTicketConfig**](jit-ticket-config) |  | 

## Methods

### NewJITActivationConfigTicketItem

`func NewJITActivationConfigTicketItem(type_ string, config []JITTicketConfig, ) *JITActivationConfigTicketItem`

NewJITActivationConfigTicketItem instantiates a new JITActivationConfigTicketItem object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITActivationConfigTicketItemWithDefaults

`func NewJITActivationConfigTicketItemWithDefaults() *JITActivationConfigTicketItem`

NewJITActivationConfigTicketItemWithDefaults instantiates a new JITActivationConfigTicketItem object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *JITActivationConfigTicketItem) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *JITActivationConfigTicketItem) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *JITActivationConfigTicketItem) SetType(v string)`

SetType sets Type field to given value.


### GetConfig

`func (o *JITActivationConfigTicketItem) GetConfig() []JITTicketConfig`

GetConfig returns the Config field if non-nil, zero value otherwise.

### GetConfigOk

`func (o *JITActivationConfigTicketItem) GetConfigOk() (*[]JITTicketConfig, bool)`

GetConfigOk returns a tuple with the Config field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfig

`func (o *JITActivationConfigTicketItem) SetConfig(v []JITTicketConfig)`

SetConfig sets Config field to given value.



