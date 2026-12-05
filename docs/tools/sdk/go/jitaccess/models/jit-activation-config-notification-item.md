# JITActivationConfigNotificationItem

# JITActivationConfigNotificationItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** | Config kind. This entry is the notification configuration. | 
**Config** | [**[]JITNotificationConfig**](jit-notification-config) |  | 

## Methods

### NewJITActivationConfigNotificationItem

`func NewJITActivationConfigNotificationItem(type_ string, config []JITNotificationConfig, ) *JITActivationConfigNotificationItem`

NewJITActivationConfigNotificationItem instantiates a new JITActivationConfigNotificationItem object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITActivationConfigNotificationItemWithDefaults

`func NewJITActivationConfigNotificationItemWithDefaults() *JITActivationConfigNotificationItem`

NewJITActivationConfigNotificationItemWithDefaults instantiates a new JITActivationConfigNotificationItem object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *JITActivationConfigNotificationItem) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *JITActivationConfigNotificationItem) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *JITActivationConfigNotificationItem) SetType(v string)`

SetType sets Type field to given value.


### GetConfig

`func (o *JITActivationConfigNotificationItem) GetConfig() []JITNotificationConfig`

GetConfig returns the Config field if non-nil, zero value otherwise.

### GetConfigOk

`func (o *JITActivationConfigNotificationItem) GetConfigOk() (*[]JITNotificationConfig, bool)`

GetConfigOk returns a tuple with the Config field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfig

`func (o *JITActivationConfigNotificationItem) SetConfig(v []JITNotificationConfig)`

SetConfig sets Config field to given value.



