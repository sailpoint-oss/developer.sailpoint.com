# JITActivationConfigPolicyItem

# JITActivationConfigPolicyItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** | Config kind. This entry is the policy configuration. | 
**Config** | [**JITActivationConfigResponse**](jit-activation-config-response) |  | 

## Methods

### NewJITActivationConfigPolicyItem

`func NewJITActivationConfigPolicyItem(type_ string, config JITActivationConfigResponse, ) *JITActivationConfigPolicyItem`

NewJITActivationConfigPolicyItem instantiates a new JITActivationConfigPolicyItem object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITActivationConfigPolicyItemWithDefaults

`func NewJITActivationConfigPolicyItemWithDefaults() *JITActivationConfigPolicyItem`

NewJITActivationConfigPolicyItemWithDefaults instantiates a new JITActivationConfigPolicyItem object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *JITActivationConfigPolicyItem) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *JITActivationConfigPolicyItem) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *JITActivationConfigPolicyItem) SetType(v string)`

SetType sets Type field to given value.


### GetConfig

`func (o *JITActivationConfigPolicyItem) GetConfig() JITActivationConfigResponse`

GetConfig returns the Config field if non-nil, zero value otherwise.

### GetConfigOk

`func (o *JITActivationConfigPolicyItem) GetConfigOk() (*JITActivationConfigResponse, bool)`

GetConfigOk returns a tuple with the Config field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConfig

`func (o *JITActivationConfigPolicyItem) SetConfig(v JITActivationConfigResponse)`

SetConfig sets Config field to given value.



