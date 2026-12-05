# JITActivationConfigResourcePatchOperation

# JITActivationConfigResourcePatchOperation

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Op** | Pointer to **string** | Operation type. Defaults to replace when omitted. Any other value is rejected. | [optional] [default to "replace"]
**Path** | **string** | JSON Pointer-style field to replace. Ticket and notification accept different paths. A path for the other config type is rejected.  | 
**Value** | [**JITActivationConfigResourcePatchOperationValue**](jit-activation-config-resource-patch-operation-value) |  | 

## Methods

### NewJITActivationConfigResourcePatchOperation

`func NewJITActivationConfigResourcePatchOperation(path string, value JITActivationConfigResourcePatchOperationValue, ) *JITActivationConfigResourcePatchOperation`

NewJITActivationConfigResourcePatchOperation instantiates a new JITActivationConfigResourcePatchOperation object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewJITActivationConfigResourcePatchOperationWithDefaults

`func NewJITActivationConfigResourcePatchOperationWithDefaults() *JITActivationConfigResourcePatchOperation`

NewJITActivationConfigResourcePatchOperationWithDefaults instantiates a new JITActivationConfigResourcePatchOperation object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetOp

`func (o *JITActivationConfigResourcePatchOperation) GetOp() string`

GetOp returns the Op field if non-nil, zero value otherwise.

### GetOpOk

`func (o *JITActivationConfigResourcePatchOperation) GetOpOk() (*string, bool)`

GetOpOk returns a tuple with the Op field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOp

`func (o *JITActivationConfigResourcePatchOperation) SetOp(v string)`

SetOp sets Op field to given value.

### HasOp

`func (o *JITActivationConfigResourcePatchOperation) HasOp() bool`

HasOp returns a boolean if a field has been set.

### GetPath

`func (o *JITActivationConfigResourcePatchOperation) GetPath() string`

GetPath returns the Path field if non-nil, zero value otherwise.

### GetPathOk

`func (o *JITActivationConfigResourcePatchOperation) GetPathOk() (*string, bool)`

GetPathOk returns a tuple with the Path field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPath

`func (o *JITActivationConfigResourcePatchOperation) SetPath(v string)`

SetPath sets Path field to given value.


### GetValue

`func (o *JITActivationConfigResourcePatchOperation) GetValue() JITActivationConfigResourcePatchOperationValue`

GetValue returns the Value field if non-nil, zero value otherwise.

### GetValueOk

`func (o *JITActivationConfigResourcePatchOperation) GetValueOk() (*JITActivationConfigResourcePatchOperationValue, bool)`

GetValueOk returns a tuple with the Value field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetValue

`func (o *JITActivationConfigResourcePatchOperation) SetValue(v JITActivationConfigResourcePatchOperationValue)`

SetValue sets Value field to given value.



