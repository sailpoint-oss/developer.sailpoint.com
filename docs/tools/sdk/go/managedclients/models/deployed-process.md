# DeployedProcess

# DeployedProcess

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **string** | Name of the deployed process. | [optional] 
**Version** | Pointer to **string** | Version of the deployed process. | [optional] 
**Status** | Pointer to **string** | Status of the deployed process, as reported by the client. | [optional] 
**UpdateVersion** | Pointer to **NullableString** | Version that the process is being updated to, if an update is pending. | [optional] 

## Methods

### NewDeployedProcess

`func NewDeployedProcess() *DeployedProcess`

NewDeployedProcess instantiates a new DeployedProcess object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewDeployedProcessWithDefaults

`func NewDeployedProcessWithDefaults() *DeployedProcess`

NewDeployedProcessWithDefaults instantiates a new DeployedProcess object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *DeployedProcess) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *DeployedProcess) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *DeployedProcess) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *DeployedProcess) HasName() bool`

HasName returns a boolean if a field has been set.

### GetVersion

`func (o *DeployedProcess) GetVersion() string`

GetVersion returns the Version field if non-nil, zero value otherwise.

### GetVersionOk

`func (o *DeployedProcess) GetVersionOk() (*string, bool)`

GetVersionOk returns a tuple with the Version field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVersion

`func (o *DeployedProcess) SetVersion(v string)`

SetVersion sets Version field to given value.

### HasVersion

`func (o *DeployedProcess) HasVersion() bool`

HasVersion returns a boolean if a field has been set.

### GetStatus

`func (o *DeployedProcess) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *DeployedProcess) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *DeployedProcess) SetStatus(v string)`

SetStatus sets Status field to given value.

### HasStatus

`func (o *DeployedProcess) HasStatus() bool`

HasStatus returns a boolean if a field has been set.

### GetUpdateVersion

`func (o *DeployedProcess) GetUpdateVersion() string`

GetUpdateVersion returns the UpdateVersion field if non-nil, zero value otherwise.

### GetUpdateVersionOk

`func (o *DeployedProcess) GetUpdateVersionOk() (*string, bool)`

GetUpdateVersionOk returns a tuple with the UpdateVersion field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdateVersion

`func (o *DeployedProcess) SetUpdateVersion(v string)`

SetUpdateVersion sets UpdateVersion field to given value.

### HasUpdateVersion

`func (o *DeployedProcess) HasUpdateVersion() bool`

HasUpdateVersion returns a boolean if a field has been set.

### SetUpdateVersionNil

`func (o *DeployedProcess) SetUpdateVersionNil(b bool)`

 SetUpdateVersionNil sets the value for UpdateVersion to be an explicit nil

### UnsetUpdateVersion
`func (o *DeployedProcess) UnsetUpdateVersion()`

UnsetUpdateVersion ensures that no value is present for UpdateVersion, not even an explicit nil

